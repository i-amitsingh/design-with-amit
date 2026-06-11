import { ArrowRight, CalendarDays } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const greetings = [
  "Hello",
  "Bonjour",
  "Hola",
  "नमस्ते",
  "Ciao",
  "Hallo",
  "ನಮಸ್ಕಾರ",
];

export function Hero() {
  const [greetingIndex, setGreetingIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setGreetingIndex((prevIndex) => (prevIndex + 1) % greetings.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-white relative overflow-hidden pt-32 md:pt-40 pb-20"
    >
      {/* Subtle dot grid background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: "30px 30px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center">

          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-100 bg-gray-50/50 mb-8 md:mb-10"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-medium uppercase tracking-widest text-gray-500">
              Available for new projects
            </span>
          </motion.div>

          {/* Greeting + Headline */}
          <div className="mb-6">
            <div className="h-10 md:h-14 overflow-hidden mb-3">
              <AnimatePresence mode="wait">
                <motion.p
                  key={greetings[greetingIndex]}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-2xl md:text-4xl font-light text-gray-400 tracking-tight"
                >
                  {greetings[greetingIndex]},
                </motion.p>
              </AnimatePresence>
            </div>

            <h1 className="text-5xl md:text-7xl font-semibold text-black leading-[1.05] tracking-tighter max-w-4xl mx-auto">
              I design websites and apps{" "}
              <span className="text-[#1e60ff]">people love to use.</span>
            </h1>
          </div>

          {/* Subheadline — short, client-focused */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-base md:text-lg text-gray-500 max-w-xl mb-4 font-light leading-relaxed"
          >
            UX & UI design for startups and growing businesses — from first
            wireframe to a product your users actually enjoy.
          </motion.p>

          {/* Trust line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-xs uppercase tracking-widest text-gray-400 mb-10"
          >
            Trusted by 5+ clients across web & mobile
          </motion.p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-20">
            {/* Primary CTA */}
            <a
              href="#projects"
              className="group relative px-10 py-4 text-black border border-black rounded-full overflow-hidden transition-all duration-500 ease-in-out active:scale-95 hover:border-[#1e60ff] hover:text-white flex items-center gap-3"
            >
              <span className="relative z-10 flex items-center gap-3 text-[10px] md:text-[11px] font-mono uppercase tracking-[0.2em]">
                See My Work
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1.5"
                />
              </span>
              <div className="absolute inset-0 bg-[#1e60ff] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
            </a>

            {/* Secondary CTA */}
            <a
              href="https://cal.com/iamit7245/15min"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-10 py-4 rounded-full bg-gray-50 hover:bg-gray-100 transition-colors duration-300 text-[10px] md:text-[11px] font-mono uppercase tracking-[0.2em] text-gray-700"
            >
              <CalendarDays size={13} />
              Book a Call
            </a>
          </div>

          {/* Stats */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-gray-100 pt-10">
            {[
              { label: "Experience", val: "1.5 Years" },
              { label: "Projects Delivered", val: "09" },
              { label: "Happy Clients", val: "05" },
            ].map((stat, i) => (
              <div
                key={i}
                className="py-6 md:py-0 text-center border-b md:border-b-0 md:border-r last:border-0 border-gray-100"
              >
                <p className="text-4xl font-semibold text-black tracking-tight">
                  {stat.val}
                </p>
                <p className="text-xs uppercase tracking-widest text-gray-400 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}