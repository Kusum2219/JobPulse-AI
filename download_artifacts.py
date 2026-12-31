from pathlib import Path
from huggingface_hub import hf_hub_download

BASE_DIR = Path(__file__).resolve().parent

REPO_ID = "Kusum2219/JobPulse-AI-Artifacts"

REQUIRED_FILES = [
    "data/processed/jobs_clustered.parquet",
    "forecasting/historical_skill_demand.csv",
    "ml_models/career_skill_profiles.pkl",
    "ml_models/cluster_names.pkl",
    "ml_models/job_role_model.pkl",
    "ml_models/skill_aliases.pkl",
    "ml_models/skill_binarizer.pkl",
    "ml_models/skill_gap_engine.py",
    "ml_models/tfidf_vectorizer.pkl",
]

for file_path in REQUIRED_FILES:
    local_file = BASE_DIR / file_path

    if local_file.exists():
        print(f"Already available: {file_path}")
        continue

    print(f"Downloading: {file_path}")

    hf_hub_download(
        repo_id=REPO_ID,
        repo_type="model",
        filename=file_path,
        local_dir=BASE_DIR,
    )

print("\nAll required JobPulse AI artifacts are available.")