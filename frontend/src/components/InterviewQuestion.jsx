import { useEffect, useState } from "react";
import {
  Check,
  ChevronRight,
  Lightbulb,
  X,
  RotateCcw,
  Trophy,
  Terminal,
  Cpu,
} from "lucide-react";

// ==========================================
// MOCK FALLBACK QUESTIONS FOR OFFLINE STAGING
// ==========================================
const FALLBACK_QUESTIONS = [
  {
    id: 1,
    category: "Operating Systems",
    type: "Technical Interview",
    question: "What is the difference between a process and a thread?",
    options: [
      "A process is a program, while a thread is a variable.",
      "A process is an independent program in execution, while threads are smaller execution units within a process.",
      "A process is always faster than a thread."
    ],
    correctAnswer: 2,
    explanation: "A process is an independent program in execution with its own resources. A thread is a smaller unit of execution within a process and shares resources with other threads in that process."
  },
  {
    id: 2,
    category: "DBMS",
    type: "Technical Interview",
    question: "What is a primary key?",
    options: [
      "A key that can contain duplicate values.",
      "A key used only for sorting records.",
      "A key that uniquely identifies each record in a table."
    ],
    correctAnswer: 3,
    explanation: "A primary key uniquely identifies each record in a database table. It cannot contain duplicate values and cannot normally be NULL."
  },
  {
    id: 3,
    category: "OOP",
    type: "Technical Interview",
    question: "What is encapsulation in OOP?",
    options: [
      "Combining data and methods into a single unit and controlling access to them.",
      "Converting one data type into another.",
      "Creating multiple objects from one class."
    ],
    correctAnswer: 1,
    explanation: "Encapsulation is the concept of bundling data and the methods that operate on that data into a single unit, usually a class, while controlling access to the internal data."
  },
  {
    id: 4,
    category: "DSA",
    type: "Technical Interview",
    question: "What is the time complexity of binary search?",
    options: [
      "O(n)",
      "O(log n)",
      "O(n²)"
    ],
    correctAnswer: 2,
    explanation: "Binary search repeatedly divides the search space into half. Therefore, its time complexity is O(log n)."
  },
  {
    id: 5,
    category: "Operating Systems",
    type: "Technical Interview",
    question: "What is a deadlock?",
    options: [
      "When two or more processes wait indefinitely for resources held by each other.",
      "When the CPU executes instructions quickly.",
      "When a process finishes execution."
    ],
    correctAnswer: 1,
    explanation: "A deadlock occurs when processes wait indefinitely for resources held by each other, so none of them can continue execution."
  },
  {
    id: 6,
    category: "DBMS",
    type: "Technical Interview",
    question: "What is normalization in DBMS?",
    options: [
      "A process of organizing data to reduce redundancy and improve data integrity.",
      "A process of deleting all database records.",
      "A process of increasing duplicate data."
    ],
    correctAnswer: 1,
    explanation: "Normalization organizes data into related tables to reduce redundancy and prevent insertion, update, and deletion anomalies."
  },
  {
    id: 7,
    category: "JavaScript",
    type: "Technical Interview",
    question: "Which keyword is used to declare a constant in JavaScript?",
    options: [
      "var",
      "const",
      "let"
    ],
    correctAnswer: 2,
    explanation: "The const keyword declares a variable that cannot be reassigned after initialization."
  },
  {
    id: 8,
    category: "DSA",
    type: "Technical Interview",
    question: "Which data structure follows the LIFO principle?",
    options: [
      "Queue",
      "Stack",
      "Linked List"
    ],
    correctAnswer: 2,
    explanation: "A stack follows LIFO, meaning Last In, First Out. The last element inserted is the first element removed."
  },
  {
    id: 9,
    category: "OOP",
    type: "Technical Interview",
    question: "What is inheritance in OOP?",
    options: [
      "The ability of a class to acquire properties and methods from another class.",
      "The process of hiding all class members.",
      "The process of creating a new database."
    ],
    correctAnswer: 1,
    explanation: "Inheritance allows a child or derived class to reuse and extend the properties and methods of a parent or base class."
  },
  {
    id: 10,
    category: "DBMS",
    type: "Technical Interview",
    question: "What is a foreign key?",
    options: [
      "A key that uniquely identifies every record in a table.",
      "A key used only for sorting records.",
      "A field that creates a relationship between two tables by referencing a key in another table."
    ],
    correctAnswer: 3,
    explanation: "A foreign key is a field or set of fields in one table that references a key, usually the primary key, in another table. It helps establish a relationship between tables."
  }
];

function InterviewQuestion() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const [loading, setLoading] = useState(true);
  const [isUsingFallback, setIsUsingFallback] = useState(false);

  // ==========================================
  // RETRIEVE QUESTIONS
  // ==========================================
  useEffect(() => {
    fetch("https://acdyon-tech-d3vy.onrender.com/api/questions")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch questions");
        }
        return response.json();
      })
      .then((data) => {
        if (data.success && data.questions.length > 0) {
          setQuestions(data.questions);
        } else {
          throw new Error("Empty questions set from backend");
        }
        setLoading(false);
      })
      .catch((error) => {
        console.warn(
          "Unable to connect to PrepPilot backend. Activating local sandbox data layer.",
          error
        );
        // Seamless fallback to high quality sandbox data
        setQuestions(FALLBACK_QUESTIONS);
        setIsUsingFallback(true);
        setLoading(false);
      });
  }, []);

  // ==========================================
  // SAVE SCORE TO LOCALSTORAGE & EMIT EVENT
  // ==========================================
  useEffect(() => {
    if (completed && questions.length > 0) {
      const percentage = Math.round((score / questions.length) * 100);

      const result = {
        score: score,
        total: questions.length,
        percentage: percentage,
      };

      localStorage.setItem("prepPilotScore", JSON.stringify(result));
      window.dispatchEvent(new Event("prepPilotScoreUpdated"));
    }
  }, [completed, score, questions.length]);

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelected(null);
    setShowExplanation(false);
    setScore(0);
    setCompleted(false);
  };

  const handleSelect = (index) => {
    if (showExplanation) return;
    setSelected(index);
  };

  const handleReveal = () => {
    if (selected === null) return;
    setShowExplanation(true);

    const question = questions[currentIndex];
    const correctAnswerIndex = Number(question.correctAnswer) - 1;

    if (selected === correctAnswerIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelected(null);
    setShowExplanation(false);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  // ==========================================
  // RENDER STATES
  // ==========================================
  if (loading) {
    return (
      <section className="mx-auto max-w-5xl px-6 py-28 text-center">
        <div className="glass-panel max-w-2xl mx-auto rounded-3xl p-12">
          <div className="flex justify-center mb-4">
            <Cpu className="h-10 w-10 text-accent-purple animate-spin" />
          </div>
          <p className="text-gray-400 font-light">
            Initializing PrepPilot Sandbox Environment...
          </p>
        </div>
      </section>
    );
  }

  if (completed) {
    const totalQuestions = questions.length;
    const percentage = Math.round((score / totalQuestions) * 100);
    const incorrect = totalQuestions - score;

    let performanceMessage = "Consistent practice will help bridge concept gaps.";
    if (percentage >= 80) {
      performanceMessage = "Exceptional result. You show steady baseline confidence.";
    } else if (percentage >= 60) {
      performanceMessage = "Strong core knowledge. Refine edge-cases for better alignment.";
    }

    return (
      <section className="mx-auto max-w-4xl px-6 py-28 relative">
        <div className="pointer-events-none absolute left-1/4 top-1/4 h-[300px] w-[300px] rounded-full bg-accent-purple/5 blur-[100px]" />
        
        <div className="glass-panel rounded-[2rem] p-10 sm:p-12 shadow-2xl relative z-10">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-purple/10 text-accent-purple shadow-[0_0_20px_rgba(139,92,246,0.15)]">
              <Trophy size={26} />
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-widest text-accent-purple">
              Session Terminated
            </p>

            <h3 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl tracking-tight">
              Evaluation Completed
            </h3>

            <p className="mt-3.5 text-sm text-gray-400 font-light max-w-md mx-auto">
              {performanceMessage}
            </p>
          </div>

          {/* Results Summary Box */}
          <div className="mt-10 rounded-2xl border border-white/5 bg-white/[0.02] p-8 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
              Total Score
            </p>
            <div className="mt-4 flex items-baseline justify-center gap-1.5">
              <span className="text-6xl font-black text-white tracking-tighter">
                {score}
              </span>
              <span className="text-xl text-gray-500 font-semibold">
                / {totalQuestions}
              </span>
            </div>
            <p className="mt-2.5 text-2xl font-bold text-accent-pink">
              {percentage}%
            </p>
          </div>

          <div className="mt-6 grid gap-4 grid-cols-3">
            <div className="rounded-xl border border-white/5 bg-white/[0.01] p-4 text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Attempted</p>
              <p className="mt-1 text-lg font-bold text-white">{totalQuestions}</p>
            </div>
            <div className="rounded-xl border border-emerald-500/10 bg-emerald-500/5 p-4 text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Correct</p>
              <p className="mt-1 text-lg font-bold text-emerald-400">{score}</p>
            </div>
            <div className="rounded-xl border border-rose-500/10 bg-rose-500/5 p-4 text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-rose-400">Incorrect</p>
              <p className="mt-1 text-lg font-bold text-rose-400">{incorrect}</p>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <button
              onClick={handleRestart}
              className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold text-black transition-all duration-200 hover:bg-gray-100 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <RotateCcw size={14} />
              Re-run Simulation
            </button>
          </div>
        </div>
      </section>
    );
  }

  const question = questions[currentIndex];
  const correctAnswerIndex = Number(question.correctAnswer) - 1;
  const isCorrect = selected !== null && selected === correctAnswerIndex;

  return (
    <section id="simulator" className="mx-auto max-w-5xl px-6 py-28 relative">
      <div className="pointer-events-none absolute right-1/4 bottom-1/4 h-[300px] w-[300px] rounded-full bg-accent-pink/5 blur-[120px]" />

      {/* Section Title */}
      <div className="mx-auto max-w-3xl text-center mb-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent-purple">
          Interactive Environment
        </p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Technical Sandbox Simulator
        </h2>
        <p className="mt-3 text-base text-gray-400 font-light">
          Simulate a real-time terminal challenge. Respond to code and concept prompts to build readiness.
        </p>

        {isUsingFallback && (
          <div className="mt-4 mx-auto w-fit rounded-full bg-amber-500/10 border border-amber-500/20 px-4.5 py-1 text-[11px] font-medium text-amber-400">
            📡 Offline Sandbox Sandbox Mode Active
          </div>
        )}
      </div>

      {/* IDE Code Window */}
      <div className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-[#090b11] shadow-2xl overflow-hidden font-mono text-left">
        
        {/* Terminal Header */}
        <div className="flex items-center justify-between bg-[#0e1017] px-5 py-3 border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-500/80" />
            <span className="h-3 w-3 rounded-full bg-amber-500/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
            <span className="ml-3 text-xs text-gray-500 font-semibold flex items-center gap-1.5">
              <Terminal size={12} className="text-accent-purple" />
              eval_sandbox.sh
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-md bg-white/5 border border-white/5 px-2 py-0.5 text-[10px] text-gray-400">
              Q{currentIndex + 1} OF {questions.length}
            </span>
            <span className="rounded-md bg-accent-purple/10 border border-accent-purple/20 px-2 py-0.5 text-[10px] text-accent-purple">
              {question.category}
            </span>
          </div>
        </div>

        {/* Diagnostic Stream Console */}
        <div className="bg-black/40 px-6 py-3 border-b border-white/5 text-[10px] text-gray-500 flex flex-col gap-1">
          <div>$ PREPPILOT ENGINE v1.4 // SESSION LOGS</div>
          <div>[OK] Sandbox runtime loaded correctly.</div>
          <div>[RUN] Instantiating challenge node: category={question.category} type={question.type}</div>
          <div>[STATUS] Awaiting terminal response...</div>
        </div>

        {/* IDE Editor Area */}
        <div className="p-6 sm:p-8">
          {/* Question Text */}
          <div className="text-gray-400 text-xs mb-3 font-semibold">/* CHALLENGE STATEMENT */</div>
          <h3 className="text-white text-lg sm:text-xl font-bold leading-relaxed mb-8 tracking-tight">
            {question.question}
          </h3>

          <div className="text-gray-400 text-xs mb-4 font-semibold">/* CHOOSE OUTPUT VALUE */</div>
          {/* Option Buttons */}
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selected === index;
              const isCorrectOption = index === correctAnswerIndex;

              let buttonStyle = "border-white/5 bg-[#0e1017] hover:border-white/20 hover:bg-[#12151f]";
              let numCircleStyle = "border-white/10 text-gray-500";

              if (showExplanation) {
                if (isCorrectOption) {
                  buttonStyle = "border-emerald-500/40 bg-emerald-500/5 text-emerald-300";
                  numCircleStyle = "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
                } else if (isSelected && !isCorrectOption) {
                  buttonStyle = "border-rose-500/40 bg-rose-500/5 text-rose-300";
                  numCircleStyle = "border-rose-500/30 bg-rose-500/10 text-rose-400";
                }
              } else if (isSelected) {
                buttonStyle = "border-accent-purple/50 bg-accent-purple/5 text-white";
                numCircleStyle = "border-accent-purple/30 bg-accent-purple/10 text-accent-purple";
              }

              return (
                <button
                  key={option}
                  onClick={() => handleSelect(index)}
                  disabled={showExplanation}
                  className={`group flex w-full items-start gap-4 rounded-xl border p-4 text-left font-mono transition-all duration-200 cursor-pointer ${buttonStyle}`}
                >
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-bold transition-all duration-200 ${numCircleStyle}`}>
                    {showExplanation && isCorrectOption ? (
                      <Check size={12} strokeWidth={3} />
                    ) : showExplanation && isSelected && !isCorrectOption ? (
                      <X size={12} strokeWidth={3} />
                    ) : (
                      index + 1
                    )}
                  </span>
                  <span className="text-sm leading-relaxed font-light">
                    {option}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Reveal Trigger */}
          {!showExplanation && (
            <button
              onClick={handleReveal}
              disabled={selected === null}
              className="mt-6 flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-black transition-all duration-200 hover:bg-gray-100 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
            >
              <Lightbulb size={14} />
              Submit Output Parameter
              <ChevronRight size={14} />
            </button>
          )}

          {/* Explanation Feed */}
          {showExplanation && (
            <div className="mt-6 animate-fade-in-up">
              <div className="text-gray-400 text-xs mb-3 font-semibold">/* COMPILER EVALUATION FEEDBACK */</div>
              <div className={`rounded-xl border p-5 ${
                isCorrect
                  ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-400/90"
                  : "border-rose-500/20 bg-rose-500/5 text-rose-400/90"
              }`}>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-2">
                  {isCorrect ? (
                    <>
                      <Check size={14} className="text-emerald-400" />
                      Assertion Succeeded (1.00s)
                    </>
                  ) : (
                    <>
                      <X size={14} className="text-rose-400" />
                      Assertion Failed // Target output index: {question.correctAnswer}
                    </>
                  )}
                </div>
                <p className="text-xs leading-relaxed text-gray-400 font-light">
                  {question.explanation}
                </p>
              </div>

              {/* Next Question Trigger */}
              <button
                onClick={handleNext}
                className="mt-6 flex items-center gap-2 rounded-full bg-accent-purple px-5 py-3 text-xs font-bold text-white shadow-[0_4px_20px_rgba(139,92,246,0.3)] transition-all duration-200 hover:bg-accent-purple/95 hover:shadow-[0_4px_25px_rgba(139,92,246,0.45)] cursor-pointer"
              >
                {currentIndex === questions.length - 1 ? "Compile Logs & Finish" : "Initialize Next Node"}
                <ChevronRight size={14} />
              </button>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}

export default InterviewQuestion;