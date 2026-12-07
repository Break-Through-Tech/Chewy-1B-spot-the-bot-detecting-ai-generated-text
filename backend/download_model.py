"""Download the pinned RoBERTa revision into backend/model/.

Railway runs this after pip install. The files stay in the image because they
are written in the app directory, not the Hugging Face cache.
"""
from pathlib import Path

from huggingface_hub import snapshot_download

ROOT = Path(__file__).resolve().parent
REVISION = (ROOT / "roberta_revision.txt").read_text().strip()
DEST = ROOT / "model"
REPO_ID = "akeight/spot-the-bot-roberta"


def main() -> None:
    DEST.mkdir(parents=True, exist_ok=True)
    snapshot_download(
        repo_id=REPO_ID,
        revision=REVISION,
        local_dir=DEST,
    )
    (DEST / "revision.txt").write_text(REVISION + "\n")
    weights = DEST / "model.safetensors"
    if not weights.is_file():
        raise FileNotFoundError(f"Download finished without {weights}.")
    print(f"Saved {REPO_ID}@{REVISION} to {DEST}")


if __name__ == "__main__":
    main()
