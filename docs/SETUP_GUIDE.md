# Setup Guide

This guide explains how to run JobPulse AI locally.

## Prerequisites

- Node.js and npm
- Python
- Git
- Trained ML model artifacts and required datasets

## 1. Clone the Repository

```bash
git clone https://github.com/Kusum2219/JobPulse-AI.git
cd JobPulse-AI
```

## 2. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env` file using `.env.example`:

```env
VITE_API_URL=http://localhost:8000
```

Start the frontend:

```bash
npm run dev
```

Vite will display the local application URL in the terminal.

## 3. Backend Setup

Open another terminal from the project root:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn app.main:app --reload
```

API documentation:

```text
http://localhost:8000/docs
```

## 4. Model and Dataset Configuration

The backend requires trained model artifacts and processed datasets.

These files may not be included in the repository.

The original development environment used Google Colab and Google Drive.

Before running locally, update the model and dataset paths in the backend configuration to match your local file locations.

## 5. Public Backend Access

For temporary remote access, the backend can be exposed using ngrok.

The generated public URL must be configured in the frontend environment variables.

## 6. Troubleshooting

### Module not found

Reinstall the backend dependencies:

```bash
pip install -r requirements.txt
```

### Frontend cannot connect to backend

Check:

- Backend server is running.
- API URL is correct.
- CORS configuration allows the frontend origin.

### Model loading error

Verify that the trained model artifacts and datasets exist at the configured paths.

## 7. Deployment Note

The original backend was executed using Google Colab with temporary ngrok access.

A permanent deployment requires a hosting environment with the necessary model files, datasets, dependencies and persistent configuration.