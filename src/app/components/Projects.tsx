import React from "react";
import { Search, PenTool, Layout, Layers, ArrowUpRight } from "lucide-react";
import booklyThumbnail from "@/assets/booklyThumbnail.png";
import sehatsetuThumbnail from "@/assets/sehatSetuThumbnail.png";

interface Tool { name: string; icon: React.ReactNode; }
interface Project {
  id: string; title: string; tagline: string; summary: string;
  category: string; image: string; link: string; bgClass: string;
  accentColor: string; tools: Tool[];
}

export const projects: Project[] = [
  {
    id: "Bookly",
    title: "Bookly",
    tagline: "Helping young readers build a daily reading habit",
    summary: "Many people want to read more but struggle to stay consistent. I designed Bookly to fit reading into short, everyday moments - no pressure, no distractions, just progress.",
    category: "Mobile App · Product Design",
    image: booklyThumbnail,
    link: "https://www.notion.so/Bookly-UX-Case-Study-3526a88bfb9580e2a3aace7fa75a5f7a?source=copy_link",
    bgClass: "bg-[#F8FAFC]",
    accentColor: "#0D9488",
    tools: [
      { name: "User Research", icon: <Search size={15} /> },
      { name: "Figma", icon: <PenTool size={15} /> },
      { name: "Wireframing", icon: <Layout size={15} /> },
      { name: "Prototyping", icon: <Layers size={15} /> },
    ],
  },
  {
    id: "SehatSetu",
    title: "SehatSetu",
    tagline: "One place for all your family's health records",
    summary: "Health documents in India are scattered across hospitals, apps, and paper files. I designed SehatSetu so families can store, find, and share records easily - without the chaos.",
    category: "Mobile App · HealthTech",
    image: sehatsetuThumbnail,
    link: "https://mini-snowshoe-f7b.notion.site/SehatSetu-Health-Records-Management-App-2ba6a88bfb95809b9296ecafc610af12",
    bgClass: "bg-[#F0F9F6]",
    accentColor: "#0D9488",
    tools: [
      { name: "User Research", icon: <Search size={15} /> },
      { name: "Figma", icon: <PenTool size={15} /> },
      { name: "Wireframing", icon: <Layout size={15} /> },
      { name: "Prototyping", icon: <Layers size={15} /> },
    ],
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const isEven = index % 2 === 0;

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <div
        className={`w-full ${project.bgClass} rounded-2xl p-6 md:p-10 lg:p-14 flex flex-col lg:flex-row gap-10 lg:gap-14 items-center border border-gray-100 ${!isEven ? "lg:flex-row-reverse" : ""}`}
      >
        {/* Text */}
        <div className="w-full lg:w-[44%] flex flex-col justify-center">
          <p className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color: project.accentColor }}>
            {project.category}
          </p>
          <h3 className="text-3xl md:text-4xl font-semibold text-black mb-2 leading-tight tracking-tighter">
            {project.title}
          </h3>
          <p className="text-sm font-medium text-gray-700 mb-3">{project.tagline}</p>
          <p className="text-lg text-gray-500 leading-relaxed font-light mb-6 max-w-md">{project.summary}</p>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.tools.map((tool, i) => (
              <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 bg-white text-xs text-gray-600 font-medium">
                <span style={{ color: project.accentColor }}>{tool.icon}</span>
                {tool.name}
              </span>
            ))}
          </div>

          <span className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-black border-b border-black pb-0.5 w-fit">
            Read Case Study
            <ArrowUpRight size={12} />
          </span>
        </div>

        {/* Image */}
        <div className="w-full lg:w-[56%]">
          <div className="relative w-full rounded-xl bg-white shadow-[0_12px_40px_-10px_rgba(0,0,0,0.1)] border border-black/[0.04] overflow-hidden">
            <div className="flex items-center gap-1.5 px-4 py-2.5 bg-gray-50 border-b border-gray-100">
              <span className="w-2 h-2 rounded-full bg-red-300" />
              <span className="w-2 h-2 rounded-full bg-yellow-300" />
              <span className="w-2 h-2 rounded-full bg-green-300" />
              <span className="mx-auto text-[10px] font-mono text-gray-400 uppercase tracking-widest pr-6">
                {project.id}
              </span>
            </div>
            <div className="w-full aspect-[4/3] overflow-hidden">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </a>
  );
};

export function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14 gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#1e60ff] mb-3">Case Studies</p>
            <h2 className="text-4xl md:text-6xl font-semibold text-black tracking-tighter leading-none">
              Selected <span className="text-gray-400">Work</span>
            </h2>
          </div>
          <p className="text-base text-gray-500 max-w-xs font-light leading-relaxed">
            Two projects where I went deep - from research to final handoff.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
