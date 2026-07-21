import React from "react";

const categories = [
  {
    title: "Design Skills",
    label: "SKILLS",
    desc: "What I actually do on a project",
    accent: "#1e60ff",
    chipBg: "#EFF6FF",
    chipText: "#1e40af",
    cardBg: "#f8faff",
    shadow: "0 8px 32px rgba(30,96,255,0.10)",
    items: ["User Research", "Wireframing", "Prototyping", "Design Systems", "Usability Testing", "Journey Mapping", "Information Architecture", "Empathy Mapping"],
    full: true,
  },
  {
    title: "Design Tools",
    label: "TOOLS",
    desc: "Software I open every day",
    accent: "#0D9488",
    chipBg: "#F0FDFA",
    chipText: "#0F766E",
    cardBg: "#f7fffe",
    shadow: "0 8px 32px rgba(13,148,136,0.10)",
    items: ["Figma", "Miro", "Whimsical", "Balsamiq", "Canva", "Notion"],
    full: false,
  },
  {
    title: "Dev & Code",
    label: "CODE",
    desc: "Can build what I design",
    accent: "#7C3AED",
    chipBg: "#F5F3FF",
    chipText: "#5b21b6",
    cardBg: "#faf8ff",
    shadow: "0 8px 32px rgba(124,58,237,0.10)",
    items: ["HTML", "CSS", "ReactJS", "Tailwind CSS", "JavaScript", "TypeScript", "GitHub"],
    full: false,
  },
];

const steps = [
  {
    label: "Phase 1",
    title: "Discover",
    color: "#FFE566",
    rotate: "-2.2deg",
    desc: "Talk to users, dig into the problem space. Figure out what's actually worth solving before touching Figma.",
  },
  {
    label: "Phase 2",
    title: "Define",
    color: "#FF9FC8",
    rotate: "1.5deg",
    desc: "Turn messy research into a clear brief — who the users are, what they struggle with, what success looks like.",
  },
  {
    label: "Phase 3",
    title: "Ideate",
    color: "#7DD8F8",
    rotate: "-1deg",
    desc: "Sketch flows and structures before touching pixels. Low-fi first so bad ideas can die fast.",
  },
  {
    label: "Phase 4",
    title: "Design",
    color: "#A8E6A0",
    rotate: "2deg",
    desc: "High-fidelity screens, a component library, and a prototype that feels like the real thing.",
  },
  {
    label: "Phase 5",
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
          <p className="text-base text-gray-500 max-w-xs font-light leading-relaxed">
            What I reach for on most projects, day to day.
          </p>
        </div>

        {/* Full-width Design Skills card */}
        {categories.filter(c => c.full).map((cat) => (
          <div
            key={cat.title}
            className="relative rounded-2xl p-7 md:p-10 mb-4 overflow-hidden"
            style={{ backgroundColor: cat.cardBg, boxShadow: cat.shadow, borderTop: `3px solid ${cat.accent}` }}
          >
            <span
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[80px] md:text-[110px] font-black leading-none select-none pointer-events-none"
              style={{ color: cat.accent, opacity: 0.05, letterSpacing: "-0.05em" }}
            >
              {cat.label}
            </span>

            <div className="mb-6 relative z-10">
              <h3 className="text-lg font-semibold text-black tracking-tight">{cat.title}</h3>
              <p className="text-xs text-gray-400 mt-0.5">{cat.desc}</p>
            </div>

            <div className="flex flex-wrap gap-2 relative z-10">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 rounded-full text-sm font-medium"
                  style={{ backgroundColor: cat.chipBg, color: cat.chipText }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}

        {/* Two-column: Tools + Dev */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-20 md:mb-24">
          {categories.filter(c => !c.full).map((cat) => (
            <div
              key={cat.title}
              className="relative rounded-2xl p-6 md:p-8 overflow-hidden"
              style={{ backgroundColor: cat.cardBg, boxShadow: cat.shadow, borderTop: `3px solid ${cat.accent}` }}
            >
              <span
                className="absolute right-3 bottom-3 text-[64px] font-black leading-none select-none pointer-events-none"
                style={{ color: cat.accent, opacity: 0.06, letterSpacing: "-0.05em" }}
              >
                {cat.label}
              </span>

              <div className="mb-5 relative z-10">
                <h3 className="text-base font-semibold text-black tracking-tight">{cat.title}</h3>
                <p className="text-xs text-gray-400 mt-0.5">{cat.desc}</p>
              </div>

              <div className="flex flex-wrap gap-2 relative z-10">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-full text-xs font-medium"
                    style={{ backgroundColor: cat.chipBg, color: cat.chipText }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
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
          <p className="text-base text-gray-500 max-w-xs font-light leading-relaxed">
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
              <div className="flex justify-end mb-4">
                <span
                  className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded"
                  style={{ backgroundColor: "rgba(0,0,0,0.10)", color: "rgba(0,0,0,0.55)" }}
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
                style={{ fontSize: "1.05rem", color: "rgba(0,0,0,0.65)" }}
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
