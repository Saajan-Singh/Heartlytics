from sqlalchemy import Column, Integer, String, Float, ForeignKey
from app.database import Base

class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True)

    risk = Column(String)

    risk_score = Column(Float)

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )