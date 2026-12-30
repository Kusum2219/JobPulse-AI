
import pandas as pd

from app.services.model_loader import model_store


def get_skill_forecast(skill: str):

    skill = skill.strip().lower()

    forecast = model_store.skill_forecast.copy()

    forecast = forecast.rename(
        columns={forecast.columns[0]: "month"}
    )

    if skill not in forecast.columns:
        raise ValueError(
            f"Forecast not available for '{skill}'"
        )

    predictions = [
        {
            "month": str(row["month"]),
            "demand_percentage": round(
                float(row[skill]), 2
            )
        }
        for _, row in forecast.iterrows()
    ]

    return {
        "skill": skill,
        "forecast_period": "January–March 2026",
        "predictions": predictions,
        "note": (
            "Historical forecast generated from 2025 data. "
            "Not a live market forecast."
        )
    }


def get_available_forecast_skills():

    forecast = model_store.skill_forecast

    return forecast.columns[1:].tolist()
