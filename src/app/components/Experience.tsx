import React from "react";
import { ArrowUpRight } from "lucide-react";
import sophrosyneLogo from "@/assets/Sophrosyne.jpeg";
import saarthiLogo from "@/assets/Saarthi.jpeg";

interface ExperienceItem {
  title: string;
  company: string;
  companyUrl: string;
  period?: string;
  description: string;
  bullets: string[];
  logo: string;
  accentColor: string;
  bgTint: string;
}

const experiences: ExperienceItem[] = [
  {
    title: "Product Designer",
    company: "Sophrosyne Technologies",
    companyUrl: "https://sophrosynetechnologies.com/",
    period: "Apr 2025 – Present",
    description:
      "Designing a Remote Patient Monitoring platform from the ground up. The product is used by patients and doctors to track health remotely - ECG, hr, spo2, respiration, activities, and more. I own the full design process here.",
    bullets: [
      "Designed the patient mobile app, doctor web dashboard, and hospital admin portal from scratch",
      "Ran user interviews and journey mapping sessions with patients aged 40+",
      "Built a complete design system in Figma focused on accessibility and large touch targets",
    ],
    logo: sophrosyneLogo,
    accentColor: "#3ED0BB",
    bgTint: "#3ED0BB0A",
  },
  {
    title: "UX Designer",
    company: "Saarthi",
    companyUrl: "https://student.joinsaarthi.com/",
    period: "Sep 2024 – Mar 2025",
    description:
      "Worked on Saarthi - a job-hunting platform built for students entering the workforce. Designed the mobile app and website from scratch, covering everything from early wireframes to final UI ready for handoff.",
    bullets: [
      "Designed the Saarthi mobile app and website for job discovery and applications",
      "Created the interactive website and user journey flows for new users",
      "Produced wireframes, interactive prototypes, and high-fidelity screens in Figma",
      "Built pitch decks and product documentation for investor and stakeholder meetings",
    ],
    logo: saarthiLogo,
    accentColor: "#D91F26",
    bgTint: "#D91F260A",
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, backgroundSize: "40px 40px" }}
      />

      <div className="max-w-6xl mx-auto px-5 lg:px-8 relative z-10">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14 gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#1e60ff] mb-3">Experience</p>
            <h2 className="text-4xl md:text-6xl font-semibold text-black tracking-tighter leading-none">
              Where I've <span className="text-gray-400">worked</span>
            </h2>
          </div>
          <p className="text-lg text-gray-500 max-w-xs font-light leading-relaxed">
            Both roles were early-stage — I joined before the product existed and built it from scratch.
          </p>
        </div>

        <div className="space-y-5">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative rounded-2xl overflow-hidden"
              style={{ background: exp.bgTint, border: `1px solid ${exp.accentColor}22` }}
            >
              {/* Left accent strip */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1.5"
                style={{ background: exp.accentColor }}
              />

              {/* Watermark logo */}
              <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none select-none hidden md:block">
                <img src={exp.logo} alt="" className="w-28 h-28 object-contain opacity-[0.06]" />
              </div>

              {/* Ruled lines background */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: "repeating-linear-gradient(transparent, transparent 27px, rgba(0,0,0,0.03) 27px, rgba(0,0,0,0.03) 28px)",
                  backgroundPositionY: "40px",
                }}
              />

              <div className="relative z-10 p-6 md:p-10 pl-8 md:pl-12">

                {/* Top row: logo + title + period */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-4">
                    {/* Logo badge */}
                    <div
                      className="w-12 h-12 rounded-xl overflow-hidden bg-white shrink-0 p-1.5"
                      style={{ boxShadow: `0 2px 12px ${exp.accentColor}30`, border: `1px solid ${exp.accentColor}20` }}
                    >
                      <img src={exp.logo} alt={exp.company} className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-semibold text-black tracking-tight">{exp.title}</h3>
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 mt-0.5 text-xs font-semibold uppercase tracking-[0.15em] hover:opacity-70 transition-opacity"
                        style={{ color: exp.accentColor }}
                      >
                        {exp.company}
                        <ArrowUpRight size={10} />
                      </a>
                    </div>
                  </div>

                  {/* Period — styled as a sticker badge */}
                  {exp.period && (
                    <div
                      className="flex w-fit items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase shrink-0"
                      style={{
                        background: "white",
                        color: exp.accentColor,
                        border: `1.5px solid ${exp.accentColor}40`,
                        boxShadow: `0 2px 8px ${exp.accentColor}20`,
                        transform: "rotate(-0.8deg)",
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full animate-pulse"
                        style={{ background: exp.accentColor }}
                      />
                      {exp.period}
                    </div>
                  )}
                </div>

                {/* Description */}
                <p className="text-gray-600 text-base font-light leading-relaxed mb-5 max-w-2xl">
                  {exp.description}
                </p>

                {/* Bullets with handwritten checkmarks */}
                <ul className="space-y-2.5">
                  {exp.bullets.map((point, i) => (
                    <li key={i} className="flex items-start gap-3 text-base text-gray-500">
                      <span
                        className="handwrite font-bold text-lg leading-none mt-0.5 shrink-0"
                        style={{ color: exp.accentColor }}
                      >
                        ✓
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
