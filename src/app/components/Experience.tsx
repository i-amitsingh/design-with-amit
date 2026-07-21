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
          <p className="text-base text-gray-500 max-w-xs font-light leading-relaxed">
            Both roles were early-stage - I joined before the product existed and built it from scratch.
          </p>
        </div>

        <div className="space-y-4">
          {experiences.map((exp, index) => (
            <div
              key={index}
              style={{ "--accent": exp.accentColor } as React.CSSProperties}
              className="relative bg-white border border-gray-100 rounded-2xl p-6 md:p-10"
            >
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">

                <div className="shrink-0">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl overflow-hidden bg-white border border-gray-100 p-2 shadow-sm">
                    <img src={exp.logo} alt={exp.company} className="w-full h-full object-contain" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-semibold text-black tracking-tight">{exp.title}</h3>
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mt-1 text-xs font-semibold uppercase tracking-[0.15em] hover:opacity-70 transition-opacity duration-200"
                        style={{ color: exp.accentColor }}
                      >
                        <span className="h-px w-4 opacity-40" style={{ backgroundColor: exp.accentColor }} />
                        {exp.company}
                        <ArrowUpRight size={10} />
                      </a>
                    </div>
                    {exp.period && (
                      <span className="inline-flex items-center w-fit whitespace-nowrap text-[10px] font-semibold uppercase tracking-widest text-gray-500 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-full">
                        {exp.period}
                      </span>
                    )}
                  </div>

                  <p className="text-gray-600 text-base font-light leading-relaxed mb-4 max-w-2xl">
                    {exp.description}
                  </p>

                  <ul className="space-y-2">
                    {exp.bullets.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-500">
                        <span className="mt-[7px] w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: exp.accentColor }} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
