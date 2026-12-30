
# JobPulse AI Backend

JobPulse AI is an AI-powered job market intelligence platform.

## Tech Stack

- FastAPI
- Python
- Scikit-learn
- Pandas
- NumPy
- SciPy
- Statsmodels
- Pydantic

## Features

- AI-based job role prediction
- Skill gap analysis
- Personalized job recommendations
- Career skill demand analysis
- Skill demand forecasting

## API Endpoints

- GET /
- GET /api/skills
- GET /api/careers
- POST /api/predict-role
- POST /api/analyze-skill-gap
- POST /api/recommend-jobs
- GET /api/forecast-skills
- GET /api/skill-forecast/{skill}
- GET /api/dashboard-stats

## Run Locally

pip install -r requirements.txt

uvicorn app.main:app --reload

## API Documentation

http://127.0.0.1:8000/docs
