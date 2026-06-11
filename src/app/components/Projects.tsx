import React from "react";
import {
  Activity,
  Search,
  PlusCircle,
  Database,
  ArrowUpRight,
} from "lucide-react";
import booklyThumbnail from "@/assets/booklyThumbnail.png";
import sehatsetuThumbnail from "@/assets/sehatSetuThumbnail.png";

interface Tool {
  name: string;
  icon: React.ReactNode;
}

interface Project {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  category: string;
  image: string;
  link: string;
  bgClass: string;
  accentColor: string;
  tools: Tool[];
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const projects: Project[] = [
  {
    id: "Bookly",
    title: "Bookly",
    tagline: "Helping young readers build a daily reading habit",
    summary:
      "Many people want to read more but struggle to stay consistent. I designed Bookly to fit reading into short, everyday moments — no pressure, no distractions, just progress.",
    category: "Mobile App · Product Design",
    image: booklyThumbnail,
    link: "https://www.notion.so/Bookly-UX-Case-Study-3526a88bfb9580e2a3aace7fa75a5f7a?source=copy_link",
    bgClass: "bg-[#F8FAFC]",
    accentColor: "#0D9488",
    tools: [
      { name: "User Research", icon: <Search size={15} /> },
      { name: "UX Strategy", icon: <Activity size={15} /> },
      { name: "Interaction Design", icon: <PlusCircle size={15} /> },
      { name: "Prototyping", icon: <Database size={15} /> },
    ],
  },
  {
    id: "SehatSetu",
    title: "SehatSetu",
    tagline: "One place for all your family's health records",
    summary:
      "Health documents in India are scattered across hospitals, apps, and paper files. I designed SehatSetu so families can store, find, and share records easily — without the chaos.",
    category: "Mobile App · HealthTech",
    image: sehatsetuThumbnail,
    link: "https://mini-snowshoe-f7b.notion.site/SehatSetu-Health-Records-Management-App-2ba6a88bfb95809b9296ecafc610af12",
    bgClass: "bg-[#F0F9F6]",
    accentColor: "#0D9488",
    tools: [
      { name: "User Research", icon: <Search size={15} /> },
      { name: "Information Architecture", icon: <Database size={15} /> },
      { name: "UX Strategy", icon: <Activity size={15} /> },
      { name: "Prototyping", icon: <PlusCircle size={15} /> },
    ],
  },
];

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const isEven = index % 2 === 0;

  return (
    <div
      onClick={() => window.open(project.link, "_blank")}
      className="group cursor-pointer"
    >
      <div
        className={`w-full ${project.bgClass} rounded-[32px] p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row gap-12 lg:gap-16 items-center border border-transparent hover:border-black/5 hover:shadow-sm transition-all duration-500 ${!isEven ? "lg:flex-row-reverse" : ""
          }`}
      >
        {/* LEFT / TEXT CONTENT */}
        <div className="w-full lg:w-[46%] flex flex-col justify-center">

          {/* Category label — consistent with other sections */}
          <p
            className="text-xs font-mono uppercase tracking-widest mb-4"
            style={{ color: project.accentColor }}
          >
            {project.category}
          </p>

          {/* Title */}
          <h3 className="text-4xl md:text-5xl font-semibold text-black mb-3 leading-tight tracking-tighter">
            {project.title}
          </h3>

          {/* Tagline */}
          <p className="text-base font-medium text-gray-700 mb-4">
            {project.tagline}
          </p>

          {/* Summary — plain, client-readable */}
          <p className="text-base text-gray-500 leading-relaxed font-light mb-8 max-w-md">
            {project.summary}
          </p>

          {/* Tools used */}
          <div className="flex flex-wrap gap-2 mb-10">
            {project.tools.map((tool, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 bg-white text-xs text-gray-600 font-medium"
              >
                <span style={{ color: project.accentColor }}>{tool.icon}</span>
                {tool.name}
              </span>
            ))}
          </div>

          {/* CTA — consistent with Hero / About style */}
          <div>
            <button
              className="group/btn relative px-8 py-4 border border-black rounded-full overflow-hidden inline-flex items-center gap-3 transition-all duration-500"
            >
              <span className="relative z-10 text-[10px] font-mono uppercase tracking-[0.2em] transition-colors duration-300 group-hover/btn:text-white">
                Read Case Study
              </span>
              <ArrowUpRight
                size={14}
                className="relative z-10 transition-all duration-300 group-hover/btn:text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              />
              <div
                className="absolute inset-0 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-in-out"
                style={{ backgroundColor: project.accentColor }}
              />
            </button>
          </div>
        </div>

        {/* RIGHT / IMAGE */}
        <div className="w-full lg:w-[54%]">
          <div className="relative w-full rounded-[24px] bg-white shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] border border-black/[0.04] overflow-hidden transition-all duration-500 group-hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)]">

            {/* Mock browser bar */}
            <div className="flex items-center gap-1.5 px-4 py-3 bg-gray-50 border-b border-gray-100">
              <span className="w-2.5 h-2.5 rounded-full bg-red-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-300" />
              <span className="mx-auto text-[10px] font-mono text-gray-400 uppercase tracking-widest pr-8">
                {project.id}
              </span>
            </div>

            {/* Image */}
            <div className="relative w-full aspect-[4/3] overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-[1.03]"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6"
                style={{ background: `linear-gradient(to top, ${project.accentColor}cc, transparent)` }}
              >
                <p className="text-white text-sm font-medium">{project.tagline}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">

        {/* Header — consistent with Experience / About */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#1e60ff] mb-4">
              Case Studies
            </p>
            <h2 className="text-5xl md:text-7xl font-semibold text-black tracking-tighter leading-none">
              Selected <span className="text-gray-400">Work</span>
            </h2>
          </div>

          <p className="text-lg text-gray-500 max-w-xs font-light leading-relaxed">
            Real problems, real users. Here's how I think through design from
            start to finish.
          </p>
        </div>

        {/* Project list */}
        <div className="flex flex-col gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}