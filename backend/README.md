# Spot the Bot inference backend

The FastAPI service loads the fine-tuned RoBERTa classifier and scores text. It does not train, and it does not download weights while it is running.

The checkpoint is [akeight/spot-the-bot-roberta](https://huggingface.co/akeight/spot-the-bot-roberta) at the commit in `roberta_revision.txt`. Index 0 is Human and index 1 is AI. The score is the softmax probability of index 1. The model reads at most 384 tokens, so the API accepts 2,000 characters and rejects anything that tokenizes past 384 tokens.

The previous TF-IDF predictor remains in `app/inference_tfidf.py` and is not imported. Its Keras and joblib files remain in `models/`.

## Run locally

From the repository root:

```bash
cd backend
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
export ROBERTA_MODEL_PATH="../models/roberta/roberta_384_58k"
uvicorn app.main:app --reload --port 8000
```

`ROBERTA_MODEL_PATH` is optional when that local folder is present. Check `GET /health`, open `/docs`, and try `POST /predict` with:

```json
{"text":"A sample paragraph for classification."}
```

The Next.js frontend sends requests through its own `/api/predict` route. Set `FASTAPI_URL=http://127.0.0.1:8000` in `frontend/.env.local` when running the frontend locally.

## Deploy the backend

Keep the existing Railway service. The root directory stays `backend`, and the automatic builder stays as it is. No Dockerfile and no Hugging Face token.

- `requirements.txt` installs the Linux CPU wheel `torch==2.9.1+cpu`. A Mac install uses the matching PyPI build, which is CPU-only on macOS. The `+cpu` wheel is what Railway installs.
- The repo-root `railway.toml` build command is `python download_model.py`. Railway runs it after installing requirements, inside the `backend` directory. The script downloads the pinned revision into `backend/model/`, which is part of the deployed app directory.
- Startup loads that directory with Hub network access disabled. One Uvicorn worker. The default worker count is already 1. Add `--workers 1` to the existing start command if it is not already there: `uvicorn app.main:app --host 0.0.0.0 --port $PORT --workers 1`.
- Set the service memory to 2 GB. Move to 3 GB only if resident memory after load is near 1.8 GB.
- The healthcheck path is `/health` and the timeout is 180 seconds, so the process can load the weights from disk before Railway sends traffic.
- Do not add `HF_TOKEN`. Leave `FASTAPI_URL` on Vercel pointed at this same service. Leave `FRONTEND_ORIGIN` only if it is already set.

On the first build, the install log should show `torch-2.9.1+cpu` and no `nvidia-*` packages. If pip installs a CUDA wheel, set `RAILPACK_INSTALL_CMD` to install `torch==2.9.1+cpu --index-url https://download.pytorch.org/whl/cpu` and then `pip install -r requirements.txt`.

The API's `ai_score` is a raw softmax score and is not a calibrated probability. Predictions are experimental and should not be treated as proof of authorship.
