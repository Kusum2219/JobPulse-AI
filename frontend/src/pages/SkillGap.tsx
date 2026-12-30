import { useState } from "react";
import {
  Target,
  Plus,
  X,
  Sparkles,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import api from "../services/api";

const careerOptions = [
  "DevOps & Cloud Infrastructure",
  "General IT & Database Roles",
  "Full Stack Web Development",
  "Business Intelligence & Analytics",
  "Data Analytics & Excel",
  "Machine Learning & NLP",
  "Software & Systems Development",
  "Deep Learning & AI Engineering",
  "Cloud & Data Engineering",
];

interface RoadmapItem {
  priority: number;
  skill: string;
  market_demand: number;
}

interface SkillGapResult {
  target_career: string;
  recognized_skills: string[];
  unknown_skills: string[];
  matched_skills: string[];
  missing_skills: string[];
  readiness_score: number;
  skill_match_percentage: number;
  learning_roadmap: RoadmapItem[];
}

export default function SkillGap() {
  const [career, setCareer] = useState("");
  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [result, setResult] = useState<SkillGapResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const addSkill = () => {
    const skill = skillInput.trim();

    if (!skill) return;

    if (!skills.some(
      (item) => item.toLowerCase() === skill.toLowerCase()
    )) {
      setSkills([...skills, skill]);
    }

    setSkillInput("");
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((item) => item !== skill));
  };

  const analyzeSkillGap = async () => {
    if (!career || skills.length === 0) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await api.post<SkillGapResult>(
        "/api/analyze-skill-gap",
        {
          skills: skills,
          target_career: career,
        }
      );

      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError(
        "Unable to analyze skills. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      {/* Input section */}

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
            <Target size={26} />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Skill Gap Analyzer
            </h2>

            <p className="text-sm text-slate-500">
              Identify the skills you need for your target career.
            </p>
          </div>
        </div>

        <label className="mt-8 block text-sm font-semibold">
          Target career
        </label>

        <select
          value={career}
          onChange={(e) => setCareer(e.target.value)}
          className="mt-3 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm outline-none focus:border-indigo-500"
        >
          <option value="">Select your target career</option>

          {careerOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <label className="mt-6 block text-sm font-semibold">
          Your current skills
        </label>

        <div className="mt-3 flex gap-2">
          <input
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addSkill();
              }
            }}
            placeholder="Python, SQL, React..."
            className="min-w-0 flex-1 rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-indigo-500"
          />

          <button
            type="button"
            onClick={addSkill}
            aria-label="Add skill"
            className="rounded-xl bg-indigo-50 px-4 text-indigo-600 transition hover:bg-indigo-100"
          >
            <Plus size={22} />
          </button>
        </div>

        <div className="mt-4 flex min-h-12 flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-sm text-indigo-700"
            >
              {skill}

              <button
                type="button"
                onClick={() => removeSkill(skill)}
                aria-label={`Remove ${skill}`}
              >
                <X size={15} />
              </button>
            </span>
          ))}
        </div>

        <button
          disabled={!career || skills.length === 0 || loading}
          onClick={analyzeSkillGap}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 p-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <LoaderCircle size={20} className="animate-spin" />
              Analyzing skills...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Analyze Skill Gap
            </>
          )}
        </button>

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-600">
            <AlertCircle size={18} />
            {error}
          </div>
        )}
      </section>

      {/* Result section */}

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-bold">
          Career Readiness
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          View your matched skills, missing skills and learning roadmap.
        </p>

        {!result && !loading && (
          <div className="mt-8 flex min-h-72 items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center">
            <div>
              <Target
                size={48}
                className="mx-auto text-indigo-400"
              />

              <p className="mt-4 font-medium text-slate-700">
                No analysis yet
              </p>

              <p className="mt-2 text-sm text-slate-400">
                Select a career and add your existing skills.
              </p>
            </div>
          </div>
        )}

        {loading && (
          <div className="mt-8 flex min-h-72 items-center justify-center">
            <LoaderCircle
              size={42}
              className="animate-spin text-indigo-600"
            />
          </div>
        )}

        {result && (
          <div className="mt-6 space-y-6">
            {/* Readiness score */}

            <div className="rounded-2xl bg-indigo-50 p-5">
              <p className="text-sm font-medium text-indigo-700">
                Weighted Career Readiness
              </p>

              <h3 className="mt-2 text-4xl font-bold text-indigo-600">
                {result.readiness_score.toFixed(2)}%
              </h3>

              <div className="mt-4 h-3 overflow-hidden rounded-full bg-indigo-100">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all duration-700"
                  style={{
                    width: `${result.readiness_score}%`,
                  }}
                />
              </div>

              <p className="mt-3 text-sm text-indigo-700">
                Skill match: {result.skill_match_percentage.toFixed(2)}%
              </p>
            </div>

            {/* Matched skills */}

            <div>
              <h3 className="flex items-center gap-2 font-semibold">
                <CheckCircle2
                  size={19}
                  className="text-emerald-600"
                />
                Matched Skills
              </h3>

              <div className="mt-3 flex flex-wrap gap-2">
                {result.matched_skills.length > 0 ? (
                  result.matched_skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-slate-400">
                    No matching skills found.
                  </p>
                )}
              </div>
            </div>

            {/* Missing skills */}

            <div>
              <h3 className="flex items-center gap-2 font-semibold">
                <AlertCircle
                  size={19}
                  className="text-orange-500"
                />
                Missing Skills
              </h3>

              <div className="mt-3 flex flex-wrap gap-2">
                {result.missing_skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-orange-50 px-3 py-2 text-sm font-medium text-orange-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Unrecognized skills */}

            {result.unknown_skills.length > 0 && (
              <div className="rounded-xl bg-slate-50 p-4">
                <h3 className="text-sm font-semibold text-slate-700">
                  Unrecognized Skills
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {result.unknown_skills.join(", ")}
                </p>

                <p className="mt-2 text-xs text-slate-400">
                  These skills are not available in the current model vocabulary.
                </p>
              </div>
            )}

            {/* Learning roadmap */}

            <div>
              <h3 className="flex items-center gap-2 font-semibold">
                <BookOpen
                  size={20}
                  className="text-indigo-600"
                />
                Personalized Learning Roadmap
              </h3>

              <div className="mt-4 space-y-3">
                {result.learning_roadmap.length > 0 ? (
                  result.learning_roadmap.map((item) => (
                    <div
                      key={item.skill}
                      className="flex items-center gap-4 rounded-xl border border-slate-200 p-3"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 font-bold text-indigo-600">
                        {item.priority}
                      </div>

                      <div className="flex-1">
                        <p className="font-medium capitalize">
                          {item.skill}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          Cluster skill demand:{" "}
                          {item.market_demand.toFixed(2)}%
                        </p>

                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-indigo-500"
                            style={{
                              width: `${Math.min(
                                100,
                                Math.max(0, item.market_demand)
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">
                    No additional learning recommendations.
                  </p>
                )}
              </div>
            </div>

            <p className="text-xs leading-5 text-slate-400">
              Readiness is a weighted skill-demand score based on
              historical job postings. It is not a hiring probability.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}