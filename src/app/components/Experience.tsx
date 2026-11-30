import React from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import sophrosyneLogo from "@/assets/Sophrosyne.jpeg";
import saarthiLogo from "@/assets/Saarthi.jpeg";
import criqLogo from "@/assets/criq-logo.png";

const EASE = [0.16, 1, 0.3, 1];

interface SubRole {
  role: string;
  period: string;
  summary: string;
  bullets: string[];
}

interface ExperienceItem {
  company: string;
  companyUrl: string;
  logo: string;
  accentColor: string;
  overview: string;
  roles: SubRole[];
  tags: string[];
}

const experiences: ExperienceItem[] = [
  {
    company: "SportzEngage AI — CRiQ",
    companyUrl: "https://criq.ai/",
    logo: criqLogo,
    accentColor: "#7C3AED",
    overview:
      "AI sports-tech platform turning recorded cricket sessions into 3D ball-tracking and performance analytics.",
    tags: ["Computer Vision", "3D Replays", "Product Roadmap", "PostHog Analytics"],
    roles: [
      {
        role: "Technical Product Manager (Founding Team)",
        period: "Nov 2026 – Present · Bengaluru",
        summary:
          "Lead product strategy and end-to-end delivery across computer vision models, data pipelines, and consumer/academy mobile applications.",
        bullets: [
          "Own the product roadmap and backlog prioritization across players, coaches, and academies, translating commercial sports-tech goals into phased release sprints.",
          "Spearheaded 'Clips': Hawk-Eye-style 3D ball-trajectory replays that bring broadcast-grade visual telemetry to everyday smartphone-recorded net sessions.",
          "Conceived and shipped the 'Ball Data' suite: automated pitch maps, batter beehive charts, bowler release points, and ball speed radar, rendered with cinematic moving-camera 3D visualizations.",
          "Bridge business and engineering: author PRDs, user stories, acceptance criteria, and API contracts for computer vision engineers and mobile client developers.",
          "Instrumented PostHog event tracking and retention funnels to measure feature engagement; iterate with rapid hotfixes and sprint adjustments based on telemetry data.",
        ],
      },
    ],
  },
  {
    company: "Sophrosyne Technologies",
    companyUrl: "https://sophrosynetechnologies.com/",
    logo: sophrosyneLogo,
    accentColor: "#0D9488",
    overview:
      "Healthtech semiconductor startup pairing wearable health-monitoring sensor chips with a clinical Remote Patient Monitoring (RPM) platform.",
    tags: ["5 User Personas", "React.js & Redux", "Figma Design System", "Twilio & SendGrid"],
    roles: [
      {
        role: "Software Engineer (Product Owner)",
        period: "Nov 2025 – Oct 2026 · Bengaluru",
        summary:
          "Sole Product Owner across 5 distinct clinical personas while architecting and shipping the production frontend codebase.",
        bullets: [
          "Owned end-to-end platform strategy for 5 personas: Patients, Doctors, Nurses, Hospital Administrators, and Device Technicians.",
          "Shipped the complete production React.js and Redux web application from Figma design system directly into hospital clinical production.",
          "Engineered backend authentication and password-reset APIs; integrated SendGrid (email) and Twilio (SMS/OTP) for automated emergency alerts and clinical onboarding.",
        ],
      },
      {
        role: "Product Designer (Promoted from Intern)",
        period: "Nov 2024 – Oct 2025 · Bengaluru",
        summary:
          "Designed the web clinical portal and React Native patient app with accessibility-first patterns for elderly and clinical users.",
        bullets: [
          "Created the Figma design system from scratch, standardizing tokens, component states, and accessibility standards across every viewport.",
          "Translated complex physiological telemetry (ECG, SpO2, Heart Rate, Respiration) into clean, at-a-glance clinical views in close partnership with hardware engineers.",
          "Conducted qualitative interviews and usability tests with patients aged 40+ to remove friction from daily remote health reporting.",
        ],
      },
    ],
  },
  {
    company: "Saarthi",
    companyUrl: "https://student.joinsaarthi.com/",
    logo: saarthiLogo,
    accentColor: "#D91F26",
    overview:
      "Student career & job-matching platform built to simplify entry-level job discovery, skill matching, and application tracking.",
    tags: ["Student JobTech", "User Research", "Figma Prototypes", "Wireframing"],
    roles: [
      {
        role: "User Experience Designer",
        period: "Sep 2024 – Apr 2025 · Remote",
        summary:
          "Led 0-to-1 product design from early user discovery and wireframes to clickable prototypes ready for developer handoff.",
        bullets: [
          "Designed the Saarthi mobile app and web portal for student job discovery, smart matching, and application status tracking.",
          "Interviewed 30+ students and converted their feedback into streamlined profile onboarding and search filter architectures.",
          "Built interactive prototypes and pitch deck visual assets for early stakeholder and investor presentations.",
        ],
      },
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-20 md:py-28 bg-white dark:bg-gray-950 overflow-hidden transition-colors duration-300">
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
              Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white tracking-tight leading-tight">
              Where I’ve <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e60ff] to-purple-600 dark:from-blue-400 dark:to-purple-400">worked.</span>
            </h2>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs font-normal leading-relaxed">
            Early-stage teams where I joined before the product existed and helped build it from scratch.
          </p>
        </motion.div>

        {/* Experience Cards */}
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: EASE }}
              className="relative rounded-2xl overflow-hidden bg-white dark:bg-gray-900/80 border border-gray-200/80 dark:border-gray-800 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-lg dark:hover:border-gray-700"
              style={{
                boxShadow: `0 4px 20px ${exp.accentColor}06`,
              }}
            >
              {/* Left Color Accent Bar */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1.5"
                style={{ background: exp.accentColor }}
              />

              <div className="p-6 sm:p-8 pl-7 sm:pl-9">
                {/* Header: Logo, Company Name, External Link, Tags */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="w-12 h-12 rounded-xl overflow-hidden bg-white dark:bg-gray-800 p-2 shrink-0 border border-gray-100 dark:border-gray-700 shadow-2xs flex items-center justify-center"
                    >
                      <img src={exp.logo} alt={exp.company} className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white tracking-tight">
                          {exp.company}
                        </h3>
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors p-0.5"
                          title="Visit website"
                        >
                          <ArrowUpRight size={15} />
                        </a>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        {exp.overview}
                      </p>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5 self-start sm:self-auto">
                    {exp.tags.slice(0, 3).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-medium font-mono"
                        style={{
                          background: `${exp.accentColor}12`,
                          color: exp.accentColor,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Sub-Roles */}
                <div className="mt-5 space-y-6">
                  {exp.roles.map((role, rIdx) => (
                    <div key={rIdx} className="relative pl-5 sm:pl-7 border-l border-gray-200 dark:border-gray-800 ml-1">
                      {/* Timeline dot */}
                      <div
                        className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full ring-4 ring-white dark:ring-gray-900"
                        style={{ background: exp.accentColor }}
                      />

                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1.5">
                        <h4 className="text-base font-bold text-gray-900 dark:text-white">
                          {role.role}
                        </h4>
                        <span className="text-xs font-mono text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2.5 py-0.5 rounded-full w-fit">
                          {role.period}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mb-3 font-normal">
                        {role.summary}
                      </p>

                      {/* Bullets */}
                      <ul className="space-y-1.5">
                        {role.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                            <span
                              className="mt-1 flex items-center justify-center w-3 h-3 rounded-full shrink-0"
                              style={{ background: `${exp.accentColor}20`, color: exp.accentColor }}
                            >
                              <Check size={9} strokeWidth={3} />
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
