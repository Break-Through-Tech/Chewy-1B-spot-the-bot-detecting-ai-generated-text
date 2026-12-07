"""Check the local RoBERTa checkpoint before a Railway deploy.

Loads the model from disk, checks the label head and the 384-token limit,
and prints resident memory and latency. Exits non-zero when a check fails.
"""
import json
import resource
import sys
import time
from pathlib import Path

import torch
from fastapi.testclient import TestClient

BACKEND_ROOT = Path(__file__).resolve().parents[1]
REPO_ROOT = BACKEND_ROOT.parent
sys.path.insert(0, str(BACKEND_ROOT))

from app.inference import (  # noqa: E402
    EXPECTED_MAX_LENGTH,
    EXPECTED_TRAINING_EXAMPLES,
    MAX_LENGTH,
    PINNED_REVISION,
)
from app.main import MAX_CHARACTERS, app

SAMPLE_FILE = REPO_ROOT / "frontend" / "src" / "data" / "sampleTexts.ts"
PREDICT_KEYS = {"prediction", "ai_score", "threshold", "model_version"}


def fail(message: str) -> None:
    print(f"FAIL {message}")
    raise SystemExit(1)


def load_labeled_samples() -> list[tuple[str, str]]:
    source = SAMPLE_FILE.read_text()
    samples: list[tuple[str, str]] = []
    cursor = 0
    while True:
        label_at = source.find('"label": "', cursor)
        if label_at < 0:
            break
        label = source[label_at + len('"label": "') :]
        label = label.split('"', 1)[0]
        text_at = source.rfind('"text": "', 0, label_at)
        if text_at < 0:
            cursor = label_at + 1
            continue
        raw: list[str] = []
        index = text_at + len('"text": "')
        while index < len(source):
            if source[index] == "\\":
                raw.append(source[index : index + 2])
                index += 2
                continue
            if source[index] == '"':
                text = json.loads('"' + "".join(raw) + '"')
                if label in {"human", "chatgpt"}:
                    samples.append((label, text))
                break
            raw.append(source[index])
            index += 1
        cursor = label_at + 1
    return samples


def resident_mb() -> float:
    rss = resource.getrusage(resource.RUSAGE_SELF).ru_maxrss
    if sys.platform == "darwin":
        return rss / (1024 * 1024)
    return rss / 1024


def passage_at_token_limit(predictor) -> str:
    piece = "The quick brown fox studies the evidence carefully. "
    text = ""
    while True:
        candidate = text + piece
        if predictor.count_tokens(candidate) > MAX_LENGTH:
            if not text:
                fail("Could not build a passage inside the token window.")
            return text
        text = candidate


def main() -> None:
    if "+cpu" not in torch.__version__ and sys.platform == "linux":
        fail(f"Linux runtime is {torch.__version__}, expected the +cpu wheel.")
    if torch.cuda.is_available():
        fail("CUDA is available. This service is CPU-only.")

    with TestClient(app) as client:
        health = client.get("/health")
        if health.status_code != 200:
            fail(f"/health returned {health.status_code}")
        body = health.json()
        if body.get("status") != "ok":
            fail(f"/health status is {body.get('status')}")
        if body.get("model_version") != "roberta-384-58k":
            fail(f"model_version is {body.get('model_version')}")
        if body.get("revision") != PINNED_REVISION:
            fail(f"revision is {body.get('revision')}")
        print(
            f"health ok model={body['model_version']} revision={body['revision']}"
        )

        predictor = app.state.predictor
        if predictor.revision != PINNED_REVISION:
            fail("Predictor revision does not match the pin.")
        if type(predictor.model).__name__ != "RobertaForSequenceClassification":
            fail(f"Loaded {type(predictor.model).__name__}.")
        if predictor.model.config.num_labels != 2:
            fail(f"num_labels is {predictor.model.config.num_labels}.")
        shape = tuple(predictor.model.classifier.out_proj.weight.shape)
        if shape != (2, 768):
            fail(f"Classifier weight shape is {shape}.")
        results = json.loads((predictor.model_dir / "results.json").read_text())
        if results.get("training_examples") != EXPECTED_TRAINING_EXAMPLES:
            fail("training_examples does not match the 58k checkpoint.")
        if results.get("max_length") != EXPECTED_MAX_LENGTH:
            fail("results.json max_length is not 384.")
        if predictor.tokenizer.model_max_length != 512:
            fail(
                "Tokenizer default changed. Inference must still pass max_length 384."
            )

        probe = "A short sentence for the score check."
        encoded = predictor.tokenizer(
            probe,
            add_special_tokens=True,
            truncation=False,
            max_length=MAX_LENGTH,
            return_tensors="pt",
        )
        if encoded["input_ids"].shape[-1] > MAX_LENGTH:
            fail("Probe exceeded 384 tokens.")
        with torch.inference_mode():
            logits = predictor.model(**encoded).logits
        expected_score = float(torch.softmax(logits, dim=-1)[0, 1])
        scored = predictor.predict(probe)
        if set(scored) != PREDICT_KEYS:
            fail(f"Predict keys are {sorted(scored)}.")
        if abs(scored["ai_score"] - expected_score) > 1e-6:
            fail("ai_score is not softmax probability of class 1.")
        if not 0.0 <= scored["ai_score"] <= 1.0:
            fail("ai_score is outside 0 to 1.")
        expected_label = "AI" if expected_score >= 0.5 else "Human"
        if scored["prediction"] != expected_label or scored["threshold"] != 0.5:
            fail("Label or threshold does not match class 1 at 0.5.")

        too_many_characters = client.post(
            "/predict",
            json={"text": "word " * 500},
        )
        if too_many_characters.status_code != 422 or "ai_score" in too_many_characters.text:
            fail("A passage over 2,000 characters was not rejected.")

        dense = ("https://example.com/a?q=1&x=2 " * 60).strip()
        if len(dense) > MAX_CHARACTERS:
            fail("Dense fixture is over the character cap.")
        if predictor.count_tokens(dense) <= MAX_LENGTH:
            fail("Dense fixture does not exceed 384 tokens.")
        too_many_tokens = client.post("/predict", json={"text": dense})
        if too_many_tokens.status_code != 422 or "ai_score" in too_many_tokens.text:
            fail("A dense passage under 2,000 characters was scored from a prefix.")

        labeled = [
            (label, text)
            for label, text in load_labeled_samples()
            if 80 <= len(text) <= 400 and predictor.count_tokens(text) <= MAX_LENGTH
        ]
        chosen = []
        for wanted in ("human", "chatgpt"):
            match = next((item for item in labeled if item[0] == wanted), None)
            if match is None:
                fail(f"No short {wanted} sample was available.")
            chosen.append(match)

        print(f"rss_after_load_mb {resident_mb():.1f}")
        for label, text in chosen:
            started = time.perf_counter()
            result = predictor.predict(text)
            elapsed_ms = (time.perf_counter() - started) * 1000
            print(
                f"sample {label} chars={len(text)} tokens={predictor.count_tokens(text)} "
                f"prediction={result['prediction']} ai_score={result['ai_score']:.4f} "
                f"latency_ms={elapsed_ms:.1f}"
            )
            expected = "Human" if label == "human" else "AI"
            if result["prediction"] != expected:
                fail(
                    f"{label} sample scored {result['prediction']} "
                    f"({result['ai_score']:.4f})."
                )

        full = passage_at_token_limit(predictor)
        started = time.perf_counter()
        full_result = predictor.predict(full)
        full_ms = (time.perf_counter() - started) * 1000
        full_tokens = predictor.count_tokens(full)
        if full_tokens > MAX_LENGTH or "ai_score" not in full_result:
            fail("Full-window passage was not scored.")
        print(
            f"full_window chars={len(full)} tokens={full_tokens} "
            f"latency_ms={full_ms:.1f} rss_mb={resident_mb():.1f}"
        )
        print(f"torch {torch.__version__} threads={torch.get_num_threads()}")
        print("PASS")


if __name__ == "__main__":
    main()
