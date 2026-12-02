from pathlib import Path
import json
import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "frontend/src/data/sampleTexts.ts"

DOMAINS = [
    "reddit_eli5",
    "finance",
    "medicine",
    "open_qa",
    "wiki_csai",
]

QUESTIONS_PER_DOMAIN = 5
SEED = 42

test = pd.read_csv(ROOT / "data/processed/test.csv")

samples = []

for domain in DOMAINS:
    subset = test[test["source"] == domain]
    candidates = []

    for question_id, group in subset.groupby("id"):
        human = group[group["target"] == 0]
        ai = group[group["target"] == 1]

        if human.empty or ai.empty:
            continue

        human_answer = human.iloc[0]
        ai_answer = ai.iloc[0]

        candidates.append({
            "id": int(question_id),
            "question": str(human_answer["question"]),
            "source": domain,
            "answers": {
                "human": {
                    "text": str(human_answer["text"]),
                    "label": "human",
                    "target": 0,
                },
                "ai": {
                    "text": str(ai_answer["text"]),
                    "label": "chatgpt",
                    "target": 1,
                },
            },
        })

    selected = pd.DataFrame(candidates).sample(
        n=QUESTIONS_PER_DOMAIN,
        random_state=SEED,
    )

    samples.extend(selected.to_dict("records"))

output = """
export type SampleAnswer = {
  text: string;
  label: "human" | "chatgpt";
  target: 0 | 1;
};

export type SampleQuestion = {
  id: number;
  question: string;
  source: string;
  answers: {
    human: SampleAnswer;
    ai: SampleAnswer;
  };
};

export const sampleQuestions: SampleQuestion[] = 
"""

output += json.dumps(samples, indent=2, ensure_ascii=False)
output += ";\n"

OUTPUT.write_text(output, encoding="utf-8")

print(f"Exported {len(samples)} questions to {OUTPUT}")

paraphrase_data = pd.read_csv(
    ROOT / "data/evaluation/hc3_paraphrase_eval_set.csv"
)

paraphrase_predictions = pd.read_csv(
    ROOT / "data/evaluation/hc3_paraphrase_predictions.csv"
)

paraphrase_metrics = pd.read_csv(
    ROOT / "data/evaluation/hc3_paraphrase_domain_metrics.csv"
)

print(paraphrase_data.shape)
print(paraphrase_predictions.shape)
print(paraphrase_metrics.shape)

deployed_metrics = paraphrase_metrics[
    paraphrase_metrics["model"] == "TF-IDF FFNN"
]

domain_results = {}

for _, row in deployed_metrics.iterrows():
    domain = row["source"]

    domain_results[domain] = {
        "sample_count": int(
            paraphrase_data[
                (paraphrase_data["source"] == domain) &
                (paraphrase_data["level"] == "original")
            ].shape[0]
        ),
        "original": float(row["original"]),
        "light": float(row["light"]),
        "heavy": float(row["heavy"]),
    }

output = (
    "export const domainRobustness = "
    + json.dumps(domain_results, indent=2)
    + ";\n"
)

(
    ROOT / "frontend/src/data/domainRobustness.ts"
).write_text(output, encoding="utf-8")

print("Exported domain robustness statistics")

LEVELS = ["original", "light", "heavy"]

deployed_predictions = paraphrase_predictions[
    paraphrase_predictions["model"] == "TF-IDF FFNN"
]

paraphrase_results = paraphrase_data.merge(
    deployed_predictions[["row_id", "score", "prediction"]],
    on="row_id",
    validate="one_to_one",
)

paraphrase_results = paraphrase_results[
    paraphrase_results["level"].isin(LEVELS)
]

print("Paraphrasing evaluation rows:", len(paraphrase_results))

paraphrase_samples = []

for domain in DOMAINS:
    subset = paraphrase_results[
        paraphrase_results["source"] == domain
    ]

    source_ids = (
        subset["source_id"]
        .drop_duplicates()
        .sample(n=3, random_state=SEED)
    )

    for source_id in source_ids:
        group = subset[subset["source_id"] == source_id]
        variants = []

        for index, level in enumerate(LEVELS):
            row = group[group["level"] == level].iloc[0]

            variants.append({
                "level": index,
                "label": level.capitalize(),
                "text": row["text"],
                "ai_score": float(row["score"]),
                "prediction": int(row["prediction"]),
            })

        paraphrase_samples.append({
            "id": str(source_id),
            "title": group.iloc[0]["question"],
            "source": domain,
            "variants": variants,
        })

        output = """
        export type ParaphraseLevel = 0 | 1 | 2;

        export type ParaphraseVariant = {
          level: ParaphraseLevel;
          label: string;
          text: string;
          ai_score: number;
          prediction: 0 | 1;
        };

        export type ParaphraseSample = {
          id: string;
          title: string;
          source: string;
          variants: ParaphraseVariant[];
        };

        export const paraphraseSamples: ParaphraseSample[] =
        """

        output += json.dumps(
            paraphrase_samples,
            indent=2,
            ensure_ascii=False,
        )

        output += ";\n"

        (
                ROOT / "frontend/src/data/paraphraseSamples.ts"
        ).write_text(output, encoding="utf-8")

        print(f"Exported {len(paraphrase_samples)} paraphrase experiments")