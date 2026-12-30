# API Documentation

## Overview

JobPulse AI uses a FastAPI backend to provide machine learning predictions, skill gap analysis, and historical skill demand.

## Base URL

Local development:

```text
http://localhost:8000
```

## Interactive Documentation

FastAPI automatically generates interactive API documentation.

- Swagger UI: `/docs`
- OpenAPI schema: `/openapi.json`

## 1. Health Check

**Method:** GET

**Endpoint:** `/`

Checks whether the backend is running.

### Example Response

```json
{
  "status": "running",
  "message": "JobPulse AI Backend is running"
}
```

## 2. Role Prediction

**Method:** POST

**Endpoint:** `/api/predict-role`

Predicts a suitable IT job role based on a job description.

### Request

```json
{
  "job_description": "Analyze business data using Python, SQL, Excel and Power BI to create dashboards."
}
```

### Example Response

```json
{
  "predicted_role": "Data Analyst",
  "confidence": 92.12,
  "top_predictions": [
    {
      "role": "Data Analyst",
      "confidence": 92.12
    },
    {
      "role": "Other IT Roles",
      "confidence": 3.63
    },
    {
      "role": "Data Engineer",
      "confidence": 1.60
    }
  ]
}
```

Confidence represents model output, not the probability of receiving a job offer.

## 3. Skill Gap Analysis

**Method:** POST

**Endpoint:** `/api/analyze-skill-gap`

Analyzes a user's skills against a selected career cluster.

### Request

```json
{
  "skills": ["Python", "SQL", "Excel"],
  "target_career": "Data Analytics & Excel"
}
```

### Response Fields

- `target_career`: Selected career cluster
- `recognized_skills`: Valid skills recognized by the system
- `unknown_skills`: Skills not recognized by the system
- `matched_skills`: Skills matching the target career
- `missing_skills`: Skills recommended for the target career
- `readiness_score`: Weighted skill readiness
- `skill_match_percentage`: Percentage of target skills matched
- `learning_roadmap`: Prioritized learning recommendations

## 4. Available Skills

**Method:** GET

**Endpoint:** `/api/skills`

Returns the technical skills supported by the system.

## 5. Available Careers

**Method:** GET

**Endpoint:** `/api/careers`

Returns the supported career clusters.

## 6. Historical Skill Demand

**Method:** GET

**Endpoint:** `/api/historical-skill-demand`

Returns the most frequently occurring skills in the analyzed job dataset.

### Query Parameter

- `limit`: Number of top skills to return. Default: 10.

### Response Fields

- `total_jobs`: Number of analyzed records
- `skills`: List of skills containing their names, counts, and percentages

## 7. Dashboard Statistics

**Method:** GET

**Endpoint:** `/api/dashboard-stats`

Returns summary statistics for the frontend dashboard.

## Error Handling

| Status Code | Description |
|---|---|
| 200 | Successful request |
| 400 | Invalid input |
| 422 | Request validation error |
| 500 | Internal server error |

## Notes

- Example predictions are illustrative and may vary.
- Historical demand is not live job market data.
- Backend availability depends on the running server.