import {
  Code2,
  MessageCircle,
  Video,
  ArrowUpRight,
} from "lucide-react";

const modes = [
  {
    icon: Code2,
    title: "Technical Assessment",
    description:
      "Practice structured core questions on Data Structures, SQL databases, and OOP paradigms.",
    tag: "Core Concepts",
    color: "from-violet-500/20 to-purple-500/5",
    iconColor: "text-violet-400",
  },
  {
    icon: MessageCircle,
    title: "Behavioral Alignment",
    description:
      "Formulate precise responses for scenario questions and communication check-points.",
    tag: "Communication",
    color: "from-pink-500/20 to-rose-500/5",
    iconColor: "text-pink-400",
  },
  {
    icon: Video,
    title: "Standard Simulation",
    description:
      "Test yourself under timed conditions to simulate standard professional screening workflows.",
    tag: "Simulations",
    color: "from-blue-500/20 to-cyan-500/5",
    iconColor: "text-blue-400",
  },
];

function PracticeModes() {
  return (
    <section
      id="practice"
      className="mx-auto max-w-7xl px-6 py-28 lg:px-8 relative"
    >
      <div className="pointer-events-none absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-accent-pink/5 blur-[120px]" />
      
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent-purple">
          Practice Frameworks
        </p>

        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Targeted study pathways.
        </h2>

        <p className="mt-4 text-base text-gray-400 font-light leading-relaxed">
          Select a practice stream aligned to technical screening requirements. Build systematic competence rather than cramming trivia.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {modes.map((mode) => {
          const Icon = mode.icon;

          return (
            <div
              key={mode.title}
              className="glass-panel glass-panel-hover group relative flex flex-col justify-between overflow-hidden rounded-3xl p-8 transition-all duration-300 cursor-pointer"
            >
              <div>
                {/* Icon Container with Gradient */}
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${mode.color} border border-white/5`}>
                  <Icon size={20} className={mode.iconColor} />
                </div>

                <p className="mt-8 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                  {mode.tag}
                </p>

                <h3 className="mt-2 text-xl font-bold text-white tracking-tight">
                  {mode.title}
                </h3>

                <p className="mt-3.5 text-sm leading-relaxed text-gray-400 font-light">
                  {mode.description}
                </p>
              </div>

              <div className="mt-10 flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-300 group-hover:text-white transition-colors duration-200">
                  Enter Mode
                </span>

                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all duration-300 group-hover:bg-white group-hover:text-black group-hover:border-white">
                  <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:scale-110" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default PracticeModes;