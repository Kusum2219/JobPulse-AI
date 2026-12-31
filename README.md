
# JobPulse AI

AI-powered career intelligence platform that helps users predict technical job roles, identify skill gaps, and explore historical job-market demand.

## Features

- **AI Role Predictor:** Predicts the most relevant technical role from a job description using machine learning.
- **Skill Gap Analyzer:** Compares existing skills with career requirements and identifies learning priorities.
- **Historical Skill Demand:** Displays frequently occurring technical skills in historical job postings.
- **Career Exploration:** Explores technical career pathways represented in the dataset.

## Tech Stack

**Frontend**
- React
- TypeScript
- Vite
- Tailwind CSS
- Axios
- Lucide React

**Backend**
- Python
- FastAPI
- Scikit-learn
- Pandas
- NumPy
- SciPy

**Machine Learning**
- TF-IDF Vectorization
- Logistic Regression
- Skill Clustering
- Skill Gap Analysis

## Project Structure

```text
JobPulse-AI/
├── backend/             # FastAPI backend
├── frontend/            # React frontend
├── data/                # Processed datasets
├── ml_models/           # Machine learning artifacts
├── forecasting/         # Historical skill demand data
├── docs/                # Project documentation
├── download_artifacts.py
└── README.md
```

## Local Installation

### Prerequisites

- Python 3.10–3.13 (Python 3.13 recommended)
- Node.js 20.19+ or 22.12+
- npm
- Git (optional when downloading the ZIP)

### 1. Download the repository

Clone the repository:

```powershell
git clone https://github.com/Kusum2219/JobPulse-AI.git
cd JobPulse-AI
```

Alternatively, download the ZIP from GitHub, extract it, and open the extracted folder in VS Code.

### 2. Set up the backend

Open a terminal in the project root:

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r backend/requirements.txt
```

### 3. Download machine learning artifacts

From the project root, with the virtual environment activated:

```powershell
python download_artifacts.py
```

Required missing artifacts will be downloaded from the project's public Hugging Face model repository. Existing files will be skipped.

Artifacts repository: [JobPulse AI Artifacts](https://huggingface.co/Kusum2219/JobPulse-AI-Artifacts)

The current GitHub repository already includes the required ML artifacts.

The download script restores missing files from Hugging Face. An active internet connection is required when downloading missing artifacts.

### 4. Start the backend

```powershell
cd backend
python -m uvicorn app.main:app --reload
```

Backend URL: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

### 5. Start the frontend

Open a second terminal in the project root:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal, typically:

http://localhost:5173

Keep both terminals running while using the application.

## Dataset

The project uses historical IT job postings from the [IT Job Dataset 2023–2025](https://huggingface.co/datasets/djinni89/it-job-dataset-2023-2025).

| Metric | Value |
|---|---:|
| Raw job postings | 27,665 |
| Cleaned job postings | 18,678 |
| Postings with recognized skills | 16,494 |
| Tracked skills | 51 |
| Skill clusters | 9 |

## Machine Learning Performance

The role classification model uses TF-IDF features and Logistic Regression.

- Accuracy: 74.09%
- Macro F1-score: 0.7325
- Weighted F1-score: 0.7306

These metrics are based on the project's generated role labels and should not be interpreted as independently verified classification performance.

## Limitations

- Historical skill demand is not live job-market demand.
- The dataset does not represent every geographic market or employer.
- Predictions depend on the quality of the supplied job description.
- Skill-gap results are decision-support estimates, not guarantees of employment.

## Future Improvements

- Live job-market data integration
- Resume-based skill extraction
- Improved role classification
- Personalized learning recommendations
- Cloud deployment

## Author

**Kusum Thakur**

GitHub: [Kusum2219](https://github.com/Kusum2219)
