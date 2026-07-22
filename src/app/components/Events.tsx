import React from "react";
import { Mic2 } from "lucide-react";

const events = [
  {
    title: "Navigating UX Design",
    speaker: "Amiya Chaturvedi",
    role: "UX Designer",
    description: "Balancing user needs with real business constraints - practical lessons from someone shipping products daily.",
    image: "https://framerusercontent.com/images/rAKYsvVPZpOpiIe80DLwxUtYqME.png",
    tag: "Design",
    tagColor: "#1e60ff",
    number: "01",
    rotate: "-2deg",
  },
  {
    title: "Unlock the Frontend",
    speaker: "Anurag Singh",
    role: "Frontend Engineer",
    description: "What actually matters when building at speed and shipping to production.",
    image: "https://framerusercontent.com/images/0z75vmS9zniXn3ev4CqLojNq8o.png",
    tag: "Development",
    tagColor: "#0D9488",
    number: "02",
    rotate: "1.5deg",
  },
  {
    title: "Talk about Design",
    speaker: "Shubham",
    role: "CEO, Design Talk",
    description: "Design thinking, building a creative practice, and growing a personal brand as a designer.",
    image: "https://framerusercontent.com/images/dWqV3887OQnuchLlSewN7LF0SSU.png?scale-down-to=1024",
    tag: "Branding",
    tagColor: "#7C3AED",
    number: "03",
    rotate: "-1deg",
  },
  {
    title: "Research on UX",
    speaker: "Nicholas K. Osei",
    role: "Startup Partner, Microsoft",
    description: "Running user research that actually changes what you build - not just validates what you already decided.",
    image: "https://framerusercontent.com/images/UV8wB54En5OzRRk4HZ9KXJb5so.png?scale-down-to=1024",
    tag: "Research",
    tagColor: "#D97706",
    number: "04",
    rotate: "1.8deg",
  },
];

export function Events() {
  return (
    <section id="events" className="relative py-20 md:py-28 bg-gray-50 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, backgroundSize: "40px 40px" }}
      />

      <div className="max-w-6xl mx-auto px-5 lg:px-8 relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#1e60ff] mb-3">Events</p>
            <h2 className="text-4xl md:text-6xl font-semibold text-black tracking-tighter leading-none">
              Talks I've <span className="text-gray-400">organized</span>
            </h2>
          </div>
          <p className="text-lg text-gray-500 max-w-xs font-light leading-relaxed">
            Small community talks where people share what they've actually learned - not the polished version.
          </p>
        </div>

        {/* Single-row ticket grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 pb-4">
          {events.map((event, i) => (
            <div
              key={i}
              className="relative flex flex-col rounded-2xl overflow-hidden"
              style={{
                background: "white",
                border: `1px solid ${event.tagColor}25`,
                boxShadow: `0 6px 28px ${event.tagColor}10`,
                transform: `rotate(${event.rotate})`,
                transformOrigin: "center bottom",
              }}
            >
              {/* Top accent strip */}
              <div className="w-full h-1.5 shrink-0" style={{ background: event.tagColor }} />

              {/* Image */}
              <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Number watermark */}
                <div
                  className="absolute bottom-2 right-3 font-mono font-bold leading-none select-none"
                  style={{ fontSize: "2.5rem", color: "rgba(255,255,255,0.18)" }}
                >
                  {event.number}
                </div>

              </div>

              {/* Perforation */}
              <div className="relative flex items-center h-5 px-4">
                <div
                  className="w-full border-t-2 border-dashed"
                  style={{ borderColor: `${event.tagColor}35` }}
                />
                <div className="absolute -left-3 w-6 h-6 rounded-full" style={{ background: "#f3f4f6" }} />
                <div className="absolute -right-3 w-6 h-6 rounded-full" style={{ background: "#f3f4f6" }} />
              </div>

              {/* Ticket body */}
              <div className="flex flex-col flex-1 p-4 pb-5">
                <h4 className="text-base font-semibold text-black tracking-tight leading-snug mb-2">
                  {event.title}
                </h4>
                <p className="text-sm text-gray-500 font-light leading-relaxed flex-1 mb-4 line-clamp-3">
                  {event.description}
                </p>

                {/* Speaker badge */}
                <div
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl mt-auto"
                  style={{
                    background: `${event.tagColor}0D`,
                    border: `1px solid ${event.tagColor}22`,
                  }}
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: event.tagColor }}
                  >
                    <Mic2 size={11} color="white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-black leading-none truncate">{event.speaker}</p>
                    <p className="text-[10px] mt-0.5 truncate" style={{ color: event.tagColor }}>{event.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
