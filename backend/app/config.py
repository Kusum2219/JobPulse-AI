
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[2]

DATA_DIR = BASE_DIR / "data" / "processed"
MODEL_DIR = BASE_DIR / "ml_models"
FORECAST_DIR = BASE_DIR / "forecasting"

JOBS_CLASSIFIED_PATH = DATA_DIR / "jobs_classified.parquet"
JOBS_CLUSTERED_PATH = DATA_DIR / "jobs_clustered.parquet"
JOBS_SKILLS_PATH = DATA_DIR / "jobs_with_skills.parquet"

JOB_ROLE_MODEL_PATH = MODEL_DIR / "job_role_model.pkl"
TFIDF_VECTORIZER_PATH = MODEL_DIR / "tfidf_vectorizer.pkl"

SKILL_BINARIZER_PATH = MODEL_DIR / "skill_binarizer.pkl"
SKILL_TFIDF_PATH = MODEL_DIR / "skill_tfidf_transformer.pkl"

JOB_SKILL_MATRIX_PATH = MODEL_DIR / "job_skill_matrix.npz"
JOB_TFIDF_MATRIX_PATH = MODEL_DIR / "job_tfidf_matrix.npz"

CLUSTER_NAMES_PATH = MODEL_DIR / "cluster_names.pkl"
CAREER_MAPPING_PATH = MODEL_DIR / "career_role_mapping.pkl"
SKILL_PROFILES_PATH = MODEL_DIR / "career_skill_profiles.pkl"
SKILL_ALIASES_PATH = MODEL_DIR / "skill_aliases.pkl"

HISTORICAL_DEMAND_PATH = FORECAST_DIR / "historical_skill_demand.csv"
SKILL_FORECAST_PATH = FORECAST_DIR / "hybrid_skill_forecast.csv"
