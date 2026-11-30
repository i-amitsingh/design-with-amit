import React from "react";
import { Mic2, Radio } from "lucide-react";
import { motion } from "framer-motion";
import amiyaImg from "@/assets/AmiyaSession.webp";
import anuragImg from "@/assets/Anurag.webp";
import shubhamImg from "@/assets/shubham.webp";
import nickImg from "@/assets/Nick k.webp";

const EASE = [0.16, 1, 0.3, 1];

const events = [
  {
    title: "Navigating UX Design",
    speaker: "Amiya Chaturvedi",
    role: "UX Designer",
    description: "Balancing user needs with real business constraints — practical frameworks from shipping production features daily.",
    image: amiyaImg,
    tag: "Design Strategy",
    tagColor: "#1e60ff",
    number: "01",
    rotate: "-1.5deg",
  },
  {
    title: "Unlock the Frontend",
    speaker: "Anurag Singh",
    role: "Frontend Engineer",
    description: "Component architecture, API contracts, and minimizing friction between designers and frontend squads.",
    image: anuragImg,
    tag: "Engineering",
    tagColor: "#0D9488",
    number: "02",
    rotate: "1.2deg",
  },
  {
    title: "Talk about Design",
    speaker: "Shubham",
    role: "CEO, Design Talk",
    description: "Design systems, creative processes, and building a high-conviction product voice as an early-career PM.",
    image: shubhamImg,
    tag: "Product Voice",
    tagColor: "#7C3AED",
    number: "03",
    rotate: "-1deg",
  },
  {
    title: "Research on UX",
    speaker: "Nicholas K. Osei",
    role: "Startup Partner, Microsoft",
    description: "Conducting user discovery that actively shifts product roadmaps rather than just validating existing biases.",
    image: nickImg,
    tag: "User Discovery",
    tagColor: "#D97706",
    number: "04",
    rotate: "1.5deg",
  },
];

export function Events() {
  return (
    <section id="events" className="relative py-20 md:py-28 bg-gray-50 dark:bg-gray-950/80 overflow-hidden transition-colors duration-300">
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`, backgroundSize: "40px 40px" }}
      />

      <div className="max-w-6xl mx-auto px-5 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/60 text-xs font-semibold text-[#1e60ff] dark:text-blue-400 uppercase tracking-wider mb-3">
              <Radio size={13} />
              Community Knowledge
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-950 dark:text-white tracking-tight leading-none">
              Sessions I’ve <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e60ff] to-purple-600 dark:from-blue-400 dark:to-purple-400">Organized</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-xs font-normal leading-relaxed">
            Community conversations where practitioners share raw learnings and practical frameworks.
          </p>
        </motion.div>

        {/* Single-row ticket grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 pb-4">
          {events.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
              className="relative flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-xl hover:-translate-y-1.5"
              style={{
                transform: `rotate(${event.rotate})`,
                transformOrigin: "center bottom",
              }}
            >
              {/* Top accent strip */}
              <div className="w-full h-1.5 shrink-0" style={{ background: event.tagColor }} />

              {/* Image */}
              <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Number watermark */}
                <div
                  className="absolute bottom-2 right-3 font-mono font-bold leading-none select-none text-white/20 text-3xl"
                >
                  {event.number}
                </div>
              </div>

              {/* Perforation */}
              <div className="relative flex items-center h-5 px-4 bg-white dark:bg-gray-900">
                <div
                  className="w-full border-t-2 border-dashed border-gray-200 dark:border-gray-700"
                />
                <div className="absolute -left-3 w-6 h-6 rounded-full bg-gray-50 dark:bg-gray-950" />
                <div className="absolute -right-3 w-6 h-6 rounded-full bg-gray-50 dark:bg-gray-950" />
              </div>

              {/* Ticket body */}
              <div className="flex flex-col flex-1 p-4 pb-5 bg-white dark:bg-gray-900">
                <h4 className="text-base font-bold text-gray-900 dark:text-white tracking-tight leading-snug mb-2">
                  {event.title}
                </h4>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-normal leading-relaxed flex-1 mb-4 line-clamp-3">
                  {event.description}
                </p>

                {/* Speaker badge */}
                <div
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl mt-auto bg-gray-50 dark:bg-gray-800/80 border border-gray-100 dark:border-gray-700"
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: event.tagColor }}
                  >
                    <Mic2 size={11} color="white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-gray-900 dark:text-white leading-none truncate">{event.speaker}</p>
                    <p className="text-[10px] mt-0.5 truncate font-medium" style={{ color: event.tagColor }}>{event.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
