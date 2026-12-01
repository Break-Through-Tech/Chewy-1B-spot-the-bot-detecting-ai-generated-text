"""
Paraphrase robustness eval set for the HC3 human-vs-AI detectors.

Steps:
  1) sample   -> picks AI answers from the held-out TEST split and writes a template CSV
                 with empty light/heavy rows to fill in
  2) batches  -> writes copy-paste prompt files for ChatGPT (10 answers per file)
  3) merge    -> reads ChatGPT's replies back into the template by row_id, and adds an
                 automatic "original_clean" control row (formatting fixed, wording untouched)
  4) validate -> checks meaning preservation + how much wording changed per level and
                 writes the final long-format CSV the evaluation notebooks can read

Usage (from the repo root):
  python scripts/paraphrase_eval.py sample --test data/processed/test.csv \
      --preds data/evaluation/hc3_test_predictions.csv --train data/processed/train.csv \
      --out data/evaluation/paraphrase_template.csv --n 150
  python scripts/paraphrase_eval.py batches --template data/evaluation/paraphrase_template.csv \
      --outdir paraphrase_batches
  #   ...paste each batch file into ChatGPT, save each reply as replies/batch_light_01.txt etc....
  python scripts/paraphrase_eval.py merge --template data/evaluation/paraphrase_template.csv \
      --replies replies --method "chatgpt:<model name>" --paraphraser "<your name>" \
      --out data/evaluation/paraphrase_filled.csv
  python scripts/paraphrase_eval.py validate --filled data/evaluation/paraphrase_filled.csv \
      --out data/evaluation/hc3_paraphrase_eval_set.csv

source_id = test_row in hc3_test_predictions.csv, so every row joins back to the
models' saved scores on the original answer.
"""
import argparse
import re
from pathlib import Path

import pandas as pd

SEED = 42
LEVELS = ["light", "heavy"]        # team decision: two paraphrase levels
MIN_WORDS, MAX_WORDS = 50, 300     # skip very short/very long answers
SIM_THRESHOLD = 0.80               # below this -> flag for human review
BATCH_SIZE = 10

# ChatGPT-interface artifacts in HC3 that give away authorship regardless of wording
ARTIFACT_PATTERNS = ["This content may violate our content policy", "AI language model"]

PROMPTS = {
    "light": """Paraphrase each text below LIGHTLY.
Rules:
- Replace some words with synonyms and adjust word order slightly.
- Keep every sentence, the same number of sentences, and the same order.
- Keep every fact exactly as stated, even if you think it is wrong. Do not add or remove information.
- Write each paraphrase as one block of plain text: no line breaks, bullet points, numbering or markdown.
Output format: for each text, write the header line exactly as shown (### followed by the ID), then the paraphrase on the next line. Same order as below. Output nothing else.
""",
    "heavy": """Rewrite each text below HEAVILY, so it reads like a knowledgeable person wrote it casually.
Rules:
- Reword every sentence and reorganize the ideas. Use shorter, more varied sentences.
- Avoid these phrases: "it is important to", "it's important to note", "such as", "there are several", "there are many", "it is generally", "overall", "in conclusion", "in summary", and starting sentences with "However".
- Use fewer hedging words (may, might, generally, usually, typically). Speaking from your own knowledge ("I'd", "you'll") is fine.
- Keep every fact exactly as stated, even if you think it is wrong. Do not add or remove information.
- Keep roughly the same length as the original (within about 20%).
- Write each rewrite as one block of plain text: no line breaks, bullet points, numbering or markdown.
Output format: for each text, write the header line exactly as shown (### followed by the ID), then the rewrite on the next line. Same order as below. Output nothing else.
""",
}


def clean_format(text):
    """Fix storage artifacts only: literal \\n sequences and sentences glued together ("cost.The")."""
    text = text.replace("\\n", " ")
    text = re.sub(r"([a-z0-9)%][.!?:])([A-Z])", r"\1 \2", text)
    return re.sub(r"\s+", " ", text).strip()


def sample(args):
    # data/processed/test.csv from notebooks/data/dataset_splitting.ipynb
    # columns: id (question id), question, source, text, label (human/chatgpt), target (0/1)
    df = pd.read_csv(args.test).reset_index(drop=True)
    df["test_row"] = df.index   # position in test.csv == test_row in hc3_test_predictions.csv

    if args.preds:  # confirm row order matches the saved model predictions
        preds = pd.read_csv(args.preds)
        truth = preds.drop_duplicates("test_row").sort_values("test_row")["target"].to_numpy()
        if len(df) != len(truth) or not (df["target"].to_numpy() == truth).all():
            raise SystemExit("test.csv does not line up with hc3_test_predictions.csv: stop and check")
        print(f"OK: test.csv matches predictions file ({len(df)} rows)")

    ai = df[df["target"] == 1].copy()
    if args.train:  # EDA found ~1,000 answer texts that appear verbatim in both train and test
        train_texts = set(pd.read_csv(args.train)["text"])
        before = len(ai); ai = ai[~ai["text"].isin(train_texts)]
        print(f"Dropped {before - len(ai)} AI test answers that also appear in train")
    artifact = ai["text"].str.contains("|".join(map(re.escape, ARTIFACT_PATTERNS)), case=False)
    print(f"Dropped {artifact.sum()} AI test answers containing ChatGPT-interface text {ARTIFACT_PATTERNS}")
    ai = ai[~artifact]
    ai["n_words"] = ai["text"].str.split().str.len()
    ai = ai[ai["n_words"].between(MIN_WORDS, MAX_WORDS)]
    # one AI answer per question, so near-duplicate answers don't both end up in the sample
    ai = ai.sample(frac=1, random_state=SEED).drop_duplicates("id")

    # Stratify by HC3 subset so every domain is represented equally
    per_source = max(1, args.n // ai["source"].nunique())
    picked = pd.concat([g.sample(min(len(g), per_source), random_state=SEED)
                        for _, g in ai.groupby("source")])

    rows = []
    for _, r in picked.iterrows():
        base = dict(source_id=r["test_row"], id=r["id"], source=r["source"], question=r["question"])
        rows.append(dict(base, level="original", text=r["text"], method="original", paraphraser=""))
        for lvl in LEVELS:
            rows.append(dict(base, level=lvl, text="", method="", paraphraser=""))
    out = pd.DataFrame(rows)
    out.insert(0, "row_id", [f"{s}_{l}" for s, l in zip(out.source_id, out.level)])
    out["label"] = "chatgpt"   # same conventions as test.csv and the modern eval set
    out["target"] = 1
    out.to_csv(args.out, index=False)
    print(f"Wrote {len(picked)} originals x {len(LEVELS)} levels -> {args.out}")


def batches(args):
    t = pd.read_csv(args.template)
    originals = t[t.level == "original"].reset_index(drop=True)
    outdir = Path(args.outdir); outdir.mkdir(parents=True, exist_ok=True)
    n = 0
    for lvl in LEVELS:
        for b, start in enumerate(range(0, len(originals), BATCH_SIZE), start=1):
            chunk = originals.iloc[start:start + BATCH_SIZE]
            body = "\n\n".join(f"### {r.source_id}_{lvl}\n{clean_format(r.text)}" for r in chunk.itertuples())
            (outdir / f"batch_{lvl}_{b:02d}.txt").write_text(PROMPTS[lvl] + "\n" + body + "\n", encoding="utf-8")
            n += 1
    print(f"Wrote {n} batch files to {outdir}/ ({BATCH_SIZE} answers each)")


def parse_reply(text):
    """Split a ChatGPT reply into {row_id: paraphrase} using the ### headers."""
    # tolerate markdown from ChatGPT's copy button: "### **12360_light**" headers, "\\*" escapes
    # and rich-text leftovers from TextEdit: "\\### 12360_light\\" with a backslash at each line end
    text = re.sub(r"\\[ \t]*$", "", text, flags=re.M)
    text = re.sub(r"^\s*\\(?=#)", "", text, flags=re.M)
    parts = re.split(r"^\s*#{2,4}\s*\**\s*(\d+_(?:%s))\s*\**\s*$" % "|".join(LEVELS), text, flags=re.M)
    clean = lambda s: re.sub(r"\s+", " ", re.sub(r"\\([*_#`\[\]])", r"\1", s)).strip()
    return {parts[i]: clean(parts[i + 1]) for i in range(1, len(parts) - 1, 2)}


def merge(args):
    t = pd.read_csv(args.template, dtype={"text": "object", "method": "object", "paraphraser": "object"})
    found = {}
    for f in sorted(Path(args.replies).glob("*.txt")):
        raw = f.read_text(encoding="utf-8", errors="replace")
        if raw.lstrip().startswith("{\\rtf"):
            print(f"WARNING {f.name}: saved as rich text (RTF), not plain text. Re-save it as plain text.")
        got = parse_reply(raw)
        dupes = set(got) & set(found)
        if dupes:
            print(f"WARNING {f.name}: row_ids already filled by another file: {sorted(dupes)[:5]}")
        found.update(got)
        print(f"{f.name}: {len(got)} paraphrases")
    unknown = set(found) - set(t.row_id)
    if unknown:
        print(f"WARNING: {len(unknown)} row_ids not in the template, ignored: {sorted(unknown)[:5]}")
    hit = t.row_id.isin(found.keys())
    t.loc[hit, "text"] = t.loc[hit, "row_id"].map(found)
    t.loc[hit, "method"] = args.method
    t.loc[hit, "paraphraser"] = args.paraphraser

    # control: same wording as the original, only the storage artifacts fixed
    ctrl = t[t.level == "original"].copy()
    ctrl["level"] = "original_clean"
    ctrl["row_id"] = ctrl["source_id"].astype(str) + "_original_clean"
    ctrl["text"] = ctrl["text"].map(clean_format)
    ctrl["method"] = "format_cleanup"
    order = {"original": 0, "original_clean": 1, **{l: i + 2 for i, l in enumerate(LEVELS)}}
    t = pd.concat([t, ctrl]).sort_values(["source", "source_id", "level"], key=lambda s: s.map(order) if s.name == "level" else s)
    t.to_csv(args.out, index=False)

    empty = t[t.level.isin(LEVELS) & (t.text.isna() | (t.text.astype(str).str.strip() == ""))]
    print(f"\nFilled {hit.sum()} of {t.level.isin(LEVELS).sum()} paraphrase rows -> {args.out}")
    if len(empty):
        print(f"Still empty ({len(empty)}): {empty.row_id.head(10).tolist()}")


def lexical_change(a, b):
    """1 - Jaccard overlap of word sets: 0 = identical wording, 1 = no shared words."""
    ta = set(re.findall(r"\w+", a.lower()))
    tb = set(re.findall(r"\w+", b.lower()))
    return 1 - len(ta & tb) / max(1, len(ta | tb))


def validate(args):
    from sentence_transformers import SentenceTransformer, util

    df = pd.read_csv(args.filled)
    missing = df[(df.level != "original") & (df.text.isna() | (df.text.astype(str).str.strip() == ""))]
    if len(missing):
        raise SystemExit(f"{len(missing)} paraphrase rows still empty, e.g. {missing.row_id.head().tolist()}")

    originals = df[df.level == "original"].set_index("source_id")["text"]
    model = SentenceTransformer("all-MiniLM-L6-v2")

    sims, changes, len_ratio = [], [], []
    for _, r in df.iterrows():
        orig = originals[r.source_id]
        e = model.encode([orig, r.text], convert_to_tensor=True)
        sims.append(float(util.cos_sim(e[0], e[1])))
        changes.append(lexical_change(orig, r.text))
        len_ratio.append(len(r.text.split()) / len(orig.split()))

    df["semantic_sim"] = [round(s, 3) for s in sims]
    df["lexical_change"] = [round(c, 3) for c in changes]
    df["length_ratio"] = [round(x, 2) for x in len_ratio]
    df["needs_review"] = df.level.isin(LEVELS) & (df.semantic_sim < SIM_THRESHOLD)
    df.to_csv(args.out, index=False)

    levels = [l for l in ["original", "original_clean", *LEVELS] if l in set(df.level)]
    summary = df.groupby("level")[["semantic_sim", "lexical_change", "length_ratio"]].mean().reindex(levels)
    print(summary.round(3))
    print(f"\n{df.needs_review.sum()} rows flagged for manual meaning review (sim < {SIM_THRESHOLD})")
    print("Sanity check: lexical_change should rise light < heavy, sim stays high, length_ratio near 1.")


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    sub = p.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("sample")
    s.add_argument("--test", required=True); s.add_argument("--out", required=True)
    s.add_argument("--n", type=int, default=150); s.add_argument("--preds"); s.add_argument("--train")
    b = sub.add_parser("batches")
    b.add_argument("--template", required=True); b.add_argument("--outdir", default="paraphrase_batches")
    m = sub.add_parser("merge")
    m.add_argument("--template", required=True); m.add_argument("--replies", required=True)
    m.add_argument("--method", required=True); m.add_argument("--paraphraser", required=True)
    m.add_argument("--out", required=True)
    v = sub.add_parser("validate")
    v.add_argument("--filled", required=True); v.add_argument("--out", required=True)
    a = p.parse_args()
    {"sample": sample, "batches": batches, "merge": merge, "validate": validate}[a.cmd](a)
