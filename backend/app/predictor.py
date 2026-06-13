import numpy as np
from app.model_loader import MODEL, SCALER

def predict_heart_disease(data):

    features = np.array([[
        data.age,
        data.sex,
        data.cp,
        data.trestbps,
        data.chol,
        data.fbs,
        data.restecg,
        data.thalach,
        data.exang,
        data.oldpeak,
        data.slope,
        data.ca,
        data.thal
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