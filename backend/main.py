import os
import re
from functools import lru_cache

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from huggingface_hub import InferenceClient
from pydantic import BaseModel, Field

load_dotenv()

MODEL_ID = "hamzab/roberta-fake-news-classification"
CLICKBAIT_PHRASES = (
    "shocking",
    "exposed",
    "breaking",
    "you won't believe",
    "you won’t believe",
)

app = FastAPI(
    title="TruthLens API",
    description="AI-powered news credibility analysis for the TruthLens MVP.",
    version="1.0.0",
)

frontend_origin = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        frontend_origin,
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AnalyzeRequest(BaseModel):
    title: str = Field(min_length=1, max_length=500)
    content: str = Field(min_length=1, max_length=20_000)


class AnalyzeResponse(BaseModel):
    prediction: str
    confidence: float
    risk_level: str
    warnings: list[str]


@lru_cache
def get_inference_client() -> InferenceClient:
    token = os.getenv("HF_TOKEN")
    if not token:
        raise RuntimeError("HF_TOKEN is not configured.")

    return InferenceClient(provider="hf-inference", api_key=token)


def build_warnings(title: str, content: str) -> list[str]:
    warnings: list[str] = []
    normalized_title = title.casefold()

    if any(phrase in normalized_title for phrase in CLICKBAIT_PHRASES):
        warnings.append(
            "Clickbait or emotionally charged language detected in the headline."
        )

    letters = [character for character in title if character.isalpha()]
    uppercase_letters = [character for character in letters if character.isupper()]
    uppercase_ratio = len(uppercase_letters) / len(letters) if letters else 0
    if len(letters) >= 10 and uppercase_ratio >= 0.65:
        warnings.append(
            "Headline contains an unusually high proportion of capital letters."
        )

    if len(content.strip()) < 100:
        warnings.append("Article content is very short (under 100 characters).")

    source_pattern = re.compile(
        r"\b(source|sources|report|reports|reported|study|studies|official|officials|agency|agencies)\b",
        re.IGNORECASE,
    )
    if not source_pattern.search(content):
        warnings.append(
            "Article does not include common source indicators such as a report, "
            "study, official, or agency."
        )

    return warnings


def normalize_label(label: str) -> str:
    normalized = label.strip().upper().replace(" ", "_")
    if normalized in {"FAKE", "LABEL_0", "0"}:
        return "FAKE"
    if normalized in {"REAL", "TRUE", "LABEL_1", "1"}:
        return "REAL"
    raise ValueError(f"Unsupported model label: {label}")


def calculate_risk(prediction: str, confidence: float) -> str:
    if confidence < 0.7:
        return "Medium Risk"
    return "High Risk" if prediction == "FAKE" else "Low Risk"


def run_classification(title: str, content: str) -> tuple[str, float]:
    formatted_input = f"<title> {title.strip()} <content> {content.strip()} <end>"
    client = get_inference_client()
    results = client.text_classification(
        formatted_input,
        model=MODEL_ID,
        top_k=2,
    )

    if not results:
        raise ValueError("The model returned an empty response.")

    best_result = max(results, key=lambda result: float(result.score))
    return normalize_label(best_result.label), float(best_result.score)


@app.get("/")
def read_root() -> dict[str, str]:
    return {"message": "TruthLens API is running."}


@app.post("/analyze", response_model=AnalyzeResponse)
def analyze_news(payload: AnalyzeRequest) -> AnalyzeResponse:
    title = payload.title.strip()
    content = payload.content.strip()

    if not title or not content:
        raise HTTPException(
            status_code=422,
            detail="Both title and article content are required.",
        )

    warnings = build_warnings(title, content)

    try:
        prediction, confidence = run_classification(title, content)
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except Exception as exc:
        status_code = getattr(getattr(exc, "response", None), "status_code", None)
        if status_code in {401, 403}:
            detail = "Hugging Face authentication failed. Check the HF_TOKEN."
        elif status_code == 429:
            detail = "Hugging Face rate limit reached. Please try again shortly."
        elif status_code == 503:
            detail = "The Hugging Face model is loading. Please try again shortly."
        else:
            detail = "The AI analysis service is temporarily unavailable."
        raise HTTPException(status_code=502, detail=detail) from exc

    return AnalyzeResponse(
        prediction=prediction,
        confidence=round(confidence, 4),
        risk_level=calculate_risk(prediction, confidence),
        warnings=warnings,
    )

