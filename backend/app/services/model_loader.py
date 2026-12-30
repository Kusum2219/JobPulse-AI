
import joblib
import pandas as pd
from app.config import (
    JOB_ROLE_MODEL_PATH, TFIDF_VECTORIZER_PATH,
    SKILL_BINARIZER_PATH, CLUSTER_NAMES_PATH,
    SKILL_PROFILES_PATH, JOBS_CLUSTERED_PATH
)

class ModelStore:
    def __init__(self):
        self.role_model = joblib.load(JOB_ROLE_MODEL_PATH)
        self.role_vectorizer = joblib.load(TFIDF_VECTORIZER_PATH)
        self.skill_binarizer = joblib.load(SKILL_BINARIZER_PATH)
        self.cluster_names = joblib.load(CLUSTER_NAMES_PATH)
        self.skill_profiles = joblib.load(SKILL_PROFILES_PATH)
        self.jobs = pd.read_parquet(JOBS_CLUSTERED_PATH)
        print("Active JobPulse models loaded:", len(self.jobs), "jobs")

model_store = ModelStore()
