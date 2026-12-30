
from pydantic import BaseModel, Field

class RolePredictionRequest(BaseModel):
    job_description: str = Field(..., min_length=10)

class SkillGapRequest(BaseModel):
    skills: list[str]
    target_career: str
