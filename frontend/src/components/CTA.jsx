import { ArrowRight, Sparkles } from "lucide-react";

function CTA() {
  const handleScrollToSimulator = () => {
    const element = document.getElementById("simulator");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="px-6 py-28 lg:px-8 relative overflow-hidden">
      <div className="glass-panel relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] px-6 py-20 text-center sm:px-12 shadow-2xl">

        {/* Glow Effects */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-purple/15 blur-[100px]" />
        <div className="pointer-events-none absolute right-10 top-10 h-[150px] w-[150px] rounded-full bg-accent-pink/10 blur-[80px]" />

        <div className="relative z-10">
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4.5 py-1.5 text-xs font-semibold tracking-wide text-white/80 backdrop-blur-md">
            <Sparkles size={13} className="text-accent-pink" />
            <span>ACCELERATE YOUR PREPARATION</span>
          </div>

          <h2 className="mx-auto mt-8 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl leading-tight">
            Ready to test your limits?
            <br />
            <span className="bg-gradient-to-r from-accent-purple to-accent-pink bg-clip-text text-transparent">
              Enter the sandbox today.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base text-gray-400 font-light leading-relaxed">
            Eliminate cognitive biases. Acquire objective readiness index scores with our responsive developer simulator.
          </p>

          <button
            onClick={handleScrollToSimulator}
            className="group mt-10 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-accent-purple to-accent-pink px-7 py-3.5 text-sm font-bold text-white shadow-[0_4px_25px_rgba(139,92,246,0.3)] transition-all duration-300 hover:shadow-[0_4px_30px_rgba(139,92,246,0.5)] hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            Launch Free Sandbox
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </section>
  );
}

export default CTA;