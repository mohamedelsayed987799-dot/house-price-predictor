"""
app.py
------
Backend للموقع: بيحمل الموديل الحقيقي (model.pkl) وبيعمل serve للموقع نفسه
(الصفحات الثابتة) + API endpoint للتنبؤ بسعر الشقة.

تشغيل:
    uvicorn app:app --reload

بعد كده افتح المتصفح على:
    http://127.0.0.1:8000
"""

import warnings
from pathlib import Path

import joblib
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field

warnings.filterwarnings("ignore")  # بيكتم تحذير اختلاف نسخة sklearn، مش خطر

BASE_DIR = Path(__file__).resolve().parent

# ---------------------------------------------------------------------------
# 1) تحميل الموديل مرة واحدة وقت تشغيل السيرفر
# ---------------------------------------------------------------------------
MODEL_PATH = BASE_DIR / "model.pkl"
if not MODEL_PATH.exists():
    raise RuntimeError("model.pkl مش موجود جنب app.py")

model = joblib.load(MODEL_PATH)

# أسماء الأعمدة اللي الموديل اتدرب عليها بنفس الترتيب (total_sqft, bath, bhk, location_...)
FEATURE_NAMES = list(model.feature_names_in_)
FEATURE_INDEX = {name: idx for idx, name in enumerate(FEATURE_NAMES)}
N_FEATURES = len(FEATURE_NAMES)

# استخراج قائمة المناطق (locations) من أسماء الأعمدة
LOCATIONS = sorted(
    name.replace("location_", "", 1)
    for name in FEATURE_NAMES
    if name.startswith("location_") and name != "location_Other"
)

# ---------------------------------------------------------------------------
# 2) إعداد التطبيق
# ---------------------------------------------------------------------------
app = FastAPI(
    title="Bengaluru House Price Estimator",
    description="API لتوقع سعر الشقق في بنغالورو باستخدام موديل Linear Regression مدرب مسبقًا",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class PredictionInput(BaseModel):
    location: str = Field(..., example="Whitefield", description="اسم المنطقة")
    total_sqft: float = Field(..., gt=0, example=1200, description="المساحة الإجمالية بالقدم المربع")
    bath: int = Field(..., ge=1, le=20, example=2, description="عدد الحمامات")
    bhk: int = Field(..., ge=1, le=20, example=2, description="عدد الغرف (BHK)")


class PredictionOutput(BaseModel):
    predicted_price_lakhs: float
    predicted_price_inr: float
    price_per_sqft: float
    location_used: str


# ---------------------------------------------------------------------------
# 3) API endpoints
# ---------------------------------------------------------------------------
@app.get("/api/locations")
def get_locations():
    """قائمة كل المناطق اللي الموديل بيعرفها (للاستخدام في dropdown بالفرونت إند)"""
    return {"locations": LOCATIONS}


@app.get("/api/health")
def health_check():
    return {"status": "ok", "model_loaded": model is not None, "n_features": N_FEATURES}


@app.post("/api/predict", response_model=PredictionOutput)
def predict(input_data: PredictionInput):
    try:
        x = np.zeros(N_FEATURES)
        x[FEATURE_INDEX["total_sqft"]] = input_data.total_sqft
        x[FEATURE_INDEX["bath"]] = input_data.bath
        x[FEATURE_INDEX["bhk"]] = input_data.bhk

        # تحديد عمود المنطقة (location) المناسب، ولو مش موجودة نستخدم "Other"
        location_col = f"location_{input_data.location.strip()}"
        used_location = input_data.location.strip()
        if location_col in FEATURE_INDEX:
            x[FEATURE_INDEX[location_col]] = 1
        elif "location_Other" in FEATURE_INDEX:
            x[FEATURE_INDEX["location_Other"]] = 1
            used_location = "Other"
        # لو مفيش عمود Other أصلاً، بيكمل من غير ما يحدد منطقة (كل الأعمدة صفر)

        predicted_lakhs = float(model.predict([x])[0])
        predicted_lakhs = max(predicted_lakhs, 0)  # تحسبًا لأي قيمة سالبة غير منطقية
        predicted_inr = predicted_lakhs * 100000
        price_per_sqft = predicted_inr / input_data.total_sqft

        return PredictionOutput(
            predicted_price_lakhs=round(predicted_lakhs, 2),
            predicted_price_inr=round(predicted_inr, 2),
            price_per_sqft=round(price_per_sqft, 2),
            location_used=used_location,
        )

    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


# ---------------------------------------------------------------------------
# 4) تقديم صفحات الموقع الثابتة (HTML/CSS/JS)
# ---------------------------------------------------------------------------
@app.get("/")
def serve_home():
    return FileResponse(BASE_DIR / "static" / "pages" / "index.html")


@app.get("/estimate")
def serve_estimate():
    return FileResponse(BASE_DIR / "static" / "pages" / "predict.html")


@app.get("/about")
def serve_about():
    return FileResponse(BASE_DIR / "static" / "pages" / "about.html")


app.mount("/assets", StaticFiles(directory=BASE_DIR / "static"), name="assets")
