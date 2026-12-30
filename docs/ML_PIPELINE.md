# Machine Learning Pipeline

## 1. Dataset

JobPulse AI uses the Hugging Face IT Job Dataset containing job postings from 2023 to 2025.

- Original records: 27,665
- Cleaned records: 18,678
- Extracted technical skills: 51
- Records containing recognized skills: 16,494
- Career clusters: 9

The dataset has uneven coverage across years and should not be treated as a complete representation of the job market.

## 2. Data Preprocessing

The preprocessing pipeline includes:

- Cleaning job titles and descriptions
- Handling missing values
- Removing duplicate records
- Normalizing text
- Preparing processed Parquet datasets

## 3. Technical Skill Extraction

A rule-based NLP approach identifies technical skills from job descriptions.

Examples include:

- Python
- SQL
- React
- JavaScript
- AWS
- Docker
- Machine Learning
- Power BI

Skill extraction is based on predefined matching rules rather than a trained NLP model.

## 4. Job Role Classification

Two classification algorithms were evaluated:

- Multinomial Naive Bayes
- Logistic Regression

TF-IDF vectorization converts job descriptions into numerical features.

Logistic Regression was selected as the final classifier.

### Evaluation Metrics

| Metric | Score |
|---|---:|
| Accuracy | 74.09% |
| Macro F1-score | 73.25% |
| Weighted F1-score | 73.06% |

These results measure agreement with automatically generated role labels, not independently verified job categories.

## 5. Skill Clustering

Job postings are grouped according to their technical skill profiles.

The clustering pipeline uses binary skill representations and TF-IDF transformations.

Nine interpretable career clusters were created, including:

- Full Stack Web Development
- Business Intelligence and Analytics
- Data Analytics and Excel
- Machine Learning and NLP
- Deep Learning and AI Engineering
- Cloud and Data Engineering
- DevOps and Cloud Infrastructure

## 6. Skill Gap Analysis

The skill gap engine compares user-provided skills against the skill demand profile of a selected career cluster.

It returns:

- Recognized skills
- Matched skills
- Missing skills
- Weighted readiness score
- Learning priorities

The readiness score represents skill coverage, not the probability of getting hired.

## 7. Historical Skill Demand

Skill demand is calculated from the frequency of recognized skills in historical job postings.

The dashboard displays the most frequently occurring skills in the analyzed dataset.

## 8. Tools and Libraries

- Python
- Google Colab
- pandas
- NumPy
- scikit-learn
- SciPy
- Matplotlib
- Plotly
- FastAPI

## 9. Limitations

- Uneven dataset coverage across years
- Automatically generated role labels
- Limited skill vocabulary
- Historical rather than live market data
- Potential confusion between related job roles