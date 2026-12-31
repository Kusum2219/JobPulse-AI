# JobPulse AI

JobPulse AI is a full-stack career intelligence platform that analyzes job descriptions and skill requirements using machine learning.

## Features

- **Role Predictor:** Predicts an IT job role from a job description using TF-IDF and Logistic Regression.
- **Skill Gap Analyzer:** Compares a user's skills against a selected career cluster and identifies missing skills.
- **Historical Skill Demand:** Displays the most frequent skills in the analyzed job dataset.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS, Recharts |
| Backend | FastAPI, Python |
| Machine Learning | scikit-learn, pandas, NumPy, SciPy |
| Data | Parquet, Google Colab |

## Machine Learning Pipeline

1. Clean and preprocess historical IT job postings.
2. Extract technical skills using rule-based matching.
3. Classify job roles using TF-IDF and Logistic Regression.
4. Group skill profiles using clustering.
5. Calculate skill gaps and historical demand.

The role classifier achieved 74.09% accuracy on a held-out test set using automatically generated role labels. This is not an independently verified industry benchmark.

## Project Structure

```text
JobPulse-AI/
├── frontend/
├── backend/
└── docs/
```

## Local Setup

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Create `frontend/.env` using `.env.example` and set `VITE_API_URL` to your running backend URL.

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The backend requires trained model artifacts and processed data at the paths specified in its configuration. These assets are not included in this source repository. The current backend was developed in Google Colab; portable local asset setup is pending.

## ML Models and Datasets

The trained models and required processed datasets are hosted on Hugging Face:

[JobPulse AI — ML Artifacts](https://huggingface.co/Kusum2219/JobPulse-AI-Artifacts)

Download the required artifacts:

```bash
pip install huggingface_hub
python download_artifacts.py
```

## API Documentation

When the backend is running, open `http://localhost:8000/docs` for interactive Swagger documentation.

Core endpoints:

- `POST /api/predict-role`
- `POST /api/analyze-skill-gap`
- `GET /api/historical-skill-demand`
- `GET /api/dashboard-stats`

## Limitations

Historical job postings do not represent live vacancies or the entire job market. Skill readiness is an indicative score, not a hiring probability. The dataset has uneven temporal coverage.

## Future Improvements

- Portable model artifact setup
- Automated testing and CI
- Production deployment
- Improved role classification with independently verified labels
