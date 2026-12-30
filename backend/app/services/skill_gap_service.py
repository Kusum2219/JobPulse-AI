
import importlib.util

from app.config import MODEL_DIR


engine_path = MODEL_DIR / "skill_gap_engine.py"

spec = importlib.util.spec_from_file_location(
    "skill_gap_engine",
    engine_path
)

skill_gap_engine = importlib.util.module_from_spec(spec)
spec.loader.exec_module(skill_gap_engine)


def analyze_career_skills(
    skills,
    target_career,
    top_n=10
):

    return skill_gap_engine.analyze_skill_gap(
        user_skills=skills,
        target_career=target_career,
        top_n=top_n
    )
