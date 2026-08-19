import { ArrowRight, Sparkles } from "lucide-react";

function Hero() {
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden pb-24 pt-36 bg-grid-pattern bg-radial-gradient">
      {/* Decorative Glows */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent-purple/10 blur-[130px] animate-pulse-glow" />
      <div className="pointer-events-none absolute left-1/3 top-20 h-[300px] w-[400px] rounded-full bg-accent-pink/5 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Animated Badge Pill */}
        <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4.5 py-1.5 text-xs font-semibold tracking-wide text-white/80 backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.02)] transition-all duration-300 hover:border-white/25 hover:bg-white/[0.05]">
          <Sparkles size={13} className="text-accent-pink animate-pulse" />
          <span>REAL-TIME COGNITIVE INTELLIGENCE</span>
        </div>

        <div className="mx-auto mt-8 max-w-4xl text-center">
          
          {/* Main Title */}
          <h1 className="text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-8xl">
            Bridge the gap to
            <br />
            <span className="bg-gradient-to-r from-accent-purple via-[#a855f7] to-accent-pink bg-clip-text text-transparent">
              technical readiness.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg lg:text-xl font-light">
            Practice foundational programming concepts, SQL optimization, and OOP design under realistic constraints. Get clean, structural feedback without the anxiety.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              onClick={() => handleScroll("simulator")}
              className="group relative flex items-center gap-2.5 rounded-full bg-gradient-to-r from-accent-purple to-accent-pink px-7 py-3.5 text-sm font-bold text-white shadow-[0_4px_25px_rgba(139,92,246,0.3)] transition-all duration-300 hover:shadow-[0_4px_30px_rgba(139,92,246,0.5)] hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
            >
              Try the Simulator
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <button
              onClick={() => handleScroll("dashboard")}
              className="rounded-full border border-white/10 bg-white/[0.02] px-7 py-3.5 text-sm font-semibold text-white/90 backdrop-blur-sm transition-all duration-300 hover:bg-white/5 hover:border-white/20 active:scale-[0.98] cursor-pointer"
            >
              Explore Analytics
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;