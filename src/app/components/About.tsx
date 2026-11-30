import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Amit from "@/assets/Profile_image.jpeg";

const EASE = [0.16, 1, 0.3, 1];

export function About() {
  return (
    <section id="about" className="relative py-20 md:py-28 overflow-hidden bg-white dark:bg-gray-950 transition-colors duration-300">
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Photo side */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <div className="relative w-full max-w-[290px]">

              {/* Photo card */}
              <div
                className="relative bg-white rounded-sm overflow-visible transition-transform duration-300 hover:rotate-0"
                style={{
                  transform: "rotate(-2deg)",
                  boxShadow: "0 12px 30px -5px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.08)",
                  padding: "10px 10px 48px 10px",
                }}
              >
                {/* Subtle pin */}
                <div
                  className="absolute left-1/2 z-30"
                  style={{ top: "-12px", transform: "translateX(-50%)" }}
                >
                  <div style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle at 36% 30%, #ff8a8a 0%, #e53e3e 40%, #9b2c2c 75%, #7b1f1f 100%)",
                    boxShadow: "0 3px 8px rgba(0,0,0,0.35)",
                    position: "relative",
                  }} />
                </div>

                {/* Photo */}
                <img
                  src={Amit}
                  alt="Amit Singh"
                  className="w-full object-cover object-top rounded-sm filter contrast-[1.02]"
                  style={{ height: "350px" }}
                />

                {/* Handwritten caption */}
                <div className="absolute bottom-0 inset-x-0 px-3 py-2.5 text-center">
                  <p className="handwrite text-lg font-bold text-gray-900 leading-tight">Amit Singh</p>
                  <p className="handwrite text-sm text-gray-500">Bengaluru, India</p>
                </div>
              </div>

              {/* Back card */}
              <div
                className="absolute inset-0 bg-white/90 dark:bg-gray-800 rounded-sm -z-10"
                style={{
                  transform: "rotate(2.5deg)",
                  boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
                  padding: "10px 10px 48px 10px",
                }}
              />
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="lg:col-span-7 order-2 lg:order-1"
          >
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1e60ff] dark:text-blue-400 mb-3 block">
              About Me
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white tracking-tight leading-tight mb-6">
              Product thinker who{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e60ff] to-purple-600 dark:from-blue-400 dark:to-purple-400">
                actually builds.
              </span>
            </h2>

            <div className="space-y-4 text-base text-gray-600 dark:text-gray-300 leading-relaxed font-normal mb-8">
              <p>
                I started out in design, learned to build what I designed in production code, and naturally grew into owning products end-to-end. Over the last two years, I’ve operated as a founding Technical Product Manager across high-stakes sports tech and medical IoT platforms.
              </p>
              <p>
                Right now, I lead product at <strong className="text-gray-900 dark:text-white font-medium">CRiQ</strong>, turning smartphone-recorded cricket sessions into Hawk-Eye-style 3D ball tracking and visual biomechanics. Previously at <strong className="text-gray-900 dark:text-white font-medium">Sophrosyne</strong>, I was the sole product owner bridging 5 clinical personas across hardware and software.
              </p>

              {/* 3 Quick Product Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/80 border border-gray-100 dark:border-gray-800">
                  <p className="text-xs font-mono font-bold text-[#1e60ff] dark:text-blue-400 mb-1">01 · PRODUCT</p>
                  <p className="text-xs text-gray-700 dark:text-gray-300 font-medium">Outcome PRDs, backlog grooming, and PostHog funnel analytics.</p>
                </div>
                <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/80 border border-gray-100 dark:border-gray-800">
                  <p className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 mb-1">02 · TECH</p>
                  <p className="text-xs text-gray-700 dark:text-gray-300 font-medium">API contracts, CV model tradeoffs, and production React.js code.</p>
                </div>
                <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/80 border border-gray-100 dark:border-gray-800">
                  <p className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400 mb-1">03 · DESIGN</p>
                  <p className="text-xs text-gray-700 dark:text-gray-300 font-medium">Accessible design systems, user interviews, and rapid prototypes.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://cal.com/iamit7245/15min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-black dark:bg-white text-white dark:text-black hover:bg-[#1e60ff] dark:hover:bg-[#1e60ff] dark:hover:text-white text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:scale-95 shadow-sm"
              >
                Schedule a Chat
                <ArrowUpRight size={14} />
              </a>

              <a
                href="#experience"
                className="inline-flex items-center gap-1 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
              >
                See Career Experience →
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
