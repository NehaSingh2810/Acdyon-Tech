import { useEffect, useState } from "react";
import { getSubjectScores } from "../data/questionBank";

function ReadinessDashboard() {
  const [interviewScore, setInterviewScore] = useState(null);
  const [subjectScores, setSubjectScores] = useState({});

  useEffect(() => {
    const loadScore = () => {
      const savedScore = localStorage.getItem("prepPilotScore");
      setSubjectScores(getSubjectScores());

      if (savedScore) {
        try {
          setInterviewScore(JSON.parse(savedScore));
        } catch (error) {
          console.error("Unable to read saved score:", error);
        }
      }
    };

    loadScore();

    window.addEventListener("prepPilotScoreUpdated", loadScore);
    return () => {
      window.removeEventListener("prepPilotScoreUpdated", loadScore);
    };
  }, []);

  const dsaScore = subjectScores.DSA || 0;
  const dbmsScore = subjectScores.DBMS || 0;
  const oopScore = subjectScores.OOP || 0;
  const communicationScore = subjectScores.Communication || 0;
  const operatingSystemsScore = subjectScores["Operating Systems"] || 0;
  const javascriptScore = subjectScores.JavaScript || 0;

  const trackedScores = [dsaScore, dbmsScore, oopScore, communicationScore, operatingSystemsScore, javascriptScore].filter(Boolean);
  const overallScore = trackedScores.length
    ? Math.round(trackedScores.reduce((sum, score) => sum + score, 0) / trackedScores.length)
    : 0;

  // SVG Gauge calculations
  const radius = 55;
  const circumference = 2 * Math.PI * radius; // ~345.57
  const strokeDashoffset = circumference - (overallScore / 100) * circumference;

  return (
    <section id="dashboard" className="mx-auto max-w-7xl px-6 py-28 lg:px-8 relative">
      <div className="pointer-events-none absolute left-10 top-1/3 h-[500px] w-[500px] rounded-full bg-accent-purple/5 blur-[140px]" />
      
      {/* Section Header */}
      <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-purple">
            Continuous Analytics
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Readiness Dashboard
          </h2>
          <p className="mt-3 text-base text-gray-400 font-light">
            Measure your capability distribution against standard hiring expectations.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-1.5 text-xs font-bold text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.05)]">
          <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          ↗ +12% Readiness delta this cycle
        </div>
      </div>

      <div className="glass-panel rounded-[2rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
        {/* Glow corner background */}
        <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-accent-purple/5 blur-[80px]" />

        <div className="grid gap-8 lg:grid-cols-12 relative z-10">
          
          {/* Circular Progress Gauge - Main Micro-interaction */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center border-b border-white/5 pb-8 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">
              Composite Readiness Score
            </p>
            
            <div className="relative flex items-center justify-center">
              {/* Circular Gauge */}
              <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 130 130">
                {/* Track circle */}
                <circle
                  cx="65"
                  cy="65"
                  r={radius}
                  className="stroke-white/5"
                  strokeWidth="8"
                  fill="transparent"
                />
                {/* Active circle */}
                <circle
                  cx="65"
                  cy="65"
                  r={radius}
                  className="stroke-accent-purple circular-progress transition-all duration-1000 ease-out"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  style={{
                    filter: "drop-shadow(0px 0px 8px rgba(139, 92, 246, 0.5))"
                  }}
                />
              </svg>
              
              {/* Score text overlay */}
              <div className="absolute flex flex-col items-center text-center">
                <span className="text-5xl font-black text-white tracking-tight leading-none">
                  {overallScore}
                </span>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">
                  / 100 PTS
                </span>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-2 rounded-full border border-white/5 bg-white/[0.02] px-4.5 py-1.5 text-xs text-gray-400">
              <span className="text-accent-pink font-semibold">✓ Ready</span>
              <span>• Aligned for early screenings</span>
            </div>
          </div>

          {/* Skill Breakdown */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">
              Competence Distribution
            </p>

            <div className="space-y-6">
              <SkillBar name="DSA & Logic Structures" score={dsaScore} activeColor="bg-accent-purple" />
              <SkillBar name="SQL & Relational Databases" score={dbmsScore} activeColor="bg-accent-pink" />
              <SkillBar name="OOP & Domain Design" score={oopScore} activeColor="bg-indigo-400" />
              <SkillBar name="Technical Communication" score={communicationScore} activeColor="bg-blue-400" />
              <SkillBar name="Operating Systems" score={operatingSystemsScore} activeColor="bg-emerald-400" />
              <SkillBar name="JavaScript" score={javascriptScore} activeColor="bg-amber-400" />
            </div>
          </div>

        </div>

        {/* Latest Attempt Card */}
        {interviewScore && (
          <div className="mt-10 rounded-2xl border border-accent-purple/20 bg-accent-purple/5 p-6 shadow-inner animate-fade-in-up">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="inline-block rounded-md bg-accent-purple/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-purple">
                  LATEST RUN
                </span>
                <h4 className="mt-2 text-lg font-bold text-white tracking-tight">
                  Technical Practice Session
                </h4>
                <p className="mt-1 text-sm text-gray-400 font-light">
                  Your readiness index automatically updated following your last simulated assessment.
                </p>
              </div>

              <div className="flex items-baseline gap-2 shrink-0">
                <span className="text-3xl font-black text-white">{interviewScore.score}</span>
                <span className="text-sm text-gray-500">/ {interviewScore.total} Qs</span>
                <span className="text-xs font-bold text-accent-purple ml-2">({interviewScore.percentage}%)</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

/* Skill Bar Helper Component */
function SkillBar({ name, score, activeColor }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-medium text-gray-300">{name}</span>
        <span className="text-xs font-bold text-white">{score}%</span>
      </div>

      <div className="h-2.5 overflow-hidden rounded-full bg-white/5 border border-white/[0.02]">
        <div
          className={`h-full rounded-full ${activeColor} transition-all duration-1000 ease-out`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

export default ReadinessDashboard;