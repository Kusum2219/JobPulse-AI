# System Architecture

## Overview

JobPulse AI is a full-stack career intelligence platform that combines machine learning with an interactive web interface to help users understand job roles, skill requirements, and historical skill demand.

## Architecture

```text
User
  |
  v
React + TypeScript Frontend
  |
  | HTTP / REST API
  v
FastAPI Backend
  |
  |-- Role Prediction Service
  |-- Skill Gap Analysis Service
  |-- Historical Skill Demand
  |
  v
Processed Data and Trained ML Models
```

## Frontend

- React and TypeScript
- Vite
- Tailwind CSS
- Recharts
- Axios

The frontend provides a dashboard, role predictor, and skill gap analyzer.

## Backend

- Python and FastAPI
- Pydantic for request validation
- REST API endpoints
- Interactive Swagger documentation

## Machine Learning

- TF-IDF and Logistic Regression for role prediction
- Rule-based technical skill extraction
- Clustering for career skill profiles
- Weighted skill matching for skill gap analysis

## Data Flow

1. The user submits a job description or skill list.
2. The frontend sends an API request to FastAPI.
3. The backend accesses the relevant trained artifacts.
4. The selected service processes the request.
5. The backend returns structured JSON.
6. The frontend displays the result.

## Current Deployment

The application was developed using a local Vite frontend and a FastAPI backend running in Google Colab, exposed temporarily through ngrok.

A permanent production deployment is pending.