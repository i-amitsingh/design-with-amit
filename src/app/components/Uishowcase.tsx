import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";

import tainingApp from "../../assets/UIShowCase/sophrotrainingapp.png";
import playstore from "../../assets/UIShowCase/playstore.png";
import criciq from "../../assets/UIShowCase/CricIQ.png";
import onboarding from "../../assets/UIShowCase/Onboarding.png";
import foodie from "../../assets/UIShowCase/Foodie.png";
import bookly from "../../assets/UIShowCase/BooklyThumbnail.png";
import sophroLanding from "../../assets/UIShowCase/sophrolandingpage.jpeg";
import sophromobile from "../../assets/UIShowCase/sophro-mobile-app.jpeg";
import sophroPatient from "../../assets/UIShowCase/SophroPatient.jpeg";
import sophroecgkit from "../../assets/UIShowCase/sophro-ecgkit.jpeg";
import apple from "../../assets/UIShowCase/Apple.png";
import incon from "../../assets/UIShowCase/INCON.png";
import mrstudio from "../../assets/UIShowCase/mrstudio.png";
import elexishero from "../../assets/UIShowCase/elexis-hero.png";
import elexiswork from "../../assets/UIShowCase/elexis-how-it-works.png";
import elexisprofile from "../../assets/UIShowCase/elexis-profile.png";

interface UIItem {
    id: string;
    title: string;
    category: string;
    image: any;
    accentColor: string;
}

const uiItems: UIItem[] = [
    {
        id: "1",
        title: "Sophro Training App",
        category: "Healthcare",
        image: tainingApp,
        accentColor: "#0D9488",
    },
    {
        id: "2",
        title: "Onboarding Flow",
        category: "Mobile UX",
        image: onboarding,
        accentColor: "#1e60ff",
    },
    {
        id: "3",
        title: "CricIQ Landing Page",
        category: "Web Design",
        image: criciq,
        accentColor: "#D97706",
    },
    {
        id: "4",
        title: "Bookly App",
        category: "Mobile App",
        image: bookly,
        accentColor: "#2196F3",
    },
    {
        id: "5",
        title: "Foodie Landing",
        category: "Food & Delivery",
        image: foodie,
        accentColor: "#D91F26",
    },
    {
        id: "6",
        title: "Play Store Thumbnails",
        category: "Visual Design",
        image: playstore,
        accentColor: "#9333EA",
    },
    {
        id: "7",
        title: "Sophrosyne Landing Page",
        category: "Healthcare",
        image: sophroLanding,
        accentColor: "#0F766E",
    },
    {
        id: "8",
        title: "Sophrosyne Mobile App",
        category: "Healthcare",
        image: sophromobile,
        accentColor: "#2563EB",
    },
    {
        id: "9",
        title: "Patient Dashboard",
        category: "Healthcare",
        image: sophroPatient,
        accentColor: "#EA580C",
    },
    {
        id: "10",
        title: "ECG Kit UI",
        category: "Healthcare",
        image: sophroecgkit,
        accentColor: "#8B5CF6",
    },
    {
        id: "11",
        title: "Apple Watch Hero",
        category: "Website Hero",
        image: apple,
        accentColor: "#1e60ff",
    },
    {
        id: "12",
        title: "INCON Hero",
        category: "Website Hero",
        image: incon,
        accentColor: "#D97706",
    },
    {
        id: "13",
        title: "MR Studio Hero",
        category: "Website Hero",
        image: mrstudio,
        accentColor: "#9333EA",
    },
    {
        id: "14",
        title: "Elexis Hero",
        category: "AI Platform",
        image: elexishero,
        accentColor: "#0F766E",
    },
    {
        id: "15",
        title: "Elexis — How It Works",
        category: "AI Platform",
        image: elexiswork,
        accentColor: "#2563EB",
    },
    {
        id: "16",
        title: "Elexis Profile Page",
        category: "AI Platform",
        image: elexisprofile,
        accentColor: "#EA580C",
    },
];

function Lightbox({
    item,
    items,
    onClose,
    onPrev,
    onNext,
}: {
    item: UIItem;
    items: UIItem[];
    onClose: () => void;
    onPrev: () => void;
    onNext: () => void;
}) {
    const currentIndex = items.findIndex((i) => i.id === item.id);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-6"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
                className="relative w-full max-w-5xl h-[85vh] max-h-[800px] bg-white rounded-[24px] overflow-hidden shadow-2xl flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Image Container — Takes up available space seamlessly */}
                <div className="flex-1 w-full bg-white flex items-center justify-center overflow-hidden p-4">
                    <img
                        src={item.image}
                        alt={item.title}
                        /* FIX: Aspect Ratio and Fitting Constraints */
                        className="max-w-full max-h-full object-contain rounded-lg select-none pointer-events-none"
                    />
                </div>

                {/* Footer Section */}
                <div className="px-6 py-4 bg-white flex items-center justify-between border-t border-gray-100 shrink-0">
                    <div>
                        <p
                            className="text-[10px] font-mono uppercase tracking-widest mb-0.5"
                            style={{ color: item.accentColor }}
                        >
                            {item.category}
                        </p>
                        <h3 className="text-lg font-semibold text-black tracking-tight">
                            {item.title}
                        </h3>
                    </div>

                    {/* Navigation and Actions */}
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400 font-mono tabular-nums mr-2">
                            {currentIndex + 1} / {items.length}
                        </span>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onPrev();
                            }}
                            className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-600 active:scale-95 transition-all"
                        >
                            <ChevronLeft size={16} />
                        </button>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onNext();
                            }}
                            className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-600 active:scale-95 transition-all"
                        >
                            <ChevronRight size={16} />
                        </button>

                        <button
                            onClick={onClose}
                            className="w-9 h-9 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-gray-800 active:scale-95 transition-all ml-2"
                        >
                            <X size={16} />
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* Keyboard hints */}
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] text-white/40 font-mono tracking-widest hidden md:block">
                ← PREV · NEXT → · ESC TO CLOSE
            </p>
        </motion.div>
    );
}

export function UIShowcase() {
    const [selected, setSelected] = useState<UIItem | null>(null);

    const navigate = (dir: "prev" | "next") => {
        if (!selected) return;
        const idx = uiItems.findIndex((i) => i.id === selected.id);
        const next =
            dir === "next"
                ? uiItems[(idx + 1) % uiItems.length]
                : uiItems[(idx - 1 + uiItems.length) % uiItems.length];
        setSelected(next);
    };

    // Keyboard controls
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowRight") navigate("next");
        if (e.key === "ArrowLeft") navigate("prev");
        if (e.key === "Escape") setSelected(null);
    };

    return (
        <section
            id="uishowcase"
            className="relative py-24 md:py-32 bg-gray-50 overflow-hidden outline-none"
            onKeyDown={handleKeyDown}
            tabIndex={-1}
        >
            {/* Minimalist Dot Background Overlay */}
            <div
                className="absolute inset-0 opacity-[0.025] pointer-events-none"
                style={{
                    backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
                    backgroundSize: "32px 32px",
                }}
            />

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-xs font-mono uppercase tracking-widest text-[#1e60ff] mb-3"
                        >
                            UI Showcase
                        </motion.p>
                        <motion.h2
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-7xl font-semibold text-black tracking-tighter leading-none"
                        >
                            Screens I've <span className="text-gray-400">designed</span>
                        </motion.h2>
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-lg text-gray-500 max-w-sm font-light leading-relaxed"
                    >
                        A curated collection of interfaces — featuring mobile applications,
                        complex dashboards, and modern landing pages.
                    </motion.p>
                </div>

                {/* Clean, Filterless Masonry Grid */}
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
                    {uiItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3) }}
                            onClick={() => setSelected(item)}
                            className="group relative break-inside-avoid rounded-[20px] overflow-hidden cursor-pointer bg-white border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-black/5 transition-all duration-500 hover:-translate-y-1"
                        >
                            {/* Image Wrapper */}
                            <div className="w-full overflow-hidden bg-gray-50">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-auto object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                />
                            </div>

                            {/* Hover Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400" />

                            {/* Bottom Context Info on Hover */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ease-out">

                                <h4 className="text-white text-base font-semibold tracking-tight leading-snug">
                                    {item.title}
                                </h4>
                            </div>

                            {/* Action Button Accent */}
                            <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-sm scale-90 group-hover:scale-100">
                                <ArrowUpRight size={14} className="text-black" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox Module */}
            <AnimatePresence>
                {selected && (
                    <Lightbox
                        item={selected}
                        items={uiItems}
                        onClose={() => setSelected(null)}
                        onPrev={() => navigate("prev")}
                        onNext={() => navigate("next")}
                    />
                )}
            </AnimatePresence>
        </section>
    );
}
