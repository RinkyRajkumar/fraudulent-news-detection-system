# TruthLens

TruthLens is a full-stack AI fake news detector built with React, Vite, Tailwind CSS, FastAPI, and the Hugging Face Inference API. It combines the `hamzab/roberta-fake-news-classification` model with simple rule-based checks for common credibility warning signs.

> TruthLens provides an AI prediction, not guaranteed fact-checking. Important claims should always be verified with reliable primary sources.

## Project structure

```text
fake-news-detector/
|-- backend/
|   |-- main.py
|   |-- requirements.txt
|   `-- .env.example
`-- frontend/
    |-- src/
    |   |-- components/
    |   |-- lib/
    |   |-- App.jsx
    |   |-- main.jsx
    |   `-- index.css
    |-- package.json
    `-- tailwind.config.js
```

## Run the backend

1. Open a terminal in `backend`.
2. Create and activate a virtual environment:

```bash
python -m venv .venv
```

Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

macOS/Linux:

```bash
source .venv/bin/activate
```

3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Copy `.env.example` to `.env` and add your Hugging Face token:

```env
HF_TOKEN=hf_your_token_here
```

Create a fine-grained token at [Hugging Face settings](https://huggingface.co/settings/tokens) with permission to call Inference Providers.

5. Start FastAPI:

```bash
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`. Interactive docs are at `http://localhost:8000/docs`.

## Run the frontend

1. Open another terminal in `frontend`.
2. Install dependencies:

```bash
npm install
```

3. Start Vite:

```bash
npm run dev
```

Open `http://localhost:5173`.

The frontend uses `http://localhost:8000` by default. To use another backend URL, create `frontend/.env`:

```env
VITE_API_URL=http://localhost:8000
```

## API example

Request:

```bash
curl -X POST http://localhost:8000/analyze \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Agency releases official climate report\",\"content\":\"The agency published a detailed study based on data collected over ten years. Officials said the complete report is available on the agency website.\"}"
```

Body:

```json
{
  "title": "Agency releases official climate report",
  "content": "The agency published a detailed study based on data collected over ten years."
}
```

Response shape:

```json
{
  "prediction": "REAL",
  "confidence": 0.87,
  "risk_level": "Low Risk",
  "warnings": []
}
```

