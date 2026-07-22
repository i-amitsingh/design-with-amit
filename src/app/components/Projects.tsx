import React from "react";
import { Search, PenTool, Layout, Layers, ArrowUpRight } from "lucide-react";
import booklyThumbnail from "@/assets/booklyThumbnail.png";
import sehatsetuThumbnail from "@/assets/sehatSetuThumbnail.png";

interface Tool { name: string; icon: React.ReactNode; }
interface Project {
  id: string; title: string; tagline: string; summary: string;
  category: string; image: string; link: string;
  accentColor: string; noteColor: string; tools: Tool[];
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
    accentColor: "#0D9488",
    noteColor: "#A8E6A0",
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
    accentColor: "#1e60ff",
    noteColor: "#7DD8F8",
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
  const imgRotation = isEven ? "-2.5deg" : "2deg";

  return (
    <a href={project.link} target="_blank" rel="noopener noreferrer" className="block group">
      <div
        className="relative w-full rounded-2xl overflow-hidden py-8 px-16 md:py-10 md:px-16 lg:py-14 lg:px-16 flex flex-col lg:flex-row gap-10 lg:gap-14 items-center"
        style={{
          background: "#fafaf8",
          border: "1px solid #e8e8e4",
          boxShadow: "0 8px 40px rgba(0,0,0,0.05)",
        }}
      >
        {/* Notebook ruled lines */}
        <div
          className="absolute inset-0 pointer-events-none rounded-2xl"
          style={{
            backgroundImage: "repeating-linear-gradient(transparent, transparent 31px, #e8e4d9 31px, #e8e4d9 32px)",
            backgroundPositionY: "52px",
            opacity: 0.45,
          }}
        />
        {/* Left margin line */}
        <div
          className="absolute left-12 top-0 bottom-0 w-px pointer-events-none"
          style={{ background: "#f0a0a0", opacity: 0.35 }}
        />

        {/* Text side */}
        <div className={`relative z-10 w-full lg:w-[44%] flex flex-col justify-center ${!isEven ? "lg:order-2" : ""}`}>
          <p className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color: project.accentColor }}>
            {project.category}
          </p>
          <h3 className="text-3xl md:text-4xl font-semibold text-black mb-2 leading-tight tracking-tighter">
            {project.title}
          </h3>
          <p className="text-md font-medium text-gray-700 mb-3">{project.tagline}</p>
          <p className="text-lg text-gray-500 leading-relaxed font-light mb-6 max-w-md">{project.summary}</p>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.tools.map((tool, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 bg-white text-sm text-gray-600 font-medium"
                style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}
              >
                <span style={{ color: project.accentColor }}>{tool.icon}</span>
                {tool.name}
              </span>
            ))}
          </div>

          <span
            className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-black border-b border-black pb-0.5 w-fit transition-opacity group-hover:opacity-60"
          >
            Read Case Study
            <ArrowUpRight size={12} />
          </span>
        </div>

        {/* Sticky-note image side */}
        <div className={`relative z-10 w-full lg:w-[56%] flex items-center justify-center py-6 ${!isEven ? "lg:order-1" : ""}`}>

          {/* Shadow note behind — offset */}
          <div
            className="absolute"
            style={{
              width: "85%",
              aspectRatio: "4/3",
              background: project.noteColor,
              borderRadius: "4px",
              transform: `rotate(${isEven ? "3.5deg" : "-3deg"}) translateY(8px)`,
              opacity: 0.55,
            }}
          />

          {/* Main sticky note / polaroid */}
          <div
            className="relative transition-transform duration-300 group-hover:scale-[1.02]"
            style={{
              width: "85%",
              transform: `rotate(${imgRotation})`,
            }}
          >
            {/* Realistic pushpin */}
            <div
              className="absolute left-1/2 z-30"
              style={{ top: "-15px", transform: "translateX(-50%)" }}
            >
              <div style={{
                width: "30px",
                height: "30px",
                borderRadius: "50%",
                background: "radial-gradient(circle at 36% 30%, #ff9a9a 0%, #e53e3e 38%, #9b2c2c 72%, #7b1f1f 100%)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.45), inset 0 -4px 8px rgba(0,0,0,0.25), inset 2px 3px 5px rgba(255,255,255,0.18)",
                position: "relative",
              }}>
                <div style={{
                  position: "absolute",
                  top: "17%",
                  left: "20%",
                  width: "10px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "radial-gradient(ellipse, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.05) 100%)",
                  transform: "rotate(-22deg)",
                }} />
              </div>
            </div>

            {/* Photo frame */}
            <div
              className="bg-white rounded-sm overflow-hidden"
              style={{
                padding: "8px 8px 44px 8px",
                boxShadow: "3px 6px 24px rgba(0,0,0,0.14), 0 1px 4px rgba(0,0,0,0.08)",
              }}
            >
              <div className="w-full aspect-[4/3] overflow-hidden bg-gray-100 rounded-sm">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Handwritten caption */}
              <div className="text-center pt-2 pb-1 px-2">
                <p
                  className="handwrite font-bold text-gray-700"
                  style={{ fontSize: "1.1rem" }}
                >
                  {project.title}
                </p>
                <p
                  className="handwrite text-gray-400"
                  style={{ fontSize: "0.85rem" }}
                >
                  {project.category}
                </p>
              </div>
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
          <p className="text-lg text-gray-500 max-w-xs font-light leading-relaxed">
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
