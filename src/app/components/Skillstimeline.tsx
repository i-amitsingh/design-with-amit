import { motion } from "framer-motion";

interface Skill {
    name: string;
}

interface SkillCategory {
    designTools: Skill[];
    designSkills: Skill[];
    developmentTools: Skill[];
    programmingLanguages: Skill[];
    frontend: Skill[];
    backend: Skill[];
    databaseAndCore: Skill[];
}

interface TimelineItem {
    phase: string;
    title: string;
    duration: string;
    description: string;
    deliverables: string[];
    color: string;
}

const skillCategories: SkillCategory[] = [
    {
        designTools: [
            { name: "Figma", },
            { name: "Miro", },
            { name: "Notion", },
            { name: "Craft", },
            { name: "Canva", },
            { name: "Whimsical", },
            { name: "Eraser", },
            { name: "Excalidraw", },
            { name: "Balsamiq", },
        ],

        designSkills: [
            { name: "Wireframing", },
            { name: "Prototyping", },
            { name: "Design Systems", },
            { name: "Motion Design", },
            { name: "User Research", },
            { name: "Product Management", },
            { name: "Empathy Mapping", },
            { name: "Product Analysis", },
            { name: "Pain Point Analysis", },
        ],

        developmentTools: [
            { name: "Postman", },
            { name: "VS Code", },
            { name: "GitHub", },
        ],

        programmingLanguages: [
            { name: "C++", },
            { name: "JavaScript", },
            { name: "Typescript", },
        ],

        frontend: [
            { name: "HTML", },
            { name: "CSS", },
            { name: "ReactJS", },
            { name: "Tailwind CSS", },
        ],

        backend: [
            { name: "NodeJS", },
            { name: "ExpressJS", },
        ],

        databaseAndCore: [
            { name: "MongoDB", },
            { name: "SQL", },
            { name: "DBMS", },
            { name: "OOPS", },
        ],
    }
]

const timeline: TimelineItem[] = [
    {
        phase: "01",
        title: "Discover",
        duration: "Week 1",
        description:
            "Deep dive into the problem space. User interviews, competitive audit, stakeholder alignment, and defining the 'why' behind the product.",
        deliverables: ["User Interviews", "Competitive Audit", "Problem Statement", "Project Brief"],
        color: "#1e60ff",
    },
    {
        phase: "02",
        title: "Define",
        duration: "Week 1-2",
        description:
            "Synthesize research into actionable insights. Build personas, journey maps, and identify core pain points to solve.",
        deliverables: ["User Personas", "Journey Maps", "HMW Statements", "Opportunity Matrix"],
        color: "#7C3AED",
    },
    {
        phase: "03",
        title: "Ideate",
        duration: "Week 3",
        description:
            "Explore a wide solution space. Information architecture, user flows, and low-fidelity wireframes to test assumptions fast.",
        deliverables: ["IA Diagrams", "Wireframes", "User Flows", "Concepts"],
        color: "#0D9488",
    },
    {
        phase: "04",
        title: "Design",
        duration: "Week 3-4",
        description:
            "Build the visual language. Design system, high-fidelity screens, interactive prototypes, and motion principles.",
        deliverables: ["Design System", "Hi-Fi Screens", "Prototype", "Handoff Specs"],
        color: "#D97706",
    },
    {
        phase: "05",
        title: "Test & Iterate",
        duration: "Week 4",
        description:
            "Validate with real users. Usability sessions, A/B testing, and rapid iteration based on feedback before final handoff.",
        deliverables: ["Usability Report", "Iteration Log", "Final Designs", "Dev Handoff"],
        color: "#D91F26",
    },
];

export function SkillsTimeline() {
    return (
        <section
            id="skills"
            className="relative py-24 md:py-32 bg-white overflow-hidden"
        >
            {/* DOT BG */}
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
                    backgroundSize: "40px 40px",
                }}
            />

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

                <div className="mb-28">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                        <div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-5xl md:text-7xl font-semibold text-black tracking-tighter leading-none"
                            >
                                Tools & <span className="text-gray-400">Skills</span>
                            </motion.h2>
                        </div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-xl text-gray-500 max-w-sm font-light leading-relaxed"
                        >
                            The design stack I rely on to research, design, and deliver
                            exceptional products.
                        </motion.p>
                    </div>


                    <div className="mt-10 space-y-10">
                        {skillCategories.map((category, index) => {
                            const groups = [
                                { title: "Design Tools", items: category.designTools },
                                { title: "Design Skills", items: category.designSkills },
                                { title: "Development Tools", items: category.developmentTools },
                                { title: "Programming Languages", items: category.programmingLanguages },
                                { title: "Frontend", items: category.frontend },
                                { title: "Backend", items: category.backend },
                                { title: "Database & Core", items: category.databaseAndCore },
                            ];

                            return (
                                <div key={index} className="space-y-8">
                                    {groups.map((group) => (
                                        <div key={group.title}>
                                            <h3 className="text-sm uppercase tracking-[0.2em] text-gray-400 mb-4">
                                                {group.title}
                                            </h3>

                                            <div className="flex flex-wrap gap-3">
                                                {group.items.map((skill) => (
                                                    <span
                                                        key={skill.name}
                                                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gray-50 border border-gray-200 text-gray-800 text-sm font-medium hover:border-gray-400 hover:bg-white transition-all duration-300"
                                                    >
                                                        <span>{skill.icon}</span>
                                                        {skill.name}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* ── PROCESS TIMELINE ─────────────────────────────────────────────── */}
                <div>
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                        <div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-5xl md:text-7xl font-semibold text-black tracking-tighter leading-none"
                            >
                                Design <span className="text-[#1e60ff]">Process</span>
                            </motion.h2>
                        </div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-xl text-gray-500 max-w-sm font-light leading-relaxed"
                        >
                            From first conversation to final handoff — how I structure every
                            project for clarity and speed.
                        </motion.p>
                    </div>

                    {/* TIMELINE */}
                    <div className="relative">
                        <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-[1px] bg-gray-100 -translate-x-1/2" />

                        <div className="space-y-12">
                            {timeline.map((item, i) => {
                                const isLeft = i % 2 === 0;

                                return (
                                    <motion.div
                                        key={item.phase}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        className={`relative flex items-start gap-8 md:gap-0 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"
                                            }`}
                                    >
                                        <div
                                            className="relative z-10 flex-shrink-0 w-10 h-10 rounded-full border-4 border-white shadow-md flex items-center justify-center text-white text-xs font-bold md:absolute md:left-1/2 md:-translate-x-1/2 md:top-6"
                                            style={{ backgroundColor: item.color }}
                                        >
                                            {item.phase}
                                        </div>

                                        <div
                                            className={`flex-1 md:w-[45%] md:max-w-[45%] ${isLeft
                                                ? "md:mr-auto md:pr-16"
                                                : "md:ml-auto md:pl-16"
                                                }`}
                                        >
                                            <div className="group bg-white border border-gray-100 rounded-[28px] p-8 hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.07)] transition-all duration-500">
                                                <div className="flex items-center justify-between mb-4">
                                                    <h3
                                                        className="text-2xl font-semibold tracking-tight transition-colors duration-300"
                                                        style={{ color: item.color }}
                                                    >
                                                        {item.title}
                                                    </h3>

                                                    <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400 bg-gray-50 border border-gray-100 px-3 py-1 rounded-full">
                                                        {item.duration}
                                                    </span>
                                                </div>

                                                <p className="text-gray-500 text-sm leading-relaxed font-light mb-6">
                                                    {item.description}
                                                </p>

                                                <div className="flex flex-wrap gap-2">
                                                    {item.deliverables.map((d) => (
                                                        <div
                                                            key={d}
                                                            className="flex items-center gap-1.5 text-[11px] font-medium text-gray-700"
                                                        >
                                                            {d}
                                                        </div>
                                                    ))}
                                                </div>

                                                <div
                                                    className="mt-6 h-[2px] w-10 group-hover:w-full transition-all duration-500 rounded-full"
                                                    style={{ backgroundColor: item.color + "40" }}
                                                />
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}