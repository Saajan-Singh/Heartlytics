import joblib
from pathlib import Path

# Resolve models directory relative to this file's location
# This file is at: backend/app/model_loader.py
# Models are at: backend/models/
MODELS_DIR = Path(__file__).resolve().parent.parent / "models"

MODEL = joblib.load(MODELS_DIR / "model.pkl")
SCALER = joblib.load(MODELS_DIR / "scaler.pkl")
FEATURES = joblib.load(MODELS_DIR / "features.pkl")