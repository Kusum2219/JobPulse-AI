
import joblib
from pathlib import Path

MODEL_PATH = Path(__file__).resolve().parent

career_skill_profiles = joblib.load(
    MODEL_PATH / "career_skill_profiles.pkl"
)

skill_aliases = joblib.load(
    MODEL_PATH / "skill_aliases.pkl"
)

def normalize_user_skills(skills):

    normalized = set()

    for skill in skills:

        skill = str(skill).strip().lower()

        skill = skill_aliases.get(
            skill,
            skill
        )

        if skill:
            normalized.add(skill)

    return sorted(normalized)


def analyze_skill_gap(
    user_skills,
    target_career,
    top_n=10
):

    if target_career not in career_skill_profiles:
        raise ValueError("Invalid career domain")

    if not 1 <= top_n <= 51:
        raise ValueError("Invalid top_n")

    user_skills = normalize_user_skills(
        user_skills
    )

    known_skills = set(
        next(iter(
            career_skill_profiles.values()
        )).index
    )

    recognized = [
        skill for skill in user_skills
        if skill in known_skills
    ]

    unknown = [
        skill for skill in user_skills
        if skill not in known_skills
    ]

    required = (
        career_skill_profiles[target_career]
        .head(top_n)
    )

    matched = [
        skill for skill in required.index
        if skill in recognized
    ]

    missing = [
        skill for skill in required.index
        if skill not in recognized
    ]

    total_weight = required.sum()

    matched_weight = required[matched].sum()

    readiness = (
        matched_weight / total_weight * 100
        if total_weight > 0 else 0
    )

    roadmap = [
        {
            "priority": index + 1,
            "skill": skill,
            "market_demand": float(required[skill])
        }
        for index, skill in enumerate(missing)
    ]

    return {
        "target_career": target_career,
        "recognized_skills": recognized,
        "unknown_skills": unknown,
        "matched_skills": matched,
        "missing_skills": missing,
        "readiness_score": round(float(readiness), 2),
        "skill_match_percentage": round(
            len(matched) / len(required) * 100,
            2
        ),
        "learning_roadmap": roadmap
    }
