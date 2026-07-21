import React from "react";

const designSkills = [
  "User Research", "Wireframing", "Prototyping", "Design Systems",
  "Usability Testing", "Journey Mapping", "Information Architecture", "Empathy Mapping",
];

const chipRotations = ["-2.2deg", "1.5deg", "-1deg", "2.2deg", "-1.5deg", "1.1deg", "-2deg", "0.8deg"];

const designTools = [
  { name: "Figma", icon: "https://img.icons8.com/color/48/figma.png", bg: "#FAF5FF" },
  { name: "Miro", icon: "https://imgs.search.brave.com/2Q51IKKIGUuyHlrkPC_VMcdfAHQYYqm5fvRjXPCzb_Q/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/YnJhbmRmZXRjaC5p/by9pZEFuRFRGYXBZ/L3cvNDAwL2gvNDAw/L3RoZW1lL2Rhcmsv/aWNvbi5wbmc_Yz0x/YnhpZDY0TXVwN2Fj/emV3U0FZTVgmdD0x/NzUxMzcyOTAzOTY0", bg: "#FFFBEB" },
  { name: "Notion", icon: "https://img.icons8.com/color/48/notion.png", bg: "#F5F5F5" },
  { name: "Canva", icon: "https://img.icons8.com/color/48/canva.png", bg: "#ECFEFF" },
  { name: "Whimsical", icon: "https://whimsical.com/_astro/logo@110x20.NZ0Q0oGO.svg", bg: "#F3EEFF" },
  { name: "Balsamiq", icon: "https://balsamiq.com/assets/logo.svg", bg: "#FFF2EE" },
];

const devSkills = [
  { name: "HTML", color: "#E34F26" },
  { name: "CSS", color: "#264de4" },
  { name: "React", color: "#61DAFB" },
  { name: "Tailwind", color: "#38BDF8" },
  { name: "JavaScript", color: "#F7DF1E" },
  { name: "TypeScript", color: "#3178C6" },
  { name: "GitHub", color: "#aaa" },
];

const steps = [
  {
    label: "1",
    title: "Discover",
    color: "#FFE566",
    rotate: "-2.2deg",
    desc: "Talk to users, dig into the problem space. Figure out what's actually worth solving before touching Figma.",
  },
  {
    label: "2",
    title: "Define",
    color: "#FF9FC8",
    rotate: "1.5deg",
    desc: "Turn messy research into a clear brief — who the users are, what they struggle with, what success looks like.",
  },
  {
    label: "3",
    title: "Ideate",
    color: "#7DD8F8",
    rotate: "-1deg",
    desc: "Sketch flows and structures before touching pixels. Low-fi first so bad ideas can die fast.",
  },
  {
    label: "4",
    title: "Design",
    color: "#A8E6A0",
    rotate: "2deg",
    desc: "High-fidelity screens, a component library, and a prototype that feels like the real thing.",
  },
  {
    label: "5",
    title: "Test & Ship",
    color: "#FFB366",
    rotate: "-1.5deg",
    desc: "Real users, real feedback. Fix what's broken. Hand off clean specs developers can actually use.",
  },
];

export function SkillsTimeline() {
  return (
    <section id="skills" className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, backgroundSize: "40px 40px" }}
      />

      <div className="max-w-6xl mx-auto px-5 lg:px-8 relative z-10">

        {/* ── SKILLS ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-12 gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#1e60ff] mb-3">Skills & Tools</p>
            <h2 className="text-4xl md:text-6xl font-semibold text-black tracking-tighter leading-none">
              My <span className="text-gray-400">Toolbox</span>
            </h2>
          </div>
          <p className="text-lg text-gray-500 max-w-xs font-light leading-relaxed">
            What I reach for on most projects, day to day.
          </p>
        </div>

        {/* ── BENTO GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-20 md:mb-24">

          {/* ── Design Skills — large left card (notebook style) ── */}
          <div
            className="lg:col-span-3 relative rounded-2xl overflow-hidden"
            style={{
              background: "#fafaf8",
              border: "1px solid #e8e8e4",
              boxShadow: "0 8px 40px rgba(0,0,0,0.06)",
            }}
          >
            {/* Ruled notebook lines */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: "repeating-linear-gradient(transparent, transparent 31px, #e8e4d9 31px, #e8e4d9 32px)",
                backgroundPositionY: "52px",
                opacity: 0.5,
              }}
            />
            {/* Left margin line */}
            <div className="absolute left-12 top-0 bottom-0 w-px pointer-events-none" style={{ background: "#f0a0a0", opacity: 0.35 }} />

            <div className="relative z-10 p-8 px-16 md:p-10 md:px-16">
              {/* Header */}
              <div className="flex items-start justify-between mb-8">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[#1e60ff] mb-1">01 · Design Skills</p>
                  <h3 className="text-xl font-semibold text-black tracking-tight">What I do on a project</h3>
                </div>
                {/* Pencil icon */}
                <span className="text-2xl opacity-60 select-none">✏️</span>
              </div>

              {/* Scattered chips */}
              <div className="flex flex-wrap gap-3">
                {designSkills.map((skill, i) => (
                  <span
                    key={skill}
                    className="inline-block px-4 py-2 rounded-full text-sm font-medium bg-white text-[#1e3a8a] border border-blue-100"
                    style={{
                      transform: `rotate(${chipRotations[i % chipRotations.length]})`,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04)",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Footer note */}
              <p className="handwrite text-gray-400 mt-8 text-base" style={{ fontSize: "1rem" }}>
                — things I've shipped, not just studied
              </p>
            </div>
          </div>

          {/* Right column — Tools + Dev stacked */}
          <div className="lg:col-span-2 flex flex-col gap-4">

            {/* ── Design Tools — dark card ── */}
            <div
              className="relative rounded-2xl overflow-hidden flex-1"
              style={{ background: "#111217", boxShadow: "0 8px 40px rgba(0,0,0,0.18)" }}
            >
              {/* Subtle noise texture overlay */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "12px 12px" }} />

              <div className="relative z-10 p-6 md:p-8">
                <div className="mb-6">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[#0D9488] mb-1">02 · Design Tools</p>
                  <h3 className="text-lg font-semibold text-white tracking-tight">Software I open every day</h3>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {designTools.map((tool) => (
                    <div
                      key={tool.name}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5"
                      style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      {/* Brand icon */}
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: tool.bg }}
                      >
                        <img src={tool.icon} alt={tool.name} className="w-5 h-5 object-contain" />
                      </div>
                      <span className="text-sm text-gray-300 font-medium">{tool.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Dev & Code — terminal card ── */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ background: "#0f172a", boxShadow: "0 8px 40px rgba(0,0,0,0.18)" }}
            >
              <div className="relative z-10 p-6 md:p-8">
                {/* Terminal top bar */}
                <div className="flex items-center gap-1.5 mb-5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 opacity-80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 opacity-80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 opacity-80" />
                  <span className="ml-3 text-[10px] font-mono text-gray-500 uppercase tracking-widest">03 · Dev & Code</span>
                </div>

                {/* Terminal prompt line */}
                <p className="font-mono text-md text-gray-500 mb-4">
                  <span className="text-[#7C3AED]">~ </span>
                  <span className="text-green-400">I</span>
                  <span className="text-gray-600">: </span>
                  <span className="text-blue-400">can build what I design</span>
                </p>

                {/* Skill tokens */}
                <div className="flex flex-wrap gap-2">
                  {devSkills.map((skill) => (
                    <span
                      key={skill.name}
                      className="font-mono text-xs px-3 py-1.5 rounded-md"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        color: skill.color,
                        border: `1px solid ${skill.color}22`,
                      }}
                    >
                      {"<"}{skill.name}{"/>"}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="border-t border-gray-100 mb-20 md:mb-24" />

        {/* ── PROCESS ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#1e60ff] mb-3">Process</p>
            <h2 className="text-4xl md:text-6xl font-semibold text-black tracking-tighter leading-none">
              How I <span className="text-gray-400">work</span>
            </h2>
          </div>
          <p className="text-lg text-gray-500 max-w-xs font-light leading-relaxed">
            Most projects run 4 weeks. Here's what happens in each one.
          </p>
        </div>

        {/* Sticky notes — Post-it style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-3 pb-6">
          {steps.map((step, i) => (
            <div
              key={i}
              className="sticky-note relative flex flex-col"
              style={{
                backgroundColor: step.color,
                transform: `rotate(${step.rotate})`,
                padding: "20px 18px 28px 18px",
                minHeight: "220px",
              }}
            >
              {/* Label tag — top right */}
              <div className="flex justify-start mb-4">
                <span
                  className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded-full"
                  style={{ backgroundColor: "rgba(0,0,0,0.16)", color: "rgba(0,0,0,0.72)" }}
                >
                  {step.label}
                </span>
              </div>

              {/* Title — Caveat handwrite font */}
              <h3
                className="handwrite font-bold leading-tight mb-3 flex-shrink-0"
                style={{ fontSize: "2rem", color: "#1a1a1a", lineHeight: 1.1 }}
              >
                {step.title}
              </h3>

              {/* Description — Caveat for handwritten feel */}
              <p
                className="handwrite flex-1 leading-snug"
                style={{ fontSize: "1.2rem", color: "rgba(0,0,0,0.65)" }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
