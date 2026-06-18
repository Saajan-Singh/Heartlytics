# Heartlytics — Heart Disease Risk Prediction

A production-ready Heart Disease Risk Prediction web application with AI-powered cardiovascular analysis.

## Tech Stack

- **Backend**: FastAPI + SQLAlchemy + PostgreSQL
- **Frontend**: React + Vite + Tailwind CSS
- **ML Model**: Scikit-learn (Random Forest) with 10 clinical features
- **Authentication**: JWT (python-jose) + bcrypt password hashing

## Project Structure

```
Heartlytics/
├── backend/
│   ├── app/           # FastAPI application
│   │   ├── main.py    # Routes: /, /register, /login, /predict, /history, /dashboard
│   │   ├── database.py, security.py, auth.py, schemas.py, predictor.py
│   │   └── model_loader.py, logger.py
│   ├── models/        # SQLAlchemy ORM + ML pickle files
│   │   ├── user.py, prediction.py
│   │   └── model.pkl, scaler.pkl, features.pkl
│   ├── logs/
│   ├── .env           # Environment variables (not committed)
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── pages/     # Landing, Auth, Dashboard, Predict, History
│   │   ├── components/# Navbar, Sidebar, AppLayout, Footer, ProtectedRoute
│   │   ├── context/   # AuthContext (JWT management)
│   │   └── services/  # Axios API layer
│   ├── tailwind.config.js
│   └── vite.config.js
├── dataset/           # Training data
├── notebook/          # ML training notebook
└── requirements.txt   # Python dependencies
```

## Prerequisites

- Python 3.10+
- Node.js 18+
- PostgreSQL 14+

## Local Setup

### 1. Database

```bash
# Create the PostgreSQL database
psql -U postgres -c "CREATE DATABASE heartlytics;"
```

### 2. Backend

```bash
# Install Python dependencies
pip install -r requirements.txt

# Configure environment
cd backend
cp .env.example .env
# Edit .env with your DATABASE_URL and SECRET_KEY

# Start the server
cd backend
uvicorn app.main:app --reload --port 8000
```

The backend runs at `http://localhost:8000`. API docs at `http://localhost:8000/docs`.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

### 4. Verify

1. Open `http://localhost:5173`
2. Click "Get Started" → Register a new account
3. Sign in with your credentials
4. Navigate to "New Prediction" → Fill in the 3-step form
5. View results → Check History and Dashboard

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | No | Health check |
| POST | `/register` | No | Register new user |
| POST | `/login` | No | Authenticate, returns JWT |
| POST | `/predict` | JWT | Run heart disease prediction |
| GET | `/history` | JWT | Get user's prediction history |
| GET | `/dashboard` | JWT | Get aggregated statistics |

## ML Model Features (10 inputs)

| Feature | Description | Range |
|---------|-------------|-------|
| age | Patient age | 18-120 |
| sex | Biological sex (0=F, 1=M) | 0-1 |
| cp | Chest pain type | 0-3 |
| trestbps | Resting blood pressure (mm Hg) | 80-250 |
| chol | Serum cholesterol (mg/dl) | 100-700 |
| thalch | Max heart rate achieved | 50-250 |
| exang | Exercise induced angina (0=No, 1=Yes) | 0-1 |
| oldpeak | ST depression | ≥0 |
| ca | Number of major vessels colored | 0-4 |
| thal | Thalassemia type | 0-3 |

## Deployment

### Render (Backend)

See `render.yaml` for configuration. Set environment variables in the Render dashboard.

### Vercel (Frontend)

See `frontend/vercel.json`. Set `VITE_API_URL` to your Render backend URL.

## Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://user:pass@host:5432/heartlytics
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
FRONTEND_URL=https://your-frontend-url.vercel.app
```

### Frontend (.env)
```
VITE_API_URL=https://your-backend-url.onrender.com
```
