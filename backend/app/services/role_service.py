
from app.services.model_loader import model_store


def predict_role(job_description: str):

    transformed_text = model_store.role_vectorizer.transform(
        [job_description]
    )

    prediction = model_store.role_model.predict(
        transformed_text
    )[0]

    probabilities = model_store.role_model.predict_proba(
        transformed_text
    )[0]

    classes = model_store.role_model.classes_

    top_indices = probabilities.argsort()[::-1][:3]

    top_predictions = [
        {
            "role": str(classes[index]),
            "confidence": round(
                float(probabilities[index]) * 100, 2
            )
        }
        for index in top_indices
    ]

    return {
        "predicted_role": str(prediction),
        "confidence": top_predictions[0]["confidence"],
        "top_predictions": top_predictions
    }
