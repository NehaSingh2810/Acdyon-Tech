import { Target, Brain, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Target,
    title: "Establish baseline",
    description:
      "Select your technical, database, or programming logic module to kick off a sandbox challenge.",
  },
  {
    number: "02",
    icon: Brain,
    title: "Run real simulations",
    description:
      "Respond to real-world technical assessments and SQL challenges under active feedback constraints.",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Analyze readiness gaps",
    description:
      "Review your performance trends over time to know exactly which concepts to study before your next review.",
  },
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-7xl px-6 py-28 lg:px-8 relative"
    >
      <div className="pointer-events-none absolute left-1/3 top-10 h-[300px] w-[300px] rounded-full bg-accent-purple/5 blur-[100px]" />

      <div className="mx-auto max-w-3xl text-center mb-16">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent-purple">
          The Workflow
        </p>

        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          A systematic framework.
        </h2>

        <p className="mt-3 text-base text-gray-400 font-light max-w-lg mx-auto">
          Move away from unstructured cramming. Build confidence step-by-step.
        </p>
      </div>

      <div className="relative mt-16 grid gap-6 md:grid-cols-3 z-10">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <div
              key={step.number}
              className="glass-panel glass-panel-hover relative rounded-3xl p-8 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl font-black bg-gradient-to-r from-accent-purple to-accent-pink bg-clip-text text-transparent opacity-40 group-hover:opacity-80 transition-opacity duration-300">
                  {step.number}
                </span>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/5 text-gray-400 group-hover:text-white transition-colors duration-300">
                  <Icon size={18} />
                </div>
              </div>

              <h3 className="mt-8 text-xl font-bold text-white tracking-tight">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-400 font-light">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HowItWorks;