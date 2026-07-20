import os
import secrets
from pathlib import Path
from datetime import datetime, timedelta, timezone
from dotenv import load_dotenv

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.schemas import PatientData
from app.predictor import predict_heart_disease
from app.logger import logger
from app.database import engine, Base, get_db
from app.auth import hash_password, verify_password
from app.auth_schemas import UserCreate, UserLogin, ForgotPasswordRequest, ResetPasswordRequest
from app.security import create_access_token, get_current_user
from models.user import User
from models.prediction import Prediction
from models.password_reset import PasswordResetToken
from app.email_service import send_reset_email

# Load .env
env_path = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(env_path)

# Create tables (both User and Prediction are now imported before this call)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Heartlytics API",
    version="1.0.0",
    description="Heart Disease Risk Prediction API"
)

# CORS middleware — allow frontend origin
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        os.getenv("FRONTEND_URL", "http://localhost:5173"),
        "http://localhost:5173",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:3000",
        "http://[::1]:5173",
        "http://[::1]:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "Heartlytics API Running"}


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


@app.post("/forgot-password")
def forgot_password(
    req: ForgotPasswordRequest,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.email == req.email).first()
    
    # Secure: prevent email enumeration by always returning generic success
    generic_response = {
        "message": "If an account with that email exists, a password reset link has been sent."
    }
    
    if not user:
        return generic_response
        
    # Generate token
    token = secrets.token_urlsafe(32)
    # Expires in 30 minutes
    expires_at = datetime.now(timezone.utc) + timedelta(minutes=30)
    
    # Store token in database
    db_token = PasswordResetToken(
        user_id=user.id,
        reset_token=token,
        expires_at=expires_at
    )
    db.add(db_token)
    db.commit()
    
    # Build reset link using FRONTEND_URL environment variable
    frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173").rstrip("/")
    reset_link = f"{frontend_url}/reset-password?token={token}"
    
    # Send email
    send_reset_email(user.email, user.name, reset_link)
    
    return generic_response


@app.post("/reset-password")
def reset_password(
    req: ResetPasswordRequest,
    db: Session = Depends(get_db)
):
    # Find token
    db_token = db.query(PasswordResetToken).filter(
        PasswordResetToken.reset_token == req.token,
        PasswordResetToken.used == False
    ).first()
    
    if not db_token:
        raise HTTPException(
            status_code=400,
            detail="Invalid or already used password reset token"
        )
        
    # Check expiration
    now = datetime.now(timezone.utc)
    expires_at = db_token.expires_at
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
        
    if now > expires_at:
        raise HTTPException(
            status_code=400,
            detail="Password reset token has expired"
        )
        
    # Find user
    user = db.query(User).filter(User.id == db_token.user_id).first()
    if not user:
        raise HTTPException(
            status_code=400,
            detail="User not found"
        )
        
    # Update password
    user.password = hash_password(req.new_password)
    
    # Mark token as used
    db_token.used = True
    
    db.commit()
    
    return {
        "message": "Password has been reset successfully."
    }



@app.post("/predict")
def predict(
    data: PatientData,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    try:
        result = predict_heart_disease(data)

        logger.info(
            f"Prediction Generated | User={current_user.email} | Risk={result['risk_score']}"
        )

        # Save prediction to database (was dead code — now properly inside the try block)
        prediction = Prediction(
            risk=str(result["prediction"]),
            risk_score=result["risk_score"],
            risk_level=result["Risk Level"],
            user_id=current_user.id
        )

        db.add(prediction)
        db.commit()

        return result

    except Exception as e:
        logger.error(str(e))

        raise HTTPException(
            status_code=500,
            detail="Prediction failed"
        )


@app.get("/history")
def get_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    predictions = db.query(
        Prediction
    ).filter(
        Prediction.user_id == current_user.id
    ).order_by(
        Prediction.created_at.desc()
    ).all()

    return [
        {
            "id": p.id,
            "risk": p.risk,
            "risk_score": p.risk_score,
            "risk_level": p.risk_level,
            "created_at": p.created_at.isoformat() if p.created_at else None
        }
        for p in predictions
    ]


@app.get("/dashboard")
def get_dashboard(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Dashboard endpoint returning aggregate prediction statistics for the current user."""

    total = db.query(func.count(Prediction.id)).filter(
        Prediction.user_id == current_user.id
    ).scalar() or 0

    high = db.query(func.count(Prediction.id)).filter(
        Prediction.user_id == current_user.id,
        Prediction.risk_level == "High"
    ).scalar() or 0

    medium = db.query(func.count(Prediction.id)).filter(
        Prediction.user_id == current_user.id,
        Prediction.risk_level == "Medium"
    ).scalar() or 0

    low = db.query(func.count(Prediction.id)).filter(
        Prediction.user_id == current_user.id,
        Prediction.risk_level == "Low"
    ).scalar() or 0

    avg_score = db.query(func.avg(Prediction.risk_score)).filter(
        Prediction.user_id == current_user.id
    ).scalar()

    latest = db.query(Prediction).filter(
        Prediction.user_id == current_user.id
    ).order_by(
        Prediction.created_at.desc()
    ).first()

    return {
        "total_predictions": total,
        "high_risk": high,
        "medium_risk": medium,
        "low_risk": low,
        "average_risk_score": round(float(avg_score), 4) if avg_score else 0,
        "latest_prediction": {
            "id": latest.id,
            "risk": latest.risk,
            "risk_score": latest.risk_score,
            "risk_level": latest.risk_level,
            "created_at": latest.created_at.isoformat() if latest.created_at else None
        } if latest else None,
        "user_name": current_user.name
    }