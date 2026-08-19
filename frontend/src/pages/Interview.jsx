import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Check,
  X,
  ChevronRight,
  Lightbulb,
  ArrowLeft,
  Trophy,
} from "lucide-react";
import { saveResult, technicalQuestions } from "../data/questionBank";

function Interview() {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const [score, setScore] = useState(0);
  const [subjectCorrect, setSubjectCorrect] = useState({});
  const [answered, setAnswered] = useState(0);
  const [finished, setFinished] = useState(false);

  // ==========================================
  // LOAD QUESTIONS FROM BACKEND
  // ==========================================

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const response = await fetch(
          "https://acdyon-tech-d3vy.onrender.com/api/questions"
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to load questions"
          );
        }

        console.log("Questions received from backend:", data.questions);

        setQuestions(data.questions || []);

        // Replace old localStorage data
        localStorage.setItem(
          "preppilotQuestions",
          JSON.stringify(data.questions || [])
        );
      } catch (error) {
        console.error("Question loading error:", error);
        setQuestions(technicalQuestions);
        localStorage.setItem(
          "preppilotQuestions",
          JSON.stringify(technicalQuestions)
        );
      }
    };

    loadQuestions();
  }, []);

  useEffect(() => {
    if (!finished || questions.length === 0) {
      return;
    }

    const percentage = Math.round(
      (score / questions.length) * 100
    );

    const result = {
      score,
      total: questions.length,
      percentage,
    };

    const subjectScores = {};
    questions.forEach((question) => {
      const subject = question.category;
      const subjectQuestions = questions.filter(
        (candidate) => candidate.category === subject
      ).length;
      subjectScores[subject] = Math.round(
        ((subjectCorrect[subject] || 0) / subjectQuestions) * 100
      );
    });

    saveResult({
      type: "Technical",
      category: "Technical",
      score,
      total: questions.length,
      percentage,
      subjectScores,
    });

    localStorage.setItem(
      "prepPilotScore",
      JSON.stringify(result)
    );

    window.dispatchEvent(
      new Event("prepPilotScoreUpdated")
    );
  }, [finished, questions, questions.length, score, subjectCorrect]);

  const currentQuestion = questions[currentIndex];

  // ==========================================
  // ANSWER QUESTION
  // ==========================================

  const handleAnswer = (index) => {
    if (selected !== null) {
      return;
    }

    setSelected(index);
    setAnswered((previous) => previous + 1);

    /*
      Backend correctAnswer is 1-based:

      correctAnswer = 1 -> option index 0
      correctAnswer = 2 -> option index 1
      correctAnswer = 3 -> option index 2
    */

    const correctIndex =
      Number(currentQuestion.correctAnswer) - 1;

    console.log("Question:", currentQuestion.question);
    console.log("Selected index:", index);
    console.log("Correct index:", correctIndex);
    console.log(
      "Backend correctAnswer:",
      currentQuestion.correctAnswer
    );

    if (index === correctIndex) {
      setScore((previous) => previous + 1);
      setSubjectCorrect((previous) => ({
        ...previous,
        [currentQuestion.category]:
          (previous[currentQuestion.category] || 0) + 1,
      }));
    }
  };

  // ==========================================
  // NEXT QUESTION
  // ==========================================

  const handleNext = () => {
    if (currentIndex === questions.length - 1) {
      setFinished(true);
      return;
    }

    setCurrentIndex((previous) => previous + 1);
    setSelected(null);
    setShowExplanation(false);
  };

  // ==========================================
  // RESTART
  // ==========================================

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelected(null);
    setShowExplanation(false);
    setScore(0);
    setSubjectCorrect({});
    setAnswered(0);
    setFinished(false);
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-[#08090d] text-white flex items-center justify-center">

        <div className="text-center">

          <h1 className="text-2xl font-semibold">
            Loading questions...
          </h1>

          <p className="mt-3 text-white/50">
            Getting your interview questions from PrepPilot.
          </p>

        </div>

      </div>
    );
  }

  // ==========================================
  // RESULT PAGE
  // ==========================================

  if (finished) {
    const percentage = Math.round(
      (score / questions.length) * 100
    );

    return (
      <div className="min-h-screen bg-[#08090d] text-white">

        <nav className="border-b border-white/10">

          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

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
              onClick={() => navigate("/practice")}
              className="text-sm text-white/50 hover:text-white"
            >
              Back to practice
            </button>

          </div>

        </nav>

        <main className="mx-auto max-w-4xl px-6 py-20">

          <div className="text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-400/10 text-violet-400">
              <Trophy size={30} />
            </div>

            <h1 className="mt-6 text-4xl font-semibold">
              Great job! 🎉
            </h1>

            <p className="mt-3 text-white/50">
              You completed your technical interview.
            </p>

          </div>

          {/* SCORE */}

          <div className="mt-12 rounded-3xl border border-white/10 bg-white/3 p-10 text-center">

            <p className="text-sm text-white/40">
              Your Score
            </p>

            <div className="mt-3">

              <span className="text-6xl font-semibold">
                {score}
              </span>

              <span className="ml-2 text-2xl text-white/40">
                / {questions.length}
              </span>

            </div>

            <p className="mt-3 text-2xl font-medium text-violet-400">
              {percentage}%
            </p>

          </div>

          {/* STATISTICS */}

          <div className="mt-6 grid gap-4 sm:grid-cols-3">

            <div className="rounded-2xl border border-white/10 bg-white/3 p-6 text-center">

              <p className="text-sm text-white/40">
                Attempted
              </p>

              <p className="mt-2 text-3xl font-semibold">
                {answered}
              </p>

            </div>

            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-6 text-center">

              <p className="text-sm text-emerald-400">
                Correct
              </p>

              <p className="mt-2 text-3xl font-semibold text-emerald-400">
                {score}
              </p>

            </div>

            <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-6 text-center">

              <p className="text-sm text-red-400">
                Incorrect
              </p>

              <p className="mt-2 text-3xl font-semibold text-red-400">
                {answered - score}
              </p>

            </div>

          </div>

          {/* BUTTONS */}

          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <button
              onClick={handleRestart}
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-white/90"
            >
              Practice Again
            </button>

            <button
              onClick={() => navigate("/practice")}
              className="rounded-full border border-white/10 px-6 py-3 text-sm font-medium hover:bg-white/10"
            >
              Choose another mode
            </button>

          </div>

        </main>

      </div>
    );
  }

  // ==========================================
  // CURRENT QUESTION
  // ==========================================

  const correctIndex =
    Number(currentQuestion.correctAnswer) - 1;

  return (
    <div className="min-h-screen bg-[#08090d] text-white">

      {/* NAVBAR */}

      <nav className="border-b border-white/10">

        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

          <button
            onClick={() => navigate("/practice")}
            className="flex items-center gap-2 text-sm text-white/50 hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to practice
          </button>

          <div className="flex items-center gap-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white font-bold text-black">
              P
            </div>

            <span className="font-semibold">
              PrepPilot
            </span>

          </div>

        </div>

      </nav>

      {/* QUESTION */}

      <main className="mx-auto max-w-4xl px-6 py-16">

        <div className="rounded-3xl border border-white/10 bg-white/3 p-6 sm:p-8">

          {/* HEADER */}

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-white/40">
                {currentQuestion.type || "Technical Interview"}
              </p>

              <p className="mt-1 text-sm font-medium text-violet-400">
                {currentQuestion.category}
              </p>

            </div>

            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/40">
              {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(questions.length).padStart(2, "0")}
            </span>

          </div>

          {/* PROGRESS */}

          <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10">

            <div
              className="h-full rounded-full bg-violet-400 transition-all"
              style={{
                width: `${
                  ((currentIndex + 1) /
                    questions.length) *
                  100
                }%`,
              }}
            />

          </div>

          {/* QUESTION */}

          <h1 className="mt-10 text-2xl font-semibold leading-9 sm:text-3xl">
            {currentQuestion.question}
          </h1>

          {/* OPTIONS */}

          <div className="mt-8 space-y-3">

            {currentQuestion.options.map(
              (option, index) => {

                const isSelected =
                  selected === index;

                const isCorrect =
                  index === correctIndex;

                let optionClass =
                  "border-white/10 bg-black/20 hover:border-white/20 hover:bg-white/[0.04]";

                if (
                  selected !== null &&
                  isCorrect
                ) {
                  optionClass =
                    "border-emerald-400/40 bg-emerald-400/10";
                }

                if (
                  selected !== null &&
                  isSelected &&
                  !isCorrect
                ) {
                  optionClass =
                    "border-red-400/40 bg-red-400/10";
                }

                return (
                  <button
                    key={option}
                    onClick={() =>
                      handleAnswer(index)
                    }
                    disabled={selected !== null}
                    className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition ${optionClass}`}
                  >

                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs ${
                        selected !== null &&
                        isCorrect
                          ? "border-emerald-400 bg-emerald-400 text-black"
                          : selected !== null &&
                            isSelected &&
                            !isCorrect
                          ? "border-red-400 bg-red-400 text-black"
                          : "border-white/20 text-white/50"
                      }`}
                    >

                      {selected !== null &&
                      isCorrect ? (
                        <Check size={15} />
                      ) : selected !== null &&
                        isSelected &&
                        !isCorrect ? (
                        <X size={15} />
                      ) : (
                        index + 1
                      )}

                    </span>

                    <span className="text-sm leading-7 text-white/70">
                      {option}
                    </span>

                  </button>
                );
              }
            )}

          </div>

          {/* EXPLANATION */}

          <button
            onClick={() =>
              setShowExplanation(
                !showExplanation
              )
            }
            disabled={selected === null}
            className="mt-6 flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-30"
          >

            <Lightbulb size={16} />

            {showExplanation
              ? "Hide explanation"
              : "Reveal explanation"}

            <ChevronRight
              size={16}
              className={`transition-transform ${
                showExplanation
                  ? "rotate-90"
                  : ""
              }`}
            />

          </button>

          {/* EXPLANATION BOX */}

          {showExplanation &&
            selected !== null && (

              <div
                className={`mt-5 rounded-2xl border p-5 ${
                  selected === correctIndex
                    ? "border-emerald-400/20 bg-emerald-400/5"
                    : "border-red-400/20 bg-red-400/5"
                }`}
              >

                <p
                  className={`text-sm font-medium ${
                    selected === correctIndex
                      ? "text-emerald-400"
                      : "text-red-400"
                  }`}
                >
                  {selected === correctIndex
                    ? "Correct answer ✓"
                    : "Incorrect answer ✕"}
                </p>

                {selected !== correctIndex && (
                  <p className="mt-2 text-sm text-white/60">
                    The correct answer is option{" "}
                    {currentQuestion.correctAnswer}.
                  </p>
                )}

                <p className="mt-2 text-sm leading-6 text-white/60">
                  {currentQuestion.explanation}
                </p>

              </div>
            )}

          {/* NEXT */}

          {selected !== null && (

            <button
              onClick={handleNext}
              className="mt-6 flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-white/90"
            >

              {currentIndex ===
              questions.length - 1
                ? "Finish interview"
                : "Next question"}

              <ChevronRight size={17} />

            </button>

          )}

        </div>

      </main>

    </div>
  );
}

export default Interview;