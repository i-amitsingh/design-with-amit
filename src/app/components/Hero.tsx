import { ArrowRight, CalendarDays, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

const greetings = ["Hello", "Bonjour", "Hola", "नमस्ते", "Ciao", "Hallo", "ನಮಸ್ಕಾರ"];

export function Hero() {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setGreetingIndex((i) => (i + 1) % greetings.length);
        setVisible(true);
      }, 200);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-white relative overflow-hidden pt-28 md:pt-36 pb-16"
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, backgroundSize: "30px 30px" }}
      />

      <div className="max-w-5xl mx-auto px-5 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center">

          {/* Availability badge */}
          <a
            href="#projects"
            className="group inline-flex items-center gap-3 px-6 py-3 rounded-full border-2 border-[#1e60ff] bg-white mb-10 transition-all duration-300 hover:bg-[#1e60ff] hover:shadow-[0_0_32px_rgba(30,96,255,0.35)]"
            style={{ boxShadow: "0 0 20px rgba(30,96,255,0.15)" }}
          >
            <span className="relative flex items-center justify-center w-2.5 h-2.5">
              <span className="absolute w-2.5 h-2.5 rounded-full bg-[#1e60ff] animate-ping opacity-50" />
              <span className="w-2 h-2 rounded-full bg-[#1e60ff]" />
            </span>
            <span className="text-base text-[#1e60ff] font-medium group-hover:text-white transition-colors duration-300">
              Open to new projects
            </span>
            <ChevronDown size={15} className="text-[#1e60ff] group-hover:text-white transition-colors duration-300 group-hover:translate-y-0.5 transition-transform" />
          </a>

          {/* Greeting */}
          <div className="h-9 md:h-12 overflow-hidden mb-4 flex items-center justify-center">
            <p
              className="text-xl md:text-3xl font-light text-gray-400 tracking-tight transition-opacity duration-200"
              style={{ opacity: visible ? 1 : 0 }}
            >
              {greetings[greetingIndex]},
            </p>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-semibold text-black leading-[1.05] tracking-tighter max-w-3xl mx-auto mb-6">
            I design products{" "}
            <span className="text-[#1e60ff]">people actually want to use.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-500 max-w-lg mb-10 font-light leading-relaxed">
            I work with startups and small teams to turn rough ideas into clean,
            usable products - from the first sketch to a finished design ready
            for development.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-3 mb-16">
            <a
              href="#projects"
              className="group relative w-full sm:w-auto px-7 py-3 text-black border border-black rounded-full overflow-hidden transition-all duration-300 active:scale-95 hover:border-[#1e60ff] hover:text-white flex items-center justify-center gap-2.5"
            >
              <span className="relative z-10 flex items-center gap-2 text-base">
                See My Work
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-[#1e60ff] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
            </a>

            <a
              href="https://cal.com/iamit7245/15min"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-gray-50 hover:bg-gray-100 transition-colors duration-200 text-base text-gray-700"
            >
              <CalendarDays size={14} />
              Book a Call
            </a>
          </div>

          {/* Stats */}
          <div className="w-full grid grid-cols-2 gap-0 border-t border-gray-100 pt-8">
            {[
              { label: "Years of experience", val: "1.5+" },
              { label: "Projects shipped", val: "9" },
            ].map((stat, i) => (
              <div key={i} className="py-4 text-center border-r last:border-r-0 border-gray-100">
                <p className="text-3xl md:text-4xl font-semibold text-black tracking-tight">{stat.val}</p>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
