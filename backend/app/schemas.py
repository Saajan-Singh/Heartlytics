from pydantic import BaseModel, Field

class PatientData(BaseModel):
    """
    Patient data schema matching the 10 features used by the ML model.
    Feature order matches features.pkl:
    ['age', 'sex', 'cp', 'trestbps', 'chol', 'thalch', 'exang', 'oldpeak', 'ca', 'thal']
    """

    age: int = Field(..., ge=18, le=120)

    sex: int = Field(..., ge=0, le=1)

    cp: int = Field(..., ge=0, le=3)

    trestbps: int = Field(..., ge=80, le=250)

    chol: int = Field(..., ge=100, le=700)

    thalch: int = Field(..., ge=50, le=250)

    exang: int = Field(..., ge=0, le=1)

    oldpeak: float = Field(..., ge=0)

    ca: int = Field(..., ge=0, le=4)

    thal: int = Field(..., ge=0, le=3)