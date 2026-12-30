
from collections import Counter
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from app.services.model_loader import model_store
from app.services.role_service import predict_role
from app.services.skill_gap_service import analyze_career_skills
from app.schemas.career_schema import RolePredictionRequest, SkillGapRequest

app = FastAPI(
    title="JobPulse AI API",
    description="AI-powered career intelligence using historical job postings",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware, allow_origins=["*"],
    allow_methods=["*"], allow_headers=["*"]
)

@app.get("/")
def home():
    return {"message": "Welcome to JobPulse AI",
            "status": "running", "version": "1.0.0"}

@app.get("/api/skills")
def get_skills():
    skills = model_store.skill_binarizer.classes_.tolist()
    return {"total_skills": len(skills), "skills": skills}

@app.get("/api/careers")
def get_careers():
    return {"careers": list(model_store.skill_profiles.keys())}

@app.post("/api/predict-role")
def role_prediction(request: RolePredictionRequest):
    return predict_role(request.job_description)

@app.post("/api/analyze-skill-gap")
def skill_gap_analysis(request: SkillGapRequest):
    try:
        return analyze_career_skills(request.skills, request.target_career)
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))

@app.get("/api/dashboard-stats")
def dashboard_stats():
    return {
        "total_jobs": len(model_store.jobs),
        "total_skills": len(model_store.skill_binarizer.classes_),
        "total_careers": len(model_store.skill_profiles),
        "total_clusters": len(model_store.cluster_names)
    }

# Calculate once at backend startup, rather than reading Parquet per request.
_skill_counts = Counter()
for job_skills in model_store.jobs["extracted_skills"]:
    if isinstance(job_skills, (list, tuple)):
        skills = job_skills
    elif hasattr(job_skills, "tolist"):
        skills = job_skills.tolist()
    else:
        continue
    if isinstance(skills, (list, tuple)):
        _skill_counts.update(set(skills))

@app.get("/api/historical-skill-demand")
def historical_skill_demand(limit: int = Query(default=10, ge=1, le=51)):
    total_jobs = len(model_store.jobs)
    return {
        "total_jobs": total_jobs,
        "skills": [
            {"name": skill.title(), "count": count,
             "percentage": round(count / total_jobs * 100, 2)}
            for skill, count in _skill_counts.most_common(limit)
        ] if total_jobs else []
    }
