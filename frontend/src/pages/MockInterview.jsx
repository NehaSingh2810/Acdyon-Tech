import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { behavioralQuestions, saveResult, technicalQuestions } from "../data/questionBank";
import { useNavigate } from "react-router-dom";

const questions = [...technicalQuestions.slice(0, 4), ...behavioralQuestions.slice(0, 2)];

function MockInterview() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const question = questions[index];
  const isTechnical = question.type === "Technical";

  const next = () => {
    if (isTechnical && selected === null) return;
    if (!isTechnical && !answer.trim()) return;
    const nextScore = score + (isTechnical && selected === question.correctAnswer - 1 ? 1 : 0);
    if (index === questions.length - 1) {
      setScore(nextScore);
      saveResult({ type: "Mock", category: "Mixed", score: nextScore, total: technicalQuestions.slice(0, 4).length, percentage: Math.round((nextScore / technicalQuestions.slice(0, 4).length) * 100), subjectScores: { DSA: Math.round((nextScore / 4) * 100), Communication: answer ? 100 : 0 } });
      setFinished(true);
      return;
    }
    setScore(nextScore);
    setIndex((current) => current + 1);
    setSelected(null);
    setAnswer("");
  };

  if (finished) return <Shell><div className="mx-auto max-w-2xl text-center"><CheckCircle2 className="mx-auto h-16 w-16 text-blue-400" /><p className="mt-6 text-sm uppercase tracking-widest text-blue-400">Mock interview complete</p><h1 className="mt-3 text-5xl font-bold">{score} / 4</h1><p className="mt-4 text-gray-400">Your technical and communication attempt has been added to your readiness history.</p><div className="mt-8 flex justify-center gap-3"><button onClick={() => navigate("/dashboard")} className="rounded-full bg-white px-5 py-3 font-semibold text-black">View dashboard</button><button onClick={() => navigate("/practice")} className="rounded-full border border-white/10 px-5 py-3">Practice modes</button></div></div></Shell>;

  return <Shell><div className="mx-auto max-w-3xl"><div className="mb-8 flex items-center justify-between text-sm text-gray-500"><span>Mock interview</span><span>{index + 1} / {questions.length}</span></div><div className="glass-panel rounded-3xl p-8 md:p-12"><p className="text-sm font-semibold uppercase tracking-widest text-blue-400">{question.type} · {question.category}</p><h1 className="mt-4 text-3xl font-bold leading-tight">{question.question}</h1>{isTechnical ? <div className="mt-8 space-y-3">{question.options.map((option, optionIndex) => <button key={option} onClick={() => setSelected(optionIndex)} className={`w-full rounded-2xl border p-4 text-left text-sm transition ${selected === optionIndex ? "border-blue-400 bg-blue-400/10" : "border-white/10 hover:border-white/30"}`}>{option}</button>)}</div> : <textarea value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder="Type your response..." rows={7} className="mt-8 w-full rounded-2xl border border-white/10 bg-black/20 p-4 text-sm outline-none focus:border-blue-400/50" />}<button onClick={next} className="mt-8 flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black disabled:opacity-40" disabled={isTechnical ? selected === null : !answer.trim()}>Continue <ArrowRight size={16} /></button></div></div></Shell>;
}

function Shell({ children }) { return <div className="min-h-screen bg-[#08090d] px-6 py-10 text-white">{children}</div>; }
export default MockInterview;
