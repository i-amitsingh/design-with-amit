import { motion } from "framer-motion";

interface Skill { name: string; }
interface SkillCategory {
    designTools: Skill[]; designSkills: Skill[];
    developmentTools: Skill[]; programmingLanguages: Skill[];
    frontend: Skill[]; backend: Skill[];
}
interface TimelineItem {
    phase: string; title: string; duration: string;
    description: string; deliverables: string[]; color: string;
}

const skillCategories: SkillCategory[] = [{
    designTools: [{ name: "Figma" }, { name: "Miro" }, { name: "Notion" }, { name: "Craft" }, { name: "Canva" }, { name: "Whimsical" }, { name: "Eraser" }, { name: "Excalidraw" }, { name: "Balsamiq" }],
    designSkills: [{ name: "Wireframing" }, { name: "Prototyping" }, { name: "Design Systems" }, { name: "Motion Design" }, { name: "User Research" }, { name: "Product Management" }, { name: "Empathy Mapping" }, { name: "Product Analysis" }, { name: "Pain Point Analysis" }],
    developmentTools: [{ name: "Postman" }, { name: "VS Code" }, { name: "GitHub" }],
    programmingLanguages: [{ name: "C++" }, { name: "JavaScript" }, { name: "TypeScript" }],
    frontend: [{ name: "HTML" }, { name: "CSS" }, { name: "ReactJS" }, { name: "Tailwind CSS" }],
    backend: [{ name: "NodeJS" }, { name: "ExpressJS" }],
}];

const timeline: TimelineItem[] = [
    { phase: "01", title: "Discover", duration: "Week 1", color: "#1e60ff", description: "I start by understanding the problem — not assuming it. User interviews, competitor review, and stakeholder conversations to figure out what's actually worth solving.", deliverables: ["User Interviews", "Competitive Audit", "Problem Statement", "Project Brief"] },
    { phase: "02", title: "Define", duration: "Week 1–2", color: "#7C3AED", description: "I turn research into clarity. Who are the users, what do they struggle with, and what does success look like? This is where the real direction gets set.", deliverables: ["User Personas", "Journey Maps", "HMW Statements", "Opportunity Matrix"] },
    { phase: "03", title: "Ideate", duration: "Week 3", color: "#0D9488", description: "Before jumping into Figma, I sketch out flows and structures. Low-fidelity wireframes let me test ideas quickly without wasting time on pixels that might change.", deliverables: ["IA Diagrams", "Wireframes", "User Flows", "Concepts"] },
    { phase: "04", title: "Design", duration: "Week 3–4", color: "#D97706", description: "Now the work becomes visual. High-fidelity screens, a design system for consistency, and a clickable prototype that feels close to the real product.", deliverables: ["Design System", "Hi-Fi Screens", "Prototype", "Handoff Specs"] },
    { phase: "05", title: "Test & Refine", duration: "Week 4", color: "#D91F26", description: "Real users, real feedback. I run usability sessions, find what isn't working, and fix it before anything goes to development.", deliverables: ["Usability Report", "Iteration Log", "Final Designs", "Dev Handoff"] },
];

export function SkillsTimeline() {
    return (
        <section id="skills" className="relative py-24 md:py-32 bg-white overflow-hidden">
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, backgroundSize: "40px 40px" }}
            />

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

                {/* ── SKILLS HEADER ── */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <div>
                        <motion.p
                            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                            className="text-xs font-mono uppercase tracking-widest text-[#1e60ff] mb-4"
                        >
                            Skills & Tools
                        </motion.p>
                        <motion.h2
                            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                            className="text-5xl md:text-7xl font-semibold text-black tracking-tighter leading-none"
                        >
                            Tech & {" "}<span className="text-gray-400">Toolbox</span>
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                        className="text-lg text-gray-500 max-w-xs font-light leading-relaxed"
                    >
                        What I use day-to-day to research, design, and ship products.
                    </motion.p>
                </div>

                {/* Skill groups */}
                {skillCategories.map((category, index) => {
                    const groups = [
                        { title: "Design Tools", items: category.designTools },
                        { title: "Core Skills", items: category.designSkills },
                        { title: "Dev Tools", items: category.developmentTools },
                        { title: "Languages", items: category.programmingLanguages },
                        { title: "Frontend", items: category.frontend },
                        { title: "Backend", items: category.backend },
                    ];
                    return (
                        <div key={index} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-28">
                            {groups.map((group, gi) => (
                                <motion.div
                                    key={group.title}
                                    initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }} transition={{ delay: gi * 0.07 }}
                                >
                                    <h3 className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-4">
                                        {group.title}
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {group.items.map((skill) => (
                                            <span
                                                key={skill.name}
                                                className="px-3 py-1.5 rounded-full border border-gray-200 bg-gray-50 text-sm text-gray-600 hover:border-[#1e60ff] hover:text-[#1e60ff] transition-colors duration-200"
                                            >
                                                {skill.name}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    );
                })}

                {/* Divider */}
                <div className="border-t border-gray-100 mb-28" />

                {/* ── PROCESS HEADER ── */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <div>
                        <motion.p
                            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                            className="text-xs font-mono uppercase tracking-widest text-[#1e60ff] mb-4"
                        >
                            Process
                        </motion.p>
                        <motion.h2
                            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                            className="text-5xl md:text-7xl font-semibold text-black tracking-tighter leading-none"
                        >
                            How I {" "}<span className="text-gray-400">work</span>
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                        className="text-lg text-gray-500 max-w-xs font-light leading-relaxed"
                    >
                        A typical project runs 4 weeks. Here's how I think through every step.
                    </motion.p>
                </div>

                {/* ── PROCESS CARDS — horizontal step cards ── */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {timeline.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08 }}
                            className="group relative bg-white border border-gray-100 rounded-[24px] p-6 hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-400 overflow-hidden"
                        >
                            {/* Accent top bar */}
                            <div
                                className="absolute top-0 left-6 right-6 h-[2px] rounded-b-full opacity-40 group-hover:opacity-100 transition-opacity duration-300"
                                style={{ backgroundColor: item.color }}
                            />

                            {/* Phase number */}
                            <div className="flex items-center justify-between mb-5">
                                <span
                                    className="text-3xl font-semibold tracking-tighter leading-none opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                                    style={{ color: item.color }}
                                >
                                    {item.phase}
                                </span>
                                <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
                                    {item.duration}
                                </span>
                            </div>

                            {/* Title */}
                            <h3
                                className="text-lg font-semibold text-black tracking-tight mb-3 group-hover:transition-colors duration-300"
                                style={{ color: undefined }}
                            >
                                <span className="group-hover:text-inherit transition-colors duration-300"
                                    style={{ "--hover-color": item.color } as React.CSSProperties}
                                >
                                    {item.title}
                                </span>
                            </h3>

                            {/* Description */}
                            <p className="text-gray-500 text-sm font-light leading-relaxed mb-5">
                                {item.description}
                            </p>

                            {/* Deliverables */}
                            <div className="flex flex-col gap-1.5 mt-auto">
                                {item.deliverables.map((d) => (
                                    <div key={d} className="flex items-center gap-2">
                                        <span
                                            className="w-1 h-1 rounded-full flex-shrink-0"
                                            style={{ backgroundColor: item.color }}
                                        />
                                        <span className="text-[10px] uppercase tracking-widest text-gray-400">
                                            {d}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Subtle bg tint on hover */}
                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-400 pointer-events-none rounded-[24px]"
                                style={{ backgroundColor: item.color }}
                            />
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}