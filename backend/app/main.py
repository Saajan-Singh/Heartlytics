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


from fastapi import Depends
from app.security import get_current_user
from models.user import User

@app.post("/predict")
def predict(
    data: PatientData,
    current_user: User = Depends(get_current_user)
):
    try:
        result = predict_heart_disease(data)

        logger.info(
            f"Prediction Generated | User={current_user.email} | Risk={result['risk_score']}"
        )

        return result

    except Exception as e:
        logger.error(str(e))

        raise HTTPException(
            status_code=500,
            detail="Prediction failed"
        )
    
    prediction = Prediction(
        risk=result["risk"],
        risk_score=result["risk_score"],
        user_id=current_user.id
    )

    db.add(prediction)
    db.commit()
    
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


from app.auth import verify_password
from app.auth_schemas import UserLogin
from app.security import create_access_token

@app.post("/login")
def login(
    user: UserLogin,
    db: Session = Depends(get_db)
):

    db_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if not db_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    if not verify_password(
        user.password,
        db_user.password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    token = create_access_token(
        {"sub": db_user.email}
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }

from models.prediction import Prediction

@app.get("/history")
def get_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    predictions = db.query(
        Prediction
    ).filter(
        Prediction.user_id == current_user.id
    ).all()

    return predictions