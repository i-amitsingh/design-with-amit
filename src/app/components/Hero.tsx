import { ArrowRight, CalendarDays, FileText } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ResumeModal } from "./ResumeModal";
import ProfileImg from "@/assets/Profile_image.jpeg";

const greetings = ["Hello", "Bonjour", "Hola", "नमस्ते", "Ciao", "Hallo", "ನಮಸ್ಕಾರ"];

const EASE = [0.16, 1, 0.3, 1];

export function Hero() {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setGreetingIndex((i) => (i + 1) % greetings.length);
        setVisible(true);
      }, 2600);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section
        id="home"
        className="min-h-[85vh] sm:min-h-screen flex items-center justify-center bg-white dark:bg-gray-950 relative overflow-hidden pt-28 md:pt-36 pb-20 transition-colors duration-300"
      >
        {/* Subtle dot matrix background */}
        <div
          className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06] pointer-events-none"
          style={{ backgroundImage: `radial-gradient(currentColor 1.2px, transparent 1.2px)`, backgroundSize: "32px 32px" }}
        />

        <div className="max-w-3xl mx-auto px-5 lg:px-8 relative z-10 w-full">
          <div className="flex flex-col items-center text-center">

            {/* Avatar & Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-gray-50/90 dark:bg-gray-900/90 border border-gray-200/80 dark:border-gray-800 shadow-2xs mb-5"
            >
              <div className="relative w-7 h-7 rounded-full overflow-hidden ring-1.5 ring-[#1e60ff]/30 shrink-0">
                <img src={ProfileImg} alt="Amit Singh" className="w-full h-full object-cover object-top" />
                <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 ring-1 ring-white dark:ring-gray-900" />
              </div>
              <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                Amit Singh <span className="text-gray-400 dark:text-gray-500">·</span> Technical Product Manager
              </span>
              <span className="inline-flex items-center gap-1.5 pl-2 border-l border-gray-200 dark:border-gray-800 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Available for roles
              </span>
            </motion.div>

            {/* Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
              className="h-8 overflow-hidden mb-3 flex items-center justify-center"
            >
              <p
                className="text-base sm:text-lg font-light text-gray-400 dark:text-gray-500 tracking-tight transition-opacity duration-300"
                style={{ opacity: visible ? 1 : 0 }}
              >
                {greetings[greetingIndex]}, I'm Amit Singh.
              </p>
            </motion.div>

            {/* Human, Punchy Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-950 dark:text-white leading-[1.1] tracking-tight max-w-2xl mx-auto mb-6"
            >
              I build products at the intersection of{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e60ff] via-indigo-500 to-purple-600 dark:from-blue-400 dark:via-indigo-300 dark:to-purple-400">
                product, design, and code.
              </span>
            </motion.h1>

            {/* Human, grounded subtext */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
              className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-xl mb-10 font-normal leading-relaxed"
            >
              Technical Product Manager based in Bengaluru. Currently leading product at <a href="https://criq.ai" target="_blank" rel="noreferrer" className="text-gray-900 dark:text-white font-semibold underline decoration-gray-300 dark:decoration-gray-700 underline-offset-4 hover:decoration-[#1e60ff]">CRiQ</a> (AI sports analytics, 3D ball tracking & telemetry). Previously built and shipped clinical platforms at Sophrosyne across 5 user personas.
            </motion.p>

            {/* Minimal CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
              className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto"
            >
              <a
                href="#projects"
                className="w-full sm:w-auto px-6 py-3 bg-gray-950 dark:bg-white text-white dark:text-gray-950 rounded-full hover:bg-[#1e60ff] dark:hover:bg-[#1e60ff] dark:hover:text-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2 font-medium text-sm shadow-sm"
              >
                Selected Work
                <ArrowRight size={14} />
              </a>

              <button
                onClick={() => setIsResumeOpen(true)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-200 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 text-sm font-medium cursor-pointer shadow-2xs"
              >
                <FileText size={14} className="text-[#1e60ff] dark:text-blue-400" />
                Resume (PDF)
              </button>

              <a
                href="https://cal.com/iamit7245/15min"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 text-gray-700 dark:text-gray-300 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 text-sm font-medium"
              >
                <CalendarDays size={14} />
                Book 15m Chat
              </a>
            </motion.div>

          </div>
        </div>
      </section>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  );
}
