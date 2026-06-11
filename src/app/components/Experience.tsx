import React from "react";
import { motion, Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import criciqLogo from "@/assets/criciq.png";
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
    title: "Design Consultant",
    company: "cricIQ",
    companyUrl: "https://play.google.com/store/apps/details?id=com.sportzengage.criciq&hl=en_IN",
    description:
      "Designed the full mobile app for cricIQ — a cricket performance tool for bowlers. Turned complex data like bowling speed, pitch maps, and 3D ball trajectory into screens that are easy to read and act on.",
    bullets: [
      "End-to-end mobile UX for bowler performance tracking",
      "Simplified data-heavy dashboards for non-technical users",
      "Designed pitchmap and 3D trajectory visualisation flows",
    ],
    logo: criciqLogo,
    accentColor: "#2196F3",
  },
  {
    title: "Product Designer",
    company: "Sophrosyne Technologies",
    companyUrl: "https://sophrosynetechnologies.com/",
    period: "Apr 2025 – Present",
    description:
      "Led design for a Remote Patient Monitoring app used by patients and doctors. Built the full product from scratch — research, flows, screens, and a design system — with a focus on users aged 40+ who aren't very familiar with technology.",
    bullets: [
      "Full UX for patient and doctor mobile + web apps",
      "User research and journey mapping from onboarding to health tracking",
      "Accessible design system in Figma built for a 40+ age group",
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
      "Designed two products — Saarthi (job hunting) and Elexis (AI interview prep) — for students entering the job market. Handled everything from wireframes to final UI, plus pitch decks and product documentation.",
    bullets: [
      "Mobile app and website design for two student-facing products",
      "Wireframes, prototypes, and high-fidelity UI in Figma",
      "Pitch decks and product docs for stakeholder presentations",
    ],
    logo: saarthiLogo,
    accentColor: "#D91F26",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 bg-white overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-[1300px] mx-auto px-6 lg:px-12 relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-mono uppercase tracking-widest text-[#1e60ff] mb-4"
            >
              Experience
            </motion.p>
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-semibold text-black tracking-tighter leading-none"
            >
              Where I've <span className="text-gray-400">worked</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-lg text-gray-500 max-w-xs font-light leading-relaxed"
          >
            Real projects, real users, real outcomes — across startups in
            health, sports, and career tech.
          </motion.p>
        </div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-5"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              style={{ "--accent": exp.accentColor } as React.CSSProperties}
              className="group relative bg-white border border-gray-100 rounded-[32px] p-8 md:p-12 hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.07)] transition-all duration-500 cursor-default"
            >
              <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-start">

                {/* Logo */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl overflow-hidden bg-white border border-gray-100 p-2.5 shadow-sm">
                    <img
                      src={exp.logo}
                      alt={exp.company}
                      className="w-full h-full object-contain group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 w-full">

                  {/* Top row — title + period */}
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-semibold text-black tracking-tight">
                        {exp.title}
                      </h3>

                      {/* Company name + external link */}
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mt-2 text-[var(--accent)] text-xs font-semibold uppercase tracking-[0.18em] hover:opacity-70 transition-opacity duration-200"
                      >
                        <span className="h-px w-5 bg-[var(--accent)] opacity-40" />
                        {exp.company}
                        <ArrowUpRight size={11} />
                      </a>
                    </div>

                    {exp.period && <span className="inline-flex items-center w-fit whitespace-nowrap text-[11px] font-semibold uppercase tracking-widest text-gray-500 bg-gray-50 border border-gray-200 px-4 py-2 rounded-full">
                      {exp.period}
                    </span>}
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-base md:text-lg font-light leading-relaxed mb-6 max-w-3xl">
                    {exp.description}
                  </p>

                  {/* Bullet highlights */}
                  <ul className="space-y-2">
                    {exp.bullets.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-[16px] text-gray-500">
                        <span
                          className="my-auto w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: exp.accentColor }}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom accent line on hover */}
              <div
                className="absolute bottom-0 left-10 right-10 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-full"
                style={{
                  backgroundImage: `linear-gradient(to right, transparent, ${exp.accentColor}66, transparent)`,
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}