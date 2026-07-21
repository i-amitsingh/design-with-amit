import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import tainingApp from "../../assets/UIShowCase/sophrotrainingapp.png";
import playstore from "../../assets/UIShowCase/playstore.png";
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

interface UIItem {
  id: string;
  title: string;
  category: string;
  image: any;
  accentColor: string;
}

const uiItems: UIItem[] = [
  { id: "1", title: "Sophro Training App", category: "Healthcare", image: tainingApp, accentColor: "#0D9488" },
  { id: "2", title: "Onboarding Flow", category: "Mobile UX", image: onboarding, accentColor: "#1e60ff" },
  { id: "3", title: "Bookly App", category: "Mobile App", image: bookly, accentColor: "#2196F3" },
  { id: "4", title: "Foodie Landing", category: "Food & Delivery", image: foodie, accentColor: "#D91F26" },
  { id: "5", title: "Sophrosyne Landing Page", category: "Healthcare", image: sophroLanding, accentColor: "#0F766E" },
  { id: "6", title: "Sophrosyne Mobile App", category: "Healthcare", image: sophromobile, accentColor: "#2563EB" },
  { id: "7", title: "Patient Dashboard", category: "Healthcare", image: sophroPatient, accentColor: "#EA580C" },
  { id: "8", title: "ECG Kit UI", category: "Healthcare", image: sophroecgkit, accentColor: "#8B5CF6" },
  { id: "9", title: "Apple Watch Hero", category: "Web Design", image: apple, accentColor: "#1e60ff" },
  { id: "10", title: "INCON Hero", category: "Web Design", image: incon, accentColor: "#D97706" },
  { id: "11", title: "MR Studio Hero", category: "Web Design", image: mrstudio, accentColor: "#9333EA" },
  { id: "12", title: "Play Store Thumbnails", category: "Visual Design", image: playstore, accentColor: "#9333EA" },
];

function Lightbox({ item, items, onClose, onPrev, onNext }: {
  item: UIItem; items: UIItem[]; onClose: () => void; onPrev: () => void; onNext: () => void;
}) {
  const currentIndex = items.findIndex((i) => i.id === item.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 md:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.97, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.97, opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="relative w-full max-w-5xl h-[90vh] max-h-[820px] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-1 w-full bg-gray-50 flex items-center justify-center overflow-hidden p-3 md:p-5">
          <img
            src={item.image}
            alt={item.title}
            className="max-w-full max-h-full object-contain rounded-lg select-none pointer-events-none"
          />
        </div>

        <div className="px-5 py-3.5 bg-white flex items-center justify-between border-t border-gray-100 shrink-0 gap-4">
          <div className="min-w-0">
            <p className="text-[10px] font-mono uppercase tracking-widest mb-0.5 truncate" style={{ color: item.accentColor }}>
              {item.category}
            </p>
            <h3 className="text-base font-semibold text-black tracking-tight truncate">{item.title}</h3>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-xs text-gray-400 font-mono tabular-nums mr-1">
              {currentIndex + 1}/{items.length}
            </span>
            <button onClick={(e) => { e.stopPropagation(); onPrev(); }}
              className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-600 active:scale-95 transition-all">
              <ChevronLeft size={15} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); onNext(); }}
              className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-600 active:scale-95 transition-all">
              <ChevronRight size={15} />
            </button>
            <button onClick={onClose}
              className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 active:scale-95 transition-all ml-1">
              <X size={15} />
            </button>
          </div>
        </div>
      </motion.div>

      <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] text-white/30 font-mono tracking-widest hidden md:block">
        ← → to navigate · esc to close
      </p>
    </motion.div>
  );
}

export function UIShowcase() {
  const [selected, setSelected] = useState<UIItem | null>(null);

  const navigate = (dir: "prev" | "next") => {
    if (!selected) return;
    const idx = uiItems.findIndex((i) => i.id === selected.id);
    setSelected(dir === "next"
      ? uiItems[(idx + 1) % uiItems.length]
      : uiItems[(idx - 1 + uiItems.length) % uiItems.length]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") navigate("next");
    if (e.key === "ArrowLeft") navigate("prev");
    if (e.key === "Escape") setSelected(null);
  };

  return (
    <section
      id="uishowcase"
      className="relative py-20 md:py-28 bg-gray-50 overflow-hidden outline-none"
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{ backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, backgroundSize: "32px 32px" }}
      />

      <div className="max-w-6xl mx-auto px-5 lg:px-8 relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14 gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#1e60ff] mb-3">UI Showcase</p>
            <h2 className="text-4xl md:text-6xl font-semibold text-black tracking-tighter leading-none">
              Screens I've <span className="text-gray-400">designed</span>
            </h2>
          </div>
          <p className="text-base text-gray-500 max-w-xs font-light leading-relaxed">
            A mix of mobile apps, dashboards, and web pages - click any to see it bigger.
          </p>
        </div>

        {/* Polaroid grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 py-6">
          {uiItems.map((item, i) => {
            const rotations = ["-2.2deg", "1.5deg", "-1deg", "2deg", "-1.5deg", "1.2deg", "-2deg", "0.8deg", "1.8deg", "-1.3deg", "2.2deg", "-0.7deg"];
            const rot = rotations[i % rotations.length];

            return (
              <div
                key={item.id}
                onClick={() => setSelected(item)}
                className="group cursor-pointer transition-transform duration-300 hover:scale-[1.03] hover:z-10 relative"
                style={{ transform: `rotate(${rot})` }}
              >
                {/* CSS red pushpin */}
                <div
                  className="absolute left-1/2 z-30"
                  style={{
                    top: "-10px",
                    transform: "translateX(-50%)",
                  }}
                >
                  <div style={{
                    width: "22px",
                    height: "22px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle at 36% 30%, #ff9a9a 0%, #e53e3e 38%, #9b2c2c 72%, #7b1f1f 100%)",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.45), inset 0 -4px 8px rgba(0,0,0,0.25), inset 2px 3px 5px rgba(255,255,255,0.18)",
                    position: "relative",
                  }}>
                    {/* Specular highlight */}
                    <div style={{
                      position: "absolute",
                      top: "17%",
                      left: "20%",
                      width: "8px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "radial-gradient(ellipse, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.05) 100%)",
                      transform: "rotate(-22deg)",
                    }} />
                  </div>
                </div>

                {/* Polaroid frame */}
                <div
                  className="bg-white rounded-sm"
                  style={{
                    padding: "8px 8px 48px 8px",
                    boxShadow: "2px 4px 16px rgba(0,0,0,0.12), 0 1px 3px rgba(0,0,0,0.06)",
                  }}
                >
                  {/* Photo */}
                  <div className="w-full aspect-[4/3] overflow-hidden bg-gray-100 rounded-sm">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* Polaroid caption */}
                  <div className="text-center mt-2 px-1">
                    <p
                      className="handwrite text-xs leading-none mb-0.5"
                      style={{ color: item.accentColor }}
                    >
                      {item.category}
                    </p>
                    <p className="handwrite text-sm font-bold text-gray-700 leading-tight line-clamp-1">
                      {item.title}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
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