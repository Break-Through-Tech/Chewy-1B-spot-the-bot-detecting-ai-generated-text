# Spot the Bot — Inference Backend

The FastAPI service loads a fine-tuned RoBERTa classifier to detect AI-generated text. It performs inference only and does not train models or download weights at runtime.

## Model

| Property | Value |
|---|---|
| Architecture | RoBERTa-base |
| Model version | `roberta-384-58k` |
| Training samples | 58,823 |
| Evaluation accuracy | 99.20% |
| Maximum sequence length | 384 tokens |
| Maximum input length | 2,000 characters |
| Classification threshold | 0.5 |
| Inference runtime | PyTorch |

Model artifacts are hosted on [Hugging Face](https://huggingface.co/akeight/spot-the-bot-roberta) and pinned to the commit specified in `roberta_revision.txt` for reproducibility.

Class index 0 represents Human, and index 1 represents AI. The AI score is the softmax output for index 1.

The API rejects inputs exceeding either 2,000 characters or 384 tokens.

## Prerequisites

- Python 3.12
- Git
- Internet access for initial dependency installation and model download
- At least 4 GB of available disk space recommended
- At least 4 GB of available RAM recommended

A GPU and Hugging Face account are not required.

## Local Setup

Clone the repository:

```bash
git clone https://github.com/Break-Through-Tech/Chewy-1B-spot-the-bot-detecting-ai-generated-text.git
cd Chewy-1B-spot-the-bot-detecting-ai-generated-text/backend
```

Create and activate a virtual environment:

```bash
python3.12 -m venv .venv
source .venv/bin/activate
```

On Windows:

```powershell
py -3.12 -m venv .venv
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

Download the model:

```bash
python download_model.py
```

The download script retrieves the pinned public model revision into `backend/model/`. The model artifacts are approximately 502 MB. No Hugging Face token is required.

On macOS, `requirements.txt` installs the PyPI build of PyTorch. On Linux, it installs the CPU-only wheel (`torch==2.9.1+cpu`).

### Start the Server

```bash
uvicorn app.main:app --reload --port 8000
```

The model loads once during application startup, before the server accepts requests. Initial startup may take a moment.

Once running:

- API: http://127.0.0.1:8000
- Interactive API documentation: http://127.0.0.1:8000/docs
- Health check: http://127.0.0.1:8000/health

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Service status, model version, and pinned revision |
| POST | `/predict` | Classifies submitted text |

### Example Prediction

```bash
curl -X POST http://127.0.0.1:8000/predict \
  -H "Content-Type: application/json" \
  -d '{"text":"A sample paragraph for classification."}'
```

The response contains:

- `prediction`
- `ai_score`
- `threshold`
- `model_version`

## Using Existing Model Artifacts

If `models/roberta/roberta_384_58k` is already available locally, the download step can be skipped. The server uses that directory when `backend/model/model.safetensors` is absent.

For a custom model location, set `ROBERTA_MODEL_PATH` to the directory containing the exported model and tokenizer files.

The server loads model artifacts from disk and does not download weights during inference.

## Frontend Integration

The Next.js frontend communicates with FastAPI through its `/api/predict` proxy route.

When running the frontend locally, create or update `frontend/.env.local`:

```env
FASTAPI_URL=http://127.0.0.1:8000
```

Keep the FastAPI server running while using the frontend.

## Troubleshooting

**Model artifacts not found:** Run `python download_model.py` from the `backend/` directory and verify that the model files exist in `backend/model/`.

**Server takes time to start:** The model must load into memory before the API becomes available. Check the terminal logs for startup progress.

**Frontend cannot connect:** Confirm that FastAPI is running on port 8000 and that `FASTAPI_URL` is configured correctly.

**Input rejected:** Ensure the submitted text does not exceed 2,000 characters or 384 tokens.

## Legacy TF-IDF Model

The previous TF-IDF neural network implementation remains in `app/inference_tfidf.py` for reference and rollback. Its Keras and Joblib artifacts remain in `models/`.

The legacy predictor is not loaded by the current service.
