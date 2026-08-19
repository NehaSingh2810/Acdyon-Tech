import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb } from "lucide-react";
import { behavioralQuestions, saveResult } from "../data/questionBank";
import { useNavigate } from "react-router-dom";

function Behavioral() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [responses, setResponses] = useState([]);
  const [finished, setFinished] = useState(false);
  const question = behavioralQuestions[index];

  const next = () => {
    if (!answer.trim()) return;
    const nextResponses = [...responses, answer.trim()];
    if (index === behavioralQuestions.length - 1) {
      saveResult({ type: "Behavioral", category: "Communication", score: nextResponses.length, total: behavioralQuestions.length, percentage: 100, subjectScores: { Communication: 100 } });
      setResponses(nextResponses);
      setFinished(true);
      return;
    }
    setResponses(nextResponses);
    setAnswer("");
    setIndex((current) => current + 1);
  };

  if (finished) {
    return <Shell><div className="mx-auto max-w-2xl text-center"><CheckCircle2 className="mx-auto h-16 w-16 text-emerald-400" /><p className="mt-6 text-sm uppercase tracking-widest text-emerald-400">Practice complete</p><h1 className="mt-3 text-4xl font-bold">Your answers are saved.</h1><p className="mt-4 text-gray-400">Review your responses and use the STAR prompts to make each answer more specific.</p><div className="mt-8 flex justify-center gap-3"><button onClick={() => { setIndex(0); setAnswer(""); setResponses([]); setFinished(false); }} className="rounded-full border border-white/10 px-5 py-3">Practice again</button><button onClick={() => navigate("/dashboard")} className="rounded-full bg-white px-5 py-3 font-semibold text-black">View readiness</button></div></div></Shell>;
  }

  return <Shell><div className="mx-auto max-w-3xl"><button onClick={() => navigate("/practice")} className="mb-8 flex items-center gap-2 text-sm text-gray-400 hover:text-white"><ArrowLeft size={16} /> Practice modes</button><div className="mb-8 flex items-center justify-between text-sm text-gray-500"><span>Behavioral interview</span><span>{index + 1} / {behavioralQuestions.length}</span></div><div className="glass-panel rounded-3xl p-8 md:p-12"><p className="text-sm font-semibold uppercase tracking-widest text-pink-400">Communication</p><h1 className="mt-4 text-3xl font-bold leading-tight">{question.question}</h1><div className="mt-6 space-y-3 rounded-2xl border border-pink-400/20 bg-pink-400/5 p-5 text-sm text-gray-300"><p className="flex items-center gap-2 font-semibold text-pink-300"><Lightbulb size={16} /> Answer framework</p>{question.prompts.map((prompt) => <p key={prompt}>• {prompt}</p>)}</div><textarea value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder="Write your answer here..." rows={8} className="mt-8 w-full resize-y rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white outline-none focus:border-pink-400/50" /><button onClick={next} disabled={!answer.trim()} className="mt-6 flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black disabled:opacity-40">{index === behavioralQuestions.length - 1 ? "Finish practice" : "Next question"}<ArrowRight size={16} /></button></div></div></Shell>;
}

function Shell({ children }) { return <div className="min-h-screen bg-[#08090d] px-6 py-10 text-white">{children}</div>; }
export default Behavioral;
