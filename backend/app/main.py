from fastapi import FastAPI
from fastapi import HTTPException

from app.schemas import PatientData
from app.predictor import predict_heart_disease
from app.logger import logger


# Database imports
from app.database import engine, Base
from models.user import User

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Heartlytics API",
    version="1.0.0",
    description="Heart Disease Risk Prediction API"
)

@app.get("/")
def home():
    return {"message": "Heartlytics API Running"}

@app.post("/predict")
def predict(data: PatientData):
    try:
        result = predict_heart_disease(data)

        logger.info(
            f"Prediction Generated | Risk={result['risk_score']}"
        )

        return result

    except Exception as e:
        logger.error(str(e))

        raise HTTPException(
            status_code=500,
            detail="Prediction failed"
        )
    
from fastapi import Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.auth import hash_password
from app.auth_schemas import UserCreate
from models.user import User

@app.post("/register")
def register(
    user: UserCreate,
    db: Session = Depends(get_db)
):
    print("REGISTER ENDPOINT HIT")

    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    new_user = User(
        name=user.name,
        email=user.email,
        password=hash_password(user.password)
    )

    db.add(new_user)
    db.commit()

    return {
        "message": "User registered successfully"
    }