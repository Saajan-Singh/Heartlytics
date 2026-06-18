import numpy as np
from app.model_loader import MODEL, SCALER, FEATURES

def predict_heart_disease(data):
    """
    Predict heart disease risk using the ML model.
    Uses FEATURES list from features.pkl to ensure correct feature ordering.
    """

    # Build feature array in the exact order the model expects
    features = np.array([[
        getattr(data, feat) for feat in FEATURES
    ]])

    features_scaled = SCALER.transform(features)

    prediction = MODEL.predict(features_scaled)[0]
    probability = MODEL.predict_proba(features_scaled)[0][1]

    if probability > 0.80:
        RiskLevel = "High"
    elif probability > 0.50:
        RiskLevel = "Medium"
    else:
        RiskLevel = "Low"

    return {
        "prediction": int(prediction),
        "risk_score": round(float(probability), 4),
        "Risk Level": RiskLevel
    }