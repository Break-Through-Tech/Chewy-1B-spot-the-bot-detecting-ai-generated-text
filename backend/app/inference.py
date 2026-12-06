"""Load the fine-tuned RoBERTa classifier and score incoming text.

The checkpoint is the public Hub revision pinned in roberta_revision.txt.
Startup reads local files only and does not download weights.
"""
import json
import os
import threading
from pathlib import Path

os.environ["HF_HUB_OFFLINE"] = "1"
os.environ["TRANSFORMERS_OFFLINE"] = "1"

import torch
from transformers import AutoModelForSequenceClassification, AutoTokenizer

BACKEND_ROOT = Path(__file__).resolve().parents[1]
REPO_ROOT = BACKEND_ROOT.parent
PINNED_REVISION = "b93c748076e14df04e3a55b00a1c2da487a071ff"
REVISION_FILE = BACKEND_ROOT / "roberta_revision.txt"
BAKED_MODEL_DIR = BACKEND_ROOT / "model"
LOCAL_MODEL_DIR = REPO_ROOT / "models" / "roberta" / "roberta_384_58k"

MAX_LENGTH = 384
THRESHOLD = 0.5
MODEL_VERSION = "roberta-384-58k"
EXPECTED_TRAINING_EXAMPLES = 58823
EXPECTED_MAX_LENGTH = 384


class PassageTooLongError(ValueError):
    """The passage tokenizes past the 384-token window."""


def resolve_model_dir() -> Path:
    configured = os.getenv("ROBERTA_MODEL_PATH")
    if configured:
        return Path(configured).expanduser().resolve()
    if (BAKED_MODEL_DIR / "model.safetensors").is_file():
        return BAKED_MODEL_DIR
    return LOCAL_MODEL_DIR


def read_pinned_revision() -> str:
    if not REVISION_FILE.is_file():
        raise FileNotFoundError(
            "Missing backend/roberta_revision.txt. The deployed model must be pinned."
        )
    revision = REVISION_FILE.read_text().strip()
    if revision != PINNED_REVISION:
        raise RuntimeError(
            f"roberta_revision.txt is {revision}, expected {PINNED_REVISION}."
        )
    return revision


class RobertaPredictor:
    def __init__(self, model_dir: Path | None = None):
        self.revision = read_pinned_revision()
        self.model_dir = Path(model_dir) if model_dir is not None else resolve_model_dir()
        weights = self.model_dir / "model.safetensors"
        if not weights.is_file():
            raise FileNotFoundError(
                "Missing model.safetensors in "
                f"{self.model_dir}. Set ROBERTA_MODEL_PATH or run "
                "python download_model.py during the Railway build."
            )
        self._check_checkpoint_identity()
        torch.set_num_threads(1)
        self.tokenizer = AutoTokenizer.from_pretrained(
            self.model_dir,
            local_files_only=True,
        )
        self.model = AutoModelForSequenceClassification.from_pretrained(
            self.model_dir,
            local_files_only=True,
        )
        self.model.to("cpu")
        self.model.eval()
        self._check_head()
        self.model_version = MODEL_VERSION
        self._predict_lock = threading.Lock()

    def _check_checkpoint_identity(self) -> None:
        shipped = self.model_dir / "revision.txt"
        if shipped.is_file() and shipped.read_text().strip() != self.revision:
            raise RuntimeError(
                f"Model directory revision does not match {self.revision}."
            )
        results_path = self.model_dir / "results.json"
        if not results_path.is_file():
            raise FileNotFoundError(f"Missing results.json in {self.model_dir}.")
        results = json.loads(results_path.read_text())
        training_examples = results.get("training_examples")
        max_length = results.get("max_length")
        if training_examples != EXPECTED_TRAINING_EXAMPLES or max_length != EXPECTED_MAX_LENGTH:
            raise RuntimeError(
                "Checkpoint results.json does not match roberta_384_58k "
                f"({EXPECTED_TRAINING_EXAMPLES} examples, max length {EXPECTED_MAX_LENGTH}). "
                f"Found training_examples={training_examples}, max_length={max_length}."
            )

    def _check_head(self) -> None:
        config = self.model.config
        if config.model_type != "roberta":
            raise RuntimeError(f"Expected roberta, loaded {config.model_type}.")
        if type(self.model).__name__ != "RobertaForSequenceClassification":
            raise RuntimeError(
                f"Expected RobertaForSequenceClassification, loaded {type(self.model).__name__}."
            )
        if config.num_labels != 2:
            raise RuntimeError(f"Expected 2 labels, loaded {config.num_labels}.")
        out_proj = getattr(getattr(self.model, "classifier", None), "out_proj", None)
        shape = tuple(out_proj.weight.shape) if out_proj is not None else None
        if shape != (2, 768):
            raise RuntimeError(f"Expected classifier weight shape [2, 768], found {shape}.")

    def count_tokens(self, text: str) -> int:
        # truncation stays off so an over-long passage is rejected instead of scored.
        # max_length is passed only to keep the tokenizer from warning while counting.
        encoded = self.tokenizer(
            text,
            add_special_tokens=True,
            truncation=False,
            max_length=MAX_LENGTH,
            verbose=False,
            return_attention_mask=False,
        )
        return len(encoded["input_ids"])

    def predict(self, text: str) -> dict:
        if not text.strip():
            raise ValueError("Text must not be empty")
        token_count = self.count_tokens(text)
        if token_count > MAX_LENGTH:
            raise PassageTooLongError(
                "Text exceeds 384 tokens. Shorten the passage so the model can "
                "score all of it."
            )
        inputs = self.tokenizer(
            text,
            add_special_tokens=True,
            truncation=False,
            max_length=MAX_LENGTH,
            return_tensors="pt",
        )
        with self._predict_lock:
            with torch.inference_mode():
                logits = self.model(**inputs).logits
        ai_score = float(torch.softmax(logits, dim=-1)[0, 1])
        predicted_class = int(ai_score >= THRESHOLD)
        return {
            "prediction": "AI" if predicted_class == 1 else "Human",
            "ai_score": ai_score,
            "threshold": THRESHOLD,
            "model_version": MODEL_VERSION,
        }
