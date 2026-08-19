import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Award, CalendarDays } from "lucide-react";
import { getStoredResults } from "../data/questionBank";

function Profile() {
  const [user] = useState(() => {
    try { return JSON.parse(localStorage.getItem("prepPilotUser") || "null"); } catch { return null; }
  });
  const [results, setResults] = useState(() => getStoredResults());
  useEffect(() => {
    const updateResults = () => setResults(getStoredResults());
    window.addEventListener("prepPilotResultsUpdated", updateResults);
    return () => window.removeEventListener("prepPilotResultsUpdated", updateResults);
  }, []);
  const average = results.length ? Math.round(results.reduce((sum, result) => sum + result.percentage, 0) / results.length) : 0;
  const best = results.length ? Math.max(...results.map((result) => result.percentage)) : 0;
  return <div className="min-h-screen bg-[#08090d] px-6 py-10 text-white"><main className="mx-auto max-w-4xl"><Link to="/dashboard" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white"><ArrowLeft size={16} /> Dashboard</Link><section className="mt-10 glass-panel rounded-3xl p-8"><div className="flex flex-col gap-5 sm:flex-row sm:items-center"><div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-accent-purple to-accent-pink text-3xl font-bold">{user?.name?.[0]?.toUpperCase() || "P"}</div><div><p className="text-sm uppercase tracking-widest text-accent-purple">PrepPilot profile</p><h1 className="mt-2 text-3xl font-bold">{user?.name || "Guest learner"}</h1><p className="mt-1 text-gray-400">{user?.email || "Sign in to sync progress across devices"}</p></div></div><div className="mt-10 grid gap-4 sm:grid-cols-3"><Stat icon={<Award size={18} />} label="Interviews completed" value={results.length} /><Stat icon={<CalendarDays size={18} />} label="Average score" value={`${average}%`} /><Stat icon={<Award size={18} />} label="Best score" value={`${best}%`} /></div></section><section className="mt-8 glass-panel rounded-3xl p-8"><h2 className="text-xl font-bold">Interview history</h2>{results.length ? <div className="mt-5 space-y-3">{results.map((result) => <div key={result.id} className="flex items-center justify-between rounded-2xl border border-white/10 p-4"><div><p className="font-semibold">{result.type} practice</p><p className="text-xs text-gray-500">{new Date(result.date).toLocaleDateString()}</p></div><p className="font-bold text-accent-purple">{result.percentage}%</p></div>)}</div> : <p className="mt-4 text-sm text-gray-400">Complete your first interview to build a history.</p>}</section></main></div>;
}
function Stat({ icon, label, value }) { return <div className="rounded-2xl border border-white/10 p-4"><div className="flex items-center gap-2 text-accent-purple">{icon}<span className="text-xs text-gray-400">{label}</span></div><p className="mt-3 text-2xl font-bold">{value}</p></div>; }
export default Profile;
