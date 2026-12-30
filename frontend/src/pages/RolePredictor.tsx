import { useState } from "react";
import {
  BrainCircuit,
  Sparkles,
  Target,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import api from "../services/api";

interface Prediction {
  role: string;
  confidence: number;
}

interface PredictionResult {
  predicted_role: string;
  confidence: number;
  top_predictions: Prediction[];
}

export default function RolePredictor() {
  const [description, setDescription] = useState("");
  const [result, setResult] =
    useState<PredictionResult | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePredict = async () => {
    if (description.trim().length < 10) {
      setError(
        "Please enter at least 10 characters."
      );
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await api.post<PredictionResult>(
        "/api/predict-role",
        {
          job_description: description,
        }
      );

      setResult(response.data);
    } catch (err) {
      console.error(err);

      setError(
        "Unable to connect to the ML backend. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}

      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          AI Role Predictor
        </h1>

        <p className="mt-2 text-slate-500">
          Discover which job role best matches your
          job description using machine learning.
        </p>
      </div>

      {/* Input section */}

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
            <BrainCircuit size={24} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Analyze Job Description
            </h2>

            <p className="text-sm text-slate-500">
              Powered by TF-IDF and Logistic Regression
            </p>
          </div>
        </div>

        <textarea
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
          placeholder="Example: Looking for a Data Analyst with Python, SQL, Excel, Power BI and dashboard development experience..."
          className="min-h-[180px] w-full resize-none rounded-xl border border-slate-200 p-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />

        <div className="mt-2 flex justify-between text-xs text-slate-400">
          <span>Enter a detailed job description</span>
          <span>{description.length} characters</span>
        </div>

        <button
          onClick={handlePredict}
          disabled={loading}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {loading ? (
            <>
              <LoaderCircle
                size={18}
                className="animate-spin"
              />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Predict Role
            </>
          )}
        </button>

        {/* Error message */}

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-600">
            <AlertCircle size={18} />
            {error}
          </div>
        )}
      </div>

      {/* Prediction result */}

      {result && (
        <div className="grid gap-6 lg:grid-cols-2">

          {/* Main prediction */}

          <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-6">

            <div className="flex items-center gap-2 text-indigo-600">
              <Target size={22} />

              <h2 className="font-semibold">
                Predicted Role
              </h2>
            </div>

            <h3 className="mt-5 text-3xl font-bold text-slate-900">
              {result.predicted_role}
            </h3>

            <div className="mt-6 flex items-center justify-between">
              <span className="text-sm text-slate-500">
                Model Confidence
              </span>

              <span className="text-xl font-bold text-indigo-600">
                {result.confidence.toFixed(2)}%
              </span>
            </div>

            <div className="mt-3 h-3 overflow-hidden rounded-full bg-indigo-100">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all duration-700"
                style={{
                  width: `${result.confidence}%`,
                }}
              />
            </div>

            <p className="mt-5 text-xs text-slate-500">
              Confidence represents the model's predicted
              probability for this role, not a hiring
              probability.
            </p>
          </div>

          {/* Top predictions */}

          <div className="rounded-2xl border border-slate-200 bg-white p-6">

            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              Top 3 Role Predictions
            </h2>

            <div className="space-y-6">

              {result.top_predictions.map(
                (prediction, index) => (
                  <div key={prediction.role}>

                    <div className="mb-2 flex items-center justify-between">

                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-sm font-semibold">
                          {index + 1}
                        </span>

                        <span className="text-sm font-medium text-slate-700">
                          {prediction.role}
                        </span>
                      </div>

                      <span className="text-sm font-semibold text-indigo-600">
                        {prediction.confidence.toFixed(2)}%
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">

                      <div
                        className="h-full rounded-full bg-indigo-500 transition-all duration-700"
                        style={{
                          width: `${prediction.confidence}%`,
                        }}
                      />

                    </div>
                  </div>
                )
              )}

            </div>
          </div>
        </div>
      )}
    </div>
  );
}