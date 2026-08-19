import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Code2,
  MessageCircle,
  Video,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { technicalQuestions } from "../data/questionBank";

function Practice() {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://acdyon-tech-d3vy.onrender.com/api/questions"
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to load questions."
          );
        }

        setQuestions(data.questions || []);

        localStorage.setItem(
          "preppilotQuestions",
          JSON.stringify(data.questions || [])
        );
      } catch (err) {
        console.error("Question fetch error:", err);
        setQuestions(technicalQuestions);
        setError(
          "Backend unavailable. Using the local question bank for practice."
        );
      } finally {
        setLoading(false);
      }
    };

    loadQuestions();
  }, []);

  const startTechnicalInterview = () => {
    if (questions.length === 0) {
      setError("No questions available.");
      return;
    }

    localStorage.setItem(
      "preppilotQuestions",
      JSON.stringify(questions)
    );

    navigate("/interview");
  };

  return (
    <div className="min-h-screen bg-[#08090d] text-white">

      {/* NAVBAR */}
      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white font-bold text-black">
              P
            </div>

            <span className="text-xl font-semibold">
              PrepPilot
            </span>
          </button>

          <button
            onClick={() => navigate("/")}
            className="text-sm text-white/60 transition hover:text-white"
          >
            Back to home
          </button>

        </div>
      </nav>

      {/* CONTENT */}
      <main className="mx-auto max-w-7xl px-6 py-20">

        <div className="max-w-3xl">

          <p className="text-sm font-medium text-violet-400">
            Practice your way
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Prepare for the interview you actually want.
          </h1>

          <p className="mt-5 text-lg leading-8 text-white/50">
            Choose a practice mode and focus on the skills
            that matter most for your next opportunity.
          </p>

        </div>

        {/* ERROR */}
        {error && (
          <div className="mt-8 rounded-2xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {/* CARDS */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">

          {/* TECHNICAL */}
          <div className="rounded-3xl border border-white/10 bg-white/3 p-7 transition hover:border-violet-400/30">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <Code2 size={22} />
            </div>

            <p className="mt-8 text-xs font-medium uppercase tracking-wider text-white/40">
              Technical
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              Technical Interview
            </h2>

            <p className="mt-4 text-sm leading-6 text-white/50">
              Practice DSA, DBMS, OOP, Operating Systems,
              JavaScript and other technical interview questions.
            </p>

            <button
              onClick={startTechnicalInterview}
              disabled={loading}
              className="mt-8 flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2
                    size={16}
                    className="animate-spin"
                  />
                  Loading...
                </>
              ) : (
                <>
                  Start technical
                  <ArrowRight size={16} />
                </>
              )}
            </button>

          </div>

          {/* BEHAVIORAL */}
          <div className="rounded-3xl border border-white/10 bg-white/3 p-7 transition hover:border-violet-400/30">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <MessageCircle size={22} />
            </div>

            <p className="mt-8 text-xs font-medium uppercase tracking-wider text-white/40">
              Behavioral
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              Behavioral Interview
            </h2>

            <p className="mt-4 text-sm leading-6 text-white/50">
              Practice common HR questions and improve the
              way you communicate your experience.
            </p>

            <button
              onClick={() => navigate("/behavioral")}
              className="mt-8 flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-medium transition hover:bg-white/10"
            >
              Start behavioral
              <ArrowRight size={16} />
            </button>

          </div>

          {/* MOCK */}
          <div className="rounded-3xl border border-white/10 bg-white/3 p-7 transition hover:border-violet-400/30">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <Video size={22} />
            </div>

            <p className="mt-8 text-xs font-medium uppercase tracking-wider text-white/40">
              Simulation
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              Mock Interview
            </h2>

            <p className="mt-4 text-sm leading-6 text-white/50">
              Simulate a complete interview experience and
              evaluate your overall preparation.
            </p>

            <button
              onClick={() => navigate("/mock")}
              className="mt-8 flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-medium transition hover:bg-white/10"
            >
              Start mock
              <ArrowRight size={16} />
            </button>

          </div>

        </div>

        {/* QUESTION COUNT */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/2 p-5">

          <p className="text-sm text-white/50">
            Question bank
          </p>

          <p className="mt-1 text-lg font-semibold">
            {loading
              ? "Loading questions..."
              : `${questions.length} questions available`}
          </p>

        </div>

      </main>

    </div>
  );
}

export default Practice;