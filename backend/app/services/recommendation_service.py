
import numpy as np
import pandas as pd

from sklearn.metrics.pairwise import cosine_similarity

from app.services.model_loader import model_store


def recommend_jobs(
    user_skills,
    target_career,
    top_n=10
):

    store = model_store

    if target_career not in store.career_mapping:
        raise ValueError("Invalid career domain")

    normalized_skills = set()

    for skill in user_skills:
        skill = str(skill).strip().lower()
        skill = store.skill_aliases.get(skill, skill)

        if skill in store.skill_binarizer.classes_:
            normalized_skills.add(skill)

    user_binary = store.skill_binarizer.transform(
        [sorted(normalized_skills)]
    )

    user_skill_df = pd.DataFrame(
        user_binary,
        columns=store.skill_tfidf.feature_names_in_
    )

    user_tfidf = store.skill_tfidf.transform(
        user_skill_df
    )

    similarity = cosine_similarity(
        user_tfidf,
        store.job_tfidf_matrix
    ).flatten()

    matched_counts = np.asarray(
        store.job_skill_matrix @ user_binary.T
    ).flatten()

    required_counts = np.asarray(
        store.job_skill_matrix.sum(axis=1)
    ).flatten()

    coverage = np.divide(
        matched_counts,
        required_counts,
        out=np.zeros_like(
            matched_counts,
            dtype=float
        ),
        where=required_counts != 0
    )

    relevant_roles = store.career_mapping[
        target_career
    ]

    same_cluster = (
        store.jobs["cluster_name"] == target_career
    ).to_numpy()

    same_role = store.jobs["role_category"].isin(
        relevant_roles
    ).to_numpy()

    role_scores = np.where(
        same_cluster,
        1.0,
        np.where(same_role, 0.75, 0.0)
    )

    recommendation_score = (
        0.4 * similarity
        + 0.4 * coverage
        + 0.2 * role_scores
    )

    results = store.jobs.copy()

    results["similarity_score"] = similarity
    results["coverage_score"] = coverage
    results["role_relevance"] = role_scores
    results["recommendation_score"] = recommendation_score

    results = results[
        results["role_relevance"] > 0
    ].copy()

    def get_matched_skills(job_skills):
        return sorted(
            set(job_skills) & normalized_skills
        )

    def get_missing_skills(job_skills):
        return sorted(
            set(job_skills) - normalized_skills
        )

    results["matched_skills"] = results[
        "extracted_skills"
    ].apply(get_matched_skills)

    results["missing_skills"] = results[
        "extracted_skills"
    ].apply(get_missing_skills)

    results = results.sort_values(
        [
            "recommendation_score",
            "coverage_score",
            "similarity_score"
        ],
        ascending=False
    )

    columns = [
        "job_title",
        "company_name",
        "role_category",
        "cluster_name",
        "matched_skills",
        "missing_skills",
        "similarity_score",
        "coverage_score",
        "role_relevance",
        "recommendation_score"
    ]

    results = results[columns].head(top_n).copy()

    results["company_name"] = results[
        "company_name"
    ].fillna("Not specified")

    for column in [
        "similarity_score",
        "coverage_score",
        "role_relevance",
        "recommendation_score"
    ]:
        results[column] = (
            results[column] * 100
        ).round(2)

    return results.to_dict(orient="records")
