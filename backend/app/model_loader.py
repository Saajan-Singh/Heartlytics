import joblib

MODEL = joblib.load("models/model.pkl")
SCALER = joblib.load("models/scaler.pkl")
FEATURES = joblib.load("models/features.pkl")