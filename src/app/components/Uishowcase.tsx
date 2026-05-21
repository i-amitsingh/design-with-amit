import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

import tainingApp from "../../assets/UIShowCase/sophrotrainingapp.png";
import playstore from "../../assets/UIShowCase/playstore.png";
import criciq from "../../assets/UIShowCase/CricIQ.png";
import onboarding from "../../assets/UIShowCase/Onboarding.png";
import foodie from "../../assets/UIShowCase/Foodie.png";
import bookly from "../../assets/UIShowCase/BooklyThumbnail.png";
import sophroLanding from "../../assets/UIShowCase/sophrolandingpage.jpeg";
import sophromobile from "../../assets/UIShowCase/sophro-mobile-app.jpeg";
import sophroPatient from "../../assets/UIShowCase/SophroPatient.jpeg";
import sophroecgkit from '../../assets/UIShowCase/sophro-ecgkit.jpeg';
import apple from "../../assets/UIShowCase/Apple.png";
import incon from "../../assets/UIShowCase/INCON.png";
import mrstudio from "../../assets/UIShowCase/mrstudio.png";
import elexishero from "../../assets/UIShowCase/elexis-hero.png";
import elexiswork from "../../assets/UIShowCase/elexis-how-it-works.png";
import elexisprofile from "../../assets/UIShowCase/elexis-profile.png";
import saarthiApp from "../../assets/UIShowCase/SAARTHI-App.png";

interface UIItem {
    id: string;
    title: string;
    category: string;
    image: any;
    accentColor: string;
    span: "wide" | "tall" | "normal";
}

const uiItems: UIItem[] = [
    {
        id: "1",
        title: "Sophro Training App",
        category: "Healthcare",
        image: tainingApp,
        accentColor: "#0D9488",
        span: "wide",
    },
    {
        id: "2",
        title: "Onboarding Flow",
        category: "Mobile UX",
        image: onboarding,
        accentColor: "#1e60ff",
        span: "tall",
    },
    {
        id: "3",
        title: "CricIQ Landing Page",
        category: "Web Landing Page",
        image: criciq,
        accentColor: "#D97706",
        span: "normal",
    },
    {
        id: "4",
        title: "Bookly APP",
        category: "Mobile App",
        image: bookly,
        accentColor: "#2196F3",
        span: "normal",
    },
    {
        id: "5",
        title: "Foodie Landing",
        category: "Food App",
        image: foodie,
        accentColor: "#D91F26",
        span: "wide",
    },
    {
        id: "6",
        title: "Playstore Thumbnails",
        category: "Mobile",
        image: playstore,
        accentColor: "#9333EA",
        span: "normal",
    },
    {
        id: "7",
        title: "Sophrosyne LandingPage",
        category: "Healthcare",
        image: sophroLanding,
        accentColor: "#0F766E",
        span: "wide",
    },
    {
        id: "8",
        title: "Sophrosyne MobileApp",
        category: "Healthcare",
        image: sophromobile,
        accentColor: "#2563EB",
        span: "normal",
    },
    {
        id: "9",
        title: "Patient Dashboard",
        category: "Healthcare",
        image: sophroPatient,
        accentColor: "#EA580C",
        span: "normal",
    },
    {
        id: "10",
        title: "ECG Kit UI",
        category: "Healthcare",
        image: sophroecgkit,
        accentColor: "#8B5CF6",
        span: "normal",
    },
    {
        id: "11",
        title: "Apple Watch Hero",
        category: "Website Hero",
        image: apple,
        accentColor: "#1e60ff",
        span: "wide",
    },
    {
        id: "12",
        title: "INCON Hero Section",
        category: "Website Hero",
        image: incon,
        accentColor: "#D97706",
        span: "tall",
    }
    , {
        id: "13",
        title: "MR Studio Hero Section",
        category: "Website Hero",
        image: mrstudio,
        accentColor: "#9333EA",
        span: "normal",
    },
    {
        id: "14",
        title: "Elexis Hero Section",
        category: "Website Hero",
        image: elexishero,
        accentColor: "#0F766E",
        span: "normal",
    },
    {
        id: "15",
        title: "Elexis How It Works",
        category: "Talent AI",
        image: elexiswork,
        accentColor: "#2563EB",
        span: "normal",
    },
    {
        id: "16",
        title: "Elexis Profile Page",
        category: "Talent AI",
        image: elexisprofile,
        accentColor: "#EA580C",
        span: "normal",
    },
    {
        id: "17",
        title: "SAARTHI App UI",
        category: "Job-hunting platform",
        image: saarthiApp,
        accentColor: "#8B5CF6",
        span: "wide",
    },
];

const spanClass: Record<UIItem["span"], string> = {
    wide: "md:col-span-2 md:row-span-1",
    tall: "md:row-span-2",
    normal: "md:col-span-1 md:row-span-1",
};

function Lightbox({
    item,
    onClose,
}: {
    item: UIItem;
    onClose: () => void;
}) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                transition={{ type: "spring", stiffness: 280, damping: 28 }}
                className="relative max-w-5xl w-full bg-white rounded-[32px] overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <img
                    src={item.image}
                    alt={item.title}
                    className="w-full object-contain max-h-[80vh] bg-black"
                />

                <div className="p-8 flex items-center justify-between">
                    <div>
                        <p
                            className="text-xs font-mono uppercase tracking-[0.25em] font-bold mb-1"
                            style={{ color: item.accentColor }}
                        >
                            {item.category}
                        </p>

                        <h3 className="text-2xl font-semibold text-black tracking-tight">
                            {item.title}
                        </h3>
                    </div>

                    <button
                        onClick={onClose}
                        className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                        <X size={18} className="text-gray-500" />
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}

export function UIShowcase() {
    const [selected, setSelected] = useState<UIItem | null>(null);

    return (
        <section
            id="uishowcase"
            className="relative py-24 md:py-32 bg-gray-50 overflow-hidden"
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

                {/* HEADER */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <div className="max-w-2xl">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-7xl font-semibold text-black tracking-tighter leading-none"
                        >
                            UI <span className="text-[#1e60ff]">Work</span>
                        </motion.h2>
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-xl text-gray-500 max-w-sm font-light leading-relaxed"
                    >
                        Screens, flows, and visual systems built across products and
                        platforms.
                    </motion.p>
                </div>

                {/* GRID */}
                <motion.div
                    layout
                    className="columns-1 md:columns-2 lg:columns-3 gap-4 md:gap-6 space-y-4 md:space-y-6"
                >
                    <AnimatePresence>
                        {uiItems.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                transition={{ duration: 0.35 }}
                                onClick={() => setSelected(item)}
                                className="group relative mb-4 md:mb-6 break-inside-avoid rounded-[32px] overflow-hidden cursor-pointer bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-black/10 transition-all duration-500"
                            >
                                {/* IMAGE */}
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-auto object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* OVERLAY */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

                                {/* CONTENT */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                    <h4 className="text-white text-xl font-semibold tracking-tight">
                                        {item.title}
                                    </h4>
                                </div>

                                {/* ICON */}
                                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-sm">
                                    <ArrowUpRight size={14} className="text-black" />
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* LIGHTBOX */}
            <AnimatePresence>
                {selected && (
                    <Lightbox item={selected} onClose={() => setSelected(null)} />
                )}
            </AnimatePresence>
        </section>
    );
}