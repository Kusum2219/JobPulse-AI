from huggingface_hub import snapshot_download
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent

snapshot_download(
    repo_id="Kusum2219/JobPulse-AI-Artifacts",
    repo_type="model",
    local_dir=BASE_DIR,
    allow_patterns=[
        "data/processed/*",
        "ml_models/*",
        "forecasting/*"
    ]
)

print("JobPulse AI artifacts downloaded successfully.")