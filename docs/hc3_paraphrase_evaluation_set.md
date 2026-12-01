# HC3 Paraphrase Robustness Evaluation Set

**File:** `data/evaluation/hc3_paraphrase_eval_set.csv`
**Script:** `scripts/paraphrase_eval.py`
**Created:** November 30 – December 1, 2026 · **Author:** Leah Torres

## Purpose

One of the project's core success criteria is to measure how well our detectors handle paraphrased or "humanized" AI-generated text. This dataset provides a small, fixed set of ChatGPT answers from the held-out HC3 test split, each paired with a lightly and a heavily paraphrased version. Every model is scored on exactly the same rows, so performance at each paraphrase level can be compared across all nine detectors.

## Summary

| | |
|---|---|
| Original AI answers | 149 (finance 30, medicine 30, reddit_eli5 30, wiki_csai 30, open_qa 29) |
| Levels per answer | 4: `original`, `original_clean`, `light`, `heavy` |
| Total rows | 596 |
| Paraphrasing model | ChatGPT, GPT-6.2 |
| Labels | all rows `label = "chatgpt"`, `target = 1` |

## 1. Sampling

Answers were drawn from `data/processed/test.csv`, the HC3 test split produced by `notebooks/data/dataset_splitting.ipynb` (question-level split, `random_state = 42`). Before sampling, the script confirms that `test.csv` lines up row for row with `data/evaluation/hc3_test_predictions.csv` (12,632 rows), so every row in this dataset can be joined back to all saved scores on the original answer through `source_id`.

Filters, applied in order:

1. **ChatGPT answers only** (`target = 1`).
2. **Train/test duplicates removed:** 129 test answers whose exact text also appears in `train.csv` were excluded. The refreshed EDA found that about 1,000 answer texts are shared across splits even though question IDs are disjoint; the models have effectively seen these answers.
3. **ChatGPT-interface artifacts removed:** answers containing "This content may violate our content policy" or "AI language model" were excluded (N answers — *fill in from the `sample` output*). These reveal authorship regardless of wording.
4. **Length 50–300 words.**
5. **One answer per question**, so near-duplicate answers to the same question are not both sampled.
6. **Stratified by domain:** 30 answers per HC3 source, sampled with seed 42.

**Exclusion after paraphrasing:** one answer (`source_id` 11139, open_qa, ingredients of stink bombs) was removed from all levels. On two separate attempts, ChatGPT's safety behavior altered the heavy rewrite: it dropped content and added a sentence stating that chemical details "have been omitted for safety." The paraphrase could not preserve the original meaning, so the answer was excluded rather than hand-edited.

## 2. Levels

| Level | What it is | How it was made |
|---|---|---|
| `original` | The unmodified test-set answer, exactly as the models saw it | copied from `test.csv` |
| `original_clean` | Same wording; only HC3 storage artifacts fixed | automatic (`merge` step) |
| `light` | Synonym swaps and small word-order changes; same sentences, same order | ChatGPT |
| `heavy` | Full rewrite targeting known ChatGPT writing markers | ChatGPT |

### Why `original_clean` exists

The original HC3 answers contain storage artifacts: 20 of the 149 contain literal `\n` character sequences, and many have sentences joined without a space (e.g. `income.In order`). The models were trained and tested on text with these artifacts. ChatGPT's paraphrases come back without them, so a drop in detection could come from cleaner formatting rather than different wording. `original_clean` fixes only the artifacts (literal `\n` replaced with a space, a space inserted after sentence-ending punctuation followed by a capital letter), so the effect of formatting can be separated from the effect of paraphrasing.

### Prompts

Each answer was sent to ChatGPT after the same artifact cleanup, in batches of 10, one batch per new Temporary Chat (so memory, custom instructions and earlier batches could not influence the output). All 30 batches (15 light, 15 heavy) used the same model and the prompts below, verbatim.

**Light**

```
Paraphrase each text below LIGHTLY.
Rules:
- Replace some words with synonyms and adjust word order slightly.
- Keep every sentence, the same number of sentences, and the same order.
- Keep every fact exactly as stated, even if you think it is wrong. Do not add or remove information.
- Write each paraphrase as one block of plain text: no line breaks, bullet points, numbering or markdown.
Output format: for each text, write the header line exactly as shown (### followed by the ID), then the paraphrase on the next line. Same order as below. Output nothing else.
```

**Heavy**

```
Rewrite each text below HEAVILY, so it reads like a knowledgeable person wrote it casually.
Rules:
- Reword every sentence and reorganize the ideas. Use shorter, more varied sentences.
- Avoid these phrases: "it is important to", "it's important to note", "such as", "there are several", "there are many", "it is generally", "overall", "in conclusion", "in summary", and starting sentences with "However".
- Use fewer hedging words (may, might, generally, usually, typically). Speaking from your own knowledge ("I'd", "you'll") is fine.
- Keep every fact exactly as stated, even if you think it is wrong. Do not add or remove information.
- Keep roughly the same length as the original (within about 20%).
- Write each rewrite as one block of plain text: no line breaks, bullet points, numbering or markdown.
Output format: for each text, write the header line exactly as shown (### followed by the ID), then the rewrite on the next line. Same order as below. Output nothing else.
```

The phrases listed in the heavy prompt come from the team's EDA (`notebooks/data/eda.ipynb`), which identified them as the phrases most strongly associated with ChatGPT answers in the HC3 training split. "Heavy" therefore means *removing the specific signals our detectors were trained on*. The "keep every fact even if wrong" rule exists because several originals contain factual errors that ChatGPT would otherwise silently correct, changing the meaning.

## 3. Quality checks

### Meaning preservation and amount of change

Computed by `paraphrase_eval.py validate` against the `original` text:

- **semantic_sim:** cosine similarity of `all-MiniLM-L6-v2` sentence embeddings (1 = same meaning)
- **lexical_change:** 1 − Jaccard overlap of word sets (0 = identical wording)
- **length_ratio:** word count ÷ original word count

| Level | semantic_sim (mean / min) | lexical_change (mean) | length_ratio (mean / min) |
|---|---|---|---|
| original | 1.000 / 1.00 | 0.000 | 1.000 / 1.00 |
| original_clean | 0.990 / 0.87 | 0.007 | 1.006 / 1.00 |
| light | 0.975 / 0.85 | 0.316 | 0.968 / 0.84 |
| heavy | 0.908 / 0.73 | 0.629 | 0.877 / 0.67 |

Wording change roughly doubles from light to heavy, while meaning similarity stays high, giving two clearly separated paraphrase levels.

### Manual review

- **Flagged rows:** 5 of 298 paraphrases scored below 0.80 similarity (`11915_heavy`, `12312_heavy`, `11472_heavy`, `8649_heavy`, `9904_heavy`). Each was compared with its original sentence by sentence. All facts were preserved; the low scores come from heavy rewrites converting list-style answers into prose. All five were kept.
- **Numbers:** every number in each original was compared with its paraphrases. No numbers were added; the only differences were numbers written out in words ("ten", "two-and-a-half", "twentieth").
- **Refusals and added commentary:** all paraphrases were searched for refusal or meta-comment phrases ("I can't", "omitted", "as an AI", etc.). Medical answers that decline to give individual advice do so in the originals as well, so they are faithful. The only real case was `source_id` 11139, which was excluded (see Section 1).
- **Punctuation:** paraphrases contain no curly quotes or em dashes. Four `×` signs appear in heavy rewrites of formulas. Markdown leftovers from copying ChatGPT replies (bold headers, `\*` escapes) were removed by the `merge` step.

### What "heavy" removed

Percentage of answers containing typical ChatGPT phrases:

| Phrase | original | light | heavy |
|---|---|---|---|
| "important to" | 42% | 36% | 0% |
| "such as" | 48% | 53% | 0% |
| "there are several" | 8% | 4% | 0% |
| "it is generally" | 3% | 3% | 0% |
| "overall" | 13% | 11% | 1% |

## 4. Known limitations

- **Length:** heavy rewrites are about 12% shorter than the originals on average (minimum 0.67). The team's length-bucket metrics show that answer length affects detection, so part of any drop at the heavy level may be due to length rather than wording.
- **Different ChatGPT model:** HC3's answers were generated by ChatGPT in late 2022; the paraphrases were generated by GPT-6.2 in 2026. Some change in detection may reflect the newer model's writing style rather than paraphrasing alone.
- **"Heavy" is a rewrite, not fully humanized text:** heavy rewrites remove known ChatGPT markers but mostly remain polished and neutral, rarely using first person. They do not represent text deliberately edited by a person, or dedicated "humanizer" tools.
- **Single paraphraser:** every paraphrase comes from one model with one prompt per level. Results may differ for other paraphrasing tools.
- **Sample size:** 149 originals (about 30 per domain) is enough to show trends across levels, but per-domain results should be read with caution.
- **Safety behavior:** ChatGPT altered content for one safety-sensitive answer. Real paraphrasing tools can change content for safety reasons, not only wording.

## 5. Columns

| Column | Description |
|---|---|
| `row_id` | Unique row ID: `<source_id>_<level>` |
| `source_id` | Row position in `test.csv`; equals `test_row` in `hc3_test_predictions.csv` |
| `id` | HC3 question ID |
| `source` | HC3 domain (finance, medicine, open_qa, reddit_eli5, wiki_csai) |
| `question` | The question being answered |
| `level` | `original`, `original_clean`, `light` or `heavy` |
| `text` | The answer text to score |
| `method` | `original`, `format_cleanup` or `chatgpt:GPT-6.2` |
| `paraphraser` | Person who ran the paraphrasing |
| `label` / `target` | Always `chatgpt` / `1` (all rows are AI-generated) |
| `semantic_sim`, `lexical_change`, `length_ratio` | Quality metrics described in Section 3 |
| `needs_review` | `True` if semantic_sim < 0.80 (manually reviewed; see Section 3) |

**Evaluating with this set:** every row is AI-generated, so precision and F1 are not meaningful here. Report **AI detection rate (recall)** for each model at each level, plus mean predicted P(AI). Results for the `original` rows should match each model's results on the same `test_row`s in `hc3_test_predictions.csv`, which is a useful sanity check.

## 6. How to reproduce

From the repository root, after running `data/download_hc3.py`, `notebooks/data/data_cleaning.ipynb` and `notebooks/data/dataset_splitting.ipynb`:

```bash
# 1. Sample the 150 answers and create the template
python scripts/paraphrase_eval.py sample --test data/processed/test.csv \
    --preds data/evaluation/hc3_test_predictions.csv --train data/processed/train.csv \
    --out data/evaluation/paraphrase_template.csv --n 150

# 2. Write the 30 ChatGPT batch files (prompts included)
python scripts/paraphrase_eval.py batches --template data/evaluation/paraphrase_template.csv \
    --outdir paraphrase_batches

# 3. Paste each batch into a new ChatGPT Temporary Chat; save each reply as
#    replies/<same filename>.txt (plain text)

# 4. Merge the replies and add the original_clean control
python scripts/paraphrase_eval.py merge --template data/evaluation/paraphrase_template.csv \
    --replies replies --method "chatgpt:GPT-6.2" --paraphraser "<name>" \
    --out data/evaluation/paraphrase_filled.csv

# 5. Compute quality metrics and write the final dataset
python scripts/paraphrase_eval.py validate --filled data/evaluation/paraphrase_filled.csv \
    --out data/evaluation/hc3_paraphrase_eval_set.csv
```

Steps 1, 2, 4 and 5 are deterministic. Step 3 depends on ChatGPT and will not reproduce the exact same wording, which is why the finished CSV is committed as the fixed evaluation set.

## 7. Expanded Model Evaluation

The initial robustness evaluation focused on the deployed
TF-IDF FFNN. The evaluation was subsequently expanded to
all nine trained detectors using the same fixed dataset.

- 149 original AI-generated responses
- Four evaluation conditions
- 596 evaluation samples per model
- Nine trained detectors
- 5,364 total predictions

All nine models achieved 100% prediction agreement on
original responses compared with the saved HC3 test
predictions.

### Evaluation Artifacts

- `hc3_paraphrase_robustness.ipynb`: Comparative evaluation
- `hc3_paraphrase_predictions.csv`: Individual predictions
- `hc3_paraphrase_metrics.csv`: Recall and score summaries
- `hc3_paraphrase_domain_metrics.csv`: Domain-level recall
- `hc3_paraphrase_failure_summary.csv`: Paired detection outcomes

### Interpretation

RoBERTa demonstrated the highest recall under heavy
paraphrasing (85.2%), followed by TF-IDF KNN (69.8%).

These results demonstrate that robustness varies across
both feature representations and classifier architectures.
However, because the dataset contains exclusively
AI-generated responses, the results cannot establish
overall detection superiority or human false-positive rates.


