import React from "react";
import { Sparkles, Terminal, Layers, Wrench, GraduationCap, Award } from "lucide-react";
import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

const productSkills = [
  "Product Strategy",
  "Roadmapping",
  "Backlog Prioritization",
  "PRDs & User Stories",
  "User Interviews",
  "PostHog Analytics",
  "Sprint Planning",
  "Agile / Scrum",
  "Go-To-Market",
];

const technicalSkills = [
  { name: "React.js", color: "#61DAFB" },
  { name: "Redux Toolkit", color: "#764ABC" },
  { name: "TypeScript", color: "#3178C6" },
  { name: "JavaScript", color: "#F7DF1E" },
  { name: "Node.js", color: "#68A063" },
  { name: "Express.js", color: "#FFFFFF" },
  { name: "MongoDB", color: "#47A248" },
  { name: "REST APIs", color: "#FF6C37" },
  { name: "Tailwind CSS", color: "#38BDF8" },
];

const designSkills = [
  "Figma",
  "Design Systems",
  "Interactive Prototyping",
  "Accessibility (WCAG)",
  "Wireframing",
  "Information Architecture",
  "Usability Testing",
];

const toolsList = [
  { name: "PostHog", category: "Analytics & Telemetry" },
  { name: "JIRA", category: "Sprint Tracking" },
  { name: "Notion", category: "PRDs & Specs" },
  { name: "Figma", category: "UI & Prototypes" },
  { name: "Postman", category: "API Testing" },
  { name: "GitHub", category: "Code Repositories" },
  { name: "Miro", category: "Flows & Whiteboarding" },
  { name: "SQL", category: "Data Queries" },
];

const processSteps = [
  {
    step: "01",
    title: "Discover",
    color: "#FEF08A",
    rotate: "-1.5deg",
    desc: "Talk to users first. Find out what's actually broken before touching Figma.",
  },
  {
    step: "02",
    title: "Define",
    color: "#FBCFE8",
    rotate: "1.2deg",
    desc: "Turn messy research into clear PRDs, user stories, and acceptance criteria.",
  },
  {
    step: "03",
    title: "Prototype",
    color: "#BAE6FD",
    rotate: "-1deg",
    desc: "Build clickable Figma prototypes to test assumptions early with real people.",
  },
  {
    step: "04",
    title: "Build & Ship",
    color: "#BBF7D0",
    rotate: "1.8deg",
    desc: "Ship clean React frontend code or partner with engineers on sprint handoff.",
  },
  {
    step: "05",
    title: "Measure",
    color: "#FED7AA",
    rotate: "-1.2deg",
    desc: "Track real adoption in PostHog, find where users drop off, and iterate fast.",
  },
];

export function SkillsTimeline() {
  return (
    <section id="skills" className="relative py-20 md:py-28 bg-white dark:bg-gray-950 overflow-hidden transition-colors duration-300">
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`, backgroundSize: "36px 36px" }}
      />

      <div className="max-w-5xl mx-auto px-5 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4"
        >
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1e60ff] dark:text-blue-400 mb-3 block">
              Toolbox
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white tracking-tight leading-none">
              Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e60ff] to-purple-600 dark:from-blue-400 dark:to-purple-400">Stack.</span>
            </h2>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs font-normal leading-relaxed">
            What I reach for day to day across product, code, and design.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 mb-16">

          {/* 01: Product */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.05, ease: EASE }}
            className="lg:col-span-6 rounded-2xl bg-gray-50 dark:bg-gray-900/80 border border-gray-200/80 dark:border-gray-800 p-6 sm:p-7 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-semibold text-[#1e60ff] dark:text-blue-400 uppercase tracking-wider">
                  01 · Product
                </span>
                <Sparkles size={15} className="text-[#1e60ff] dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-950 dark:text-white mb-2 tracking-tight">
                Product Management
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-5 leading-relaxed">
                Turning user problems into clear PRDs, prioritized backlogs, and measurable releases.
              </p>

              <div className="flex flex-wrap gap-1.5">
                {productSkills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200/80 dark:border-gray-700 shadow-2xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 02: Code */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="lg:col-span-6 rounded-2xl bg-[#0b0f19] border border-gray-800 p-6 sm:p-7 flex flex-col justify-between shadow-xl hover:shadow-2xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  <span className="ml-2 font-mono text-xs text-gray-400 uppercase tracking-wider">
                    02 · Code
                  </span>
                </div>
                <Terminal size={15} className="text-emerald-400" />
              </div>

              <h3 className="text-lg font-bold text-white mb-1.5 tracking-tight">
                I can build what I design
              </h3>
              <p className="text-xs text-gray-400 mb-5 font-mono">
                Production React.js and REST APIs ready to ship.
              </p>

              <div className="flex flex-wrap gap-1.5">
                {technicalSkills.map((tech, i) => (
                  <span
                    key={i}
                    className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10"
                    style={{ color: tech.color }}
                  >
                    &lt;{tech.name} /&gt;
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 03: Design */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
            className="lg:col-span-6 rounded-2xl bg-white dark:bg-gray-900/80 border border-gray-200/80 dark:border-gray-800 p-6 sm:p-7 shadow-2xs hover:shadow-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                03 · Design
              </span>
              <Layers size={15} className="text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-950 dark:text-white mb-1.5 tracking-tight">
              Design Systems & UX
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-5 leading-relaxed">
              Figma components mapped 1:1 to code with accessibility built in.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {designSkills.map((ds, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-purple-50/60 dark:bg-purple-950/40 text-purple-900 dark:text-purple-300 border border-purple-100 dark:border-purple-900/50"
                >
                  {ds}
                </span>
              ))}
            </div>
          </motion.div>

          {/* 04: Tools */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="lg:col-span-6 rounded-2xl bg-white dark:bg-gray-900/80 border border-gray-200/80 dark:border-gray-800 p-6 sm:p-7 shadow-2xs hover:shadow-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                04 · Tools
              </span>
              <Wrench size={15} className="text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-950 dark:text-white mb-1.5 tracking-tight">
              Daily Stack
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-5 leading-relaxed">
              Software I reach for on almost every sprint.
            </p>
            <div className="grid grid-cols-2 gap-2">
              {toolsList.map((tool, i) => (
                <div key={i} className="p-2 rounded-lg bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-gray-900 dark:text-white">{tool.name}</p>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400 line-clamp-1">{tool.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* ── PROCESS / 5 STEPS ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="border-t border-gray-100 dark:border-gray-800 pt-16 mb-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-mono font-semibold text-[#1e60ff] dark:text-blue-400 uppercase tracking-wider mb-2 block">
                Process
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-950 dark:text-white tracking-tight">
                How I work.
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-xs font-normal">
              A straightforward 5-stage loop from user interviews to production releases.
            </p>
          </div>

          {/* Sticky notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {processSteps.map((step, i) => (
              <div
                key={i}
                className="relative rounded-xl p-5 flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] hover:-translate-y-1 shadow-sm border border-black/5"
                style={{
                  backgroundColor: step.color,
                  transform: `rotate(${step.rotate})`,
                  minHeight: "180px",
                }}
              >
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-full bg-black/10 font-mono text-[10px] font-bold text-gray-900 mb-2.5">
                    {step.step}
                  </span>
                  <h4 className="font-bold text-gray-950 text-base leading-tight mb-1.5">
                    {step.title}
                  </h4>
                  <p className="text-xs text-gray-700 leading-relaxed font-normal">
                    {step.desc}
                  </p>
                </div>
                <div className="w-full h-1 rounded-full bg-black/10 mt-3" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── EDUCATION & COMMUNITY ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200/80 dark:border-gray-800 p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Education */}
            <div className="lg:col-span-7 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900/60 flex items-center justify-center shrink-0 text-[#1e60ff] dark:text-blue-400 font-bold font-mono text-sm shadow-xs">
                IIIT
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-semibold text-[#1e60ff] dark:text-blue-400 uppercase tracking-wider">
                    Education
                  </span>
                  <span className="text-gray-300 dark:text-gray-700">·</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">Class of 2021 – 2025</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-950 dark:text-white tracking-tight">
                  Indian Institute of Information Technology, Ranchi
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Institute of National Importance, Government of India
                </p>
              </div>
            </div>

            {/* Leadership */}
            <div className="lg:col-span-5 bg-white dark:bg-gray-800/80 rounded-xl p-4 sm:p-5 border border-gray-200/80 dark:border-gray-700 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award size={15} className="text-purple-600 dark:text-purple-400" />
                  <span className="text-xs font-mono font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                    Leadership & Community
                  </span>
                </div>
                <span className="text-[10px] font-mono text-gray-400 bg-gray-100 dark:bg-gray-900 px-2 py-0.5 rounded-full">
                  2023 – 2024
                </span>
              </div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-white leading-snug">
                Lead, Product Design & Management Wing
              </h4>
              <p className="text-xs text-purple-600 dark:text-purple-400 font-mono">
                House of Geeks · IIIT Ranchi
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                Mentored 100+ community members through 10+ hands-on product teardowns & UX workshops. Organized <strong className="text-gray-800 dark:text-gray-200">House of Hackers</strong> (200+ participants from 15+ colleges).
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
