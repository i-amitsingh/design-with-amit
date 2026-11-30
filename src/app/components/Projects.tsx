import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import booklyThumbnail from "@/assets/booklyThumbnail.png";
import sehatsetuThumbnail from "@/assets/sehatSetuThumbnail.png";

const EASE = [0.16, 1, 0.3, 1];

interface Project {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  category: string;
  image: string;
  link: string;
  accentColor: string;
  tools: string[];
  highlights: string[];
}

export const projects: Project[] = [
  {
    id: "Bookly",
    title: "Bookly",
    tagline: "Helping people build a daily reading habit without pressure",
    summary:
      "Many people want to read more but struggle to stay consistent. Designed Bookly to fit micro-reading into short everyday moments — low pressure, no clutter, just progress.",
    category: "Mobile App · Case Study",
    image: booklyThumbnail,
    link: "https://www.notion.so/Bookly-UX-Case-Study-3526a88bfb9580e2a3aace7fa75a5f7a?source=copy_link",
    accentColor: "#1e60ff",
    tools: ["User Research", "Wireframing", "Figma", "Interactive Prototyping"],
    highlights: [
      "Conducted 25+ qualitative user interviews to identify why habit-building apps fail.",
      "Designed frictionless daily check-ins and non-punitive progress visualization.",
      "Built complete high-fidelity interactive prototype in Figma.",
    ],
  },
  {
    id: "SehatSetu",
    title: "SehatSetu",
    tagline: "One organized place for your family's health records",
    summary:
      "Medical records in India are scattered across paper files, WhatsApp photos, and hospital portals. Designed a centralized vault so families can store, find, and share records in seconds.",
    category: "HealthTech · Case Study",
    image: sehatsetuThumbnail,
    link: "https://mini-snowshoe-f7b.notion.site/SehatSetu-Health-Records-Management-App-2ba6a88bfb95809b9296ecafc610af12",
    accentColor: "#0284C7",
    tools: ["Information Architecture", "Figma Prototypes", "User Interviews", "Accessibility"],
    highlights: [
      "Designed secure emergency share links and QR profiles for rapid hospital admissions.",
      "Created high-contrast, large-touch-target layouts tailored for elderly family members.",
      "Structured categorized document vaults (prescriptions, lab tests, scans, discharge summaries).",
    ],
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: EASE }}
      className="relative w-full rounded-2xl overflow-hidden bg-white dark:bg-gray-900/80 border border-gray-200/80 dark:border-gray-800 p-6 sm:p-8 lg:p-10 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-xl dark:hover:border-gray-700 group"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">

        {/* Text Details */}
        <div className={`lg:col-span-7 flex flex-col justify-center ${!isEven ? "lg:order-2" : ""}`}>
          <div className="flex items-center gap-2 mb-2.5">
            <span
              className="text-xs font-mono font-medium uppercase tracking-wider px-2.5 py-0.5 rounded-full"
              style={{
                backgroundColor: `${project.accentColor}12`,
                color: project.accentColor,
              }}
            >
              {project.category}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-gray-950 dark:text-white mb-1.5 tracking-tight">
            {project.title}
          </h3>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            {project.tagline}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-normal mb-4">
            {project.summary}
          </p>

          {/* Key Product Highlights */}
          <ul className="space-y-1.5 mb-5">
            {project.highlights.map((highlight, hIdx) => (
              <li key={hIdx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                <span
                  className="mt-1 w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: project.accentColor }}
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          {/* Tool Chips */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tools.map((tool, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 font-mono"
              >
                {tool}
              </span>
            ))}
          </div>

          {/* Link Action */}
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-black dark:text-white hover:text-[#1e60ff] dark:hover:text-blue-400 transition-colors w-fit group-hover:translate-x-0.5 duration-150"
          >
            <span>Read Case Study</span>
            <ArrowUpRight size={14} className="text-[#1e60ff] dark:text-blue-400" />
          </a>
        </div>

        {/* Visual Preview */}
        <div className={`lg:col-span-5 flex items-center justify-center ${!isEven ? "lg:order-1" : ""}`}>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full relative rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700/80 shadow-2xs group-hover:opacity-95 transition-opacity"
            style={{
              aspectRatio: "16/10",
              background: "#f8fafc",
            }}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top"
            />
          </a>
        </div>

      </div>
    </motion.div>
  );
};

export function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28 bg-gray-50/50 dark:bg-gray-950/60 border-y border-gray-100 dark:border-gray-800/80 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4"
        >
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1e60ff] dark:text-blue-400 mb-3 block">
              Case Studies
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white tracking-tight leading-none">
              Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e60ff] to-purple-600 dark:from-blue-400 dark:to-purple-400">Work.</span>
            </h2>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs font-normal leading-relaxed">
            A few projects where I took ownership from user discovery to production handoff.
          </p>
        </motion.div>

        {/* Project Cards List */}
        <div className="flex flex-col gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
