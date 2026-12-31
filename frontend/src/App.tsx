 import { useEffect, useState } from "react";
import RolePredictor from "./pages/RolePredictor";
import SkillGap from "./pages/SkillGap";
import api from "./services/api";

import {
  Activity,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  ChevronRight,
  CircleHelp,
  LayoutDashboard,
  Menu,
  Target,
  X,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Role Predictor", icon: BrainCircuit },
  { name: "Skill Gap Analyzer", icon: Target },
];

interface DashboardStats {
  total_jobs: number;
  total_skills: number;
  total_careers: number;
  total_clusters: number;
}

interface SkillDemand {
  name: string;
  count: number;
  percentage: number;
}

interface DemandResponse {
  total_jobs: number;
  skills: SkillDemand[];
}

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [skillDemand, setSkillDemand] = useState<SkillDemand[]>([]);
  const [careers, setCareers] = useState<string[]>([]);

  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(false);
  const [demandError, setDemandError] = useState(false);

  const navigate = (page: string) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  const fetchDashboardData = async () => {
    setLoading(true);
    setDemandError(false);

    const [statsResult, demandResult, careersResult] =
      await Promise.allSettled([
        api.get<DashboardStats>("/api/dashboard-stats"),
        api.get<DemandResponse>(
          "/api/historical-skill-demand?limit=10"
        ),
        api.get<{ careers: string[] }>("/api/careers"),
      ]);

    if (statsResult.status === "fulfilled") {
      setStats(statsResult.value.data);
      setConnected(true);
    } else {
      setStats(null);
      setConnected(false);
    }

    if (demandResult.status === "fulfilled") {
  const response = demandResult.value.data;

  console.log("Historical demand response:", response);

  const demandData = Array.isArray(response)
    ? response
    : response?.skills ?? [];

  setSkillDemand(
    Array.isArray(demandData) ? demandData : []
  );

  setDemandError(!Array.isArray(demandData) || demandData.length === 0);
} else {
  console.error("Historical demand API failed:", demandResult.reason);
  setSkillDemand([]);
  setDemandError(true);
}

    if (careersResult.status === "fulfilled") {
      const careerData = careersResult.value.data.careers;

setCareers(Array.isArray(careerData) ? careerData : []);
    }

    setLoading(false);
  };

  useEffect(() => {
    void fetchDashboardData();
  }, []);

  const statsCards = [
    {
      title: "Analyzed Jobs",
      value: stats?.total_jobs,
      icon: BriefcaseBusiness,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      title: "Tracked Skills",
      value: stats?.total_skills,
      icon: Activity,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      title: "Career Pathways",
      value: stats?.total_careers,
      icon: Target,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  const maxDemand = Math.max(
    ...skillDemand.map((skill) => skill.percentage),
    1
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:flex">

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 transform border-r border-slate-200 bg-white p-6 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Activity size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold">
                JobPulse
                <span className="text-indigo-600"> AI</span>
              </h1>

              <p className="text-xs text-slate-400">
                Career Intelligence
              </p>
            </div>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={22} />
          </button>
        </div>

        <div className="mt-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => navigate(item.name)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon size={20} />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-indigo-50 p-4">
          <CircleHelp
            className="mb-3 text-indigo-600"
            size={22}
          />

          <p className="text-sm font-semibold text-indigo-900">
            Explore your career
          </p>

          <p className="mt-1 text-xs leading-5 text-indigo-600">
            Make informed career decisions using historical
            job market data.
          </p>
        </div>
      </aside>

      {/* Main */}
      <main className="min-w-0 flex-1">

        {/* Header */}
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg border border-slate-200 p-2 lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="font-semibold">{activePage}</h2>

              <p className="text-xs text-slate-400">
                JobPulse AI Workspace
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">

            {/* Real backend connection status */}
            <div className="hidden items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-xs sm:flex">
              <span
                className={`h-2 w-2 rounded-full ${
                  loading
                    ? "bg-amber-500"
                    : connected
                    ? "bg-emerald-500"
                    : "bg-red-500"
                }`}
              />

              <span className="font-medium text-slate-600">
                {loading
                  ? "Connecting..."
                  : connected
                  ? "Backend Connected"
                  : "Backend Offline"}
              </span>
            </div>

            <button
              onClick={() => void fetchDashboardData()}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100"
              title="Refresh backend data"
            >
              <RefreshCw
                size={19}
                className={loading ? "animate-spin" : ""}
              />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
              JP
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl p-5 lg:p-8">

          {activePage === "Overview" && (
            <>

              {/* Hero */}
              <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 p-7 text-white md:p-10">
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
                  <div className="max-w-2xl">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs">
                      AI-Powered Career Intelligence
                    </span>

                    <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">
                      Build your career with data, not guesswork.
                    </h2>

                    <p className="mt-4 max-w-xl text-sm leading-6 text-indigo-100">
                      Analyze your skills, discover suitable job roles,
                      identify learning gaps and explore skill demand
                      using historical job postings.
                    </p>

                    <button
                      onClick={() => navigate("Skill Gap Analyzer")}
                      className="mt-6 flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
                    >
                      Analyze My Skills
                      <ArrowUpRight size={18} />
                    </button>
                  </div>

                  <BrainCircuit
                    size={140}
                    className="hidden shrink-0 text-white/25 md:block"
                  />
                </div>
              </section>

              {/* Stats */}
              <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {statsCards.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.title}
                      className="rounded-2xl border border-slate-200 bg-white p-5"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                          {stat.title}
                        </p>

                        <div
                          className={`rounded-xl p-2 ${stat.bg} ${stat.color}`}
                        >
                          <Icon size={20} />
                        </div>
                      </div>

                      <h3 className="mt-4 text-3xl font-bold">
                        {loading ? (
                          <LoaderCircle
                            size={28}
                            className="animate-spin text-slate-400"
                          />
                        ) : stat.value !== undefined ? (
                          stat.value.toLocaleString("en-IN")
                        ) : (
                          "--"
                        )}
                      </h3>

                      <p className="mt-1 text-xs text-slate-400">
                        {stat.title === "Analyzed Jobs"
                          ? "Skill-bearing historical postings"
                          : "Historical dataset"}
                      </p>
                    </div>
                  );
                })}
              </section>

              {/* Historical Skill Demand */}
              <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-6">

                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                      <BarChart3 size={24} />
                    </div>

                    <div>
                      <h3 className="font-bold">
                        Historical Skill Demand
                      </h3>

                      <p className="mt-1 text-sm text-slate-400">
                        Most frequently mentioned skills in the dataset
                      </p>
                    </div>
                  </div>

                  <span className="hidden rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500 sm:block">
                    Top 10 Skills
                  </span>
                </div>

                {loading ? (
                  <div className="flex h-64 flex-col items-center justify-center gap-3 text-slate-400">
                    <LoaderCircle
                      size={30}
                      className="animate-spin text-indigo-600"
                    />
                    <p className="text-sm">
                      Loading historical skill demand...
                    </p>
                  </div>
                ) : demandError ? (
                  <div className="mt-6 rounded-xl bg-slate-50 p-5 text-sm text-slate-500">
                    Historical skill demand data is currently unavailable.
                    <button
                      onClick={() => void fetchDashboardData()}
                      className="ml-2 font-semibold text-indigo-600"
                    >
                      Retry
                    </button>
                  </div>
                ) : skillDemand.length === 0 ? (
                  <p className="mt-6 text-sm text-slate-400">
                    No historical skill demand data available.
                  </p>
                ) : (
                  <div className="mt-7 space-y-5">
                    {skillDemand.map((skill) => (
                      <div key={skill.name}>
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <div>
                            <span className="font-medium text-slate-700">
                              {skill.name}
                            </span>

                            <span className="ml-2 text-xs text-slate-400">
                              {skill.count.toLocaleString("en-IN")} jobs
                            </span>
                          </div>

                          <span className="font-semibold text-slate-700">
                            {skill.percentage.toFixed(1)}%
                          </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-500 transition-all duration-700"
                            style={{
                              width: `${
                                (skill.percentage / maxDemand) * 100
                              }%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <p className="mt-6 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-400">
                  Percentages represent the share of analyzed historical
                  job postings mentioning each skill. Multiple skills can
                  appear in one posting. This is not live market demand
                  or a future forecast.
                </p>
              </section>

              {/* Feature cards */}
              <section className="mt-7 grid gap-6 lg:grid-cols-2">

                {/* Role Predictor */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <BrainCircuit size={26} />
                    </div>

                    <ArrowUpRight
                      size={22}
                      className="text-slate-400"
                    />
                  </div>

                  <h3 className="mt-5 text-lg font-bold">
                    AI Role Predictor
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Paste a job description and use machine learning
                    to identify the most relevant technical role.
                  </p>

                  <button
                    onClick={() => navigate("Role Predictor")}
                    className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Predict Job Role
                  </button>
                </div>

                {/* Skill Gap Analyzer */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <Target size={26} />
                    </div>

                    <ArrowUpRight
                      size={22}
                      className="text-slate-400"
                    />
                  </div>

                  <h3 className="mt-5 text-lg font-bold">
                    Skill Gap Analyzer
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Compare your existing skills with the requirements
                    of a career pathway and get a prioritized learning
                    roadmap.
                  </p>

                  <button
                    onClick={() => navigate("Skill Gap Analyzer")}
                    className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Analyze Skill Gap
                  </button>
                </div>
              </section>

              {/* Career paths */}
              <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-3">
                  <BarChart3
                    size={24}
                    className="text-indigo-600"
                  />

                  <div>
                    <h3 className="font-bold">
                      Explore Career Paths
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                      Technical pathways represented in the dataset
                    </p>
                  </div>
                </div>

                {careers.length > 0 ? (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {careers.map((career) => (
                      <button
                        key={career}
                        onClick={() =>
                          navigate("Skill Gap Analyzer")
                        }
                        className="flex w-full items-center justify-between rounded-xl border border-slate-200 p-4 text-left text-sm font-medium transition hover:border-indigo-200 hover:bg-indigo-50"
                      >
                        <span>{career}</span>

                        <ChevronRight
                          size={18}
                          className="text-slate-400"
                        />
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="mt-5 text-sm text-slate-400">
                    {loading
                      ? "Loading career pathways..."
                      : "Career pathways are unavailable."}
                  </p>
                )}
              </section>
            </>
          )}

          {activePage === "Role Predictor" && (
            <RolePredictor />
          )}

          {activePage === "Skill Gap Analyzer" && (
            <SkillGap />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;