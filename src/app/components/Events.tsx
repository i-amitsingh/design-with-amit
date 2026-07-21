import React from "react";

const events = [
  {
    title: "Navigating UX Design",
    speaker: "Amiya Chaturvedi",
    role: "UX Designer",
    description: "Balancing user needs with real business constraints - practical lessons from someone shipping products daily.",
    image: "https://framerusercontent.com/images/rAKYsvVPZpOpiIe80DLwxUtYqME.png",
    tag: "Design",
    tagColor: "#1e60ff",
  },
  {
    title: "Unlock the Frontend",
    speaker: "Anurag Singh",
    role: "Frontend Engineer",
    description: "What actually matters when building at speed and shipping to production.",
    image: "https://framerusercontent.com/images/0z75vmS9zniXn3ev4CqLojNq8o.png",
    tag: "Development",
    tagColor: "#0D9488",
  },
  {
    title: "Talk about Design",
    speaker: "Shubham",
    role: "CEO, Design Talk",
    description: "Design thinking, building a creative practice, and growing a personal brand as a designer.",
    image: "https://framerusercontent.com/images/dWqV3887OQnuchLlSewN7LF0SSU.png?scale-down-to=1024",
    tag: "Branding",
    tagColor: "#7C3AED",
  },
  {
    title: "Research on UX",
    speaker: "Nicholas K. Osei",
    role: "Startup Partner, Microsoft",
    description: "Running user research that actually changes what you build - not just validates what you already decided.",
    image: "https://framerusercontent.com/images/UV8wB54En5OzRRk4HZ9KXJb5so.png?scale-down-to=1024",
    tag: "Research",
    tagColor: "#D97706",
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
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14 gap-4">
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

        {/* Grid: 1 large + 3 smaller OR responsive 2-col */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Featured — first event, larger */}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 flex flex-col row-span-1 lg:row-span-2">
            {/* Image */}
            <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
              <img
                src={events[0].image}
                alt={events[0].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1 justify-between">
              <div>
                <h4 className="text-xl font-semibold text-black tracking-tight mb-2 leading-snug">
                  {events[0].title}
                </h4>
                <p className="text-base text-gray-500 font-light leading-relaxed">
                  {events[0].description}
                </p>
              </div>

              {/* Speaker */}
              <div className="mt-6 pt-5 border-t border-gray-100">
                <p className="text-base font-semibold text-black leading-none">{events[0].speaker}</p>
                <p className="text-sm text-gray-400 mt-0.5">{events[0].role}</p>
              </div>
            </div>
          </div>

          {/* Remaining 3 events — compact horizontal cards */}
          <div className="flex flex-col gap-5">
            {events.slice(1).map((event, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 flex flex-row"
              >
                {/* Thumbnail */}
                <div className="relative shrink-0 w-28 sm:w-36 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
                </div>

                {/* Content */}
                <div className="flex flex-col justify-between p-4 flex-1 min-w-0">
                  <div>
                    <h4 className="text-base font-semibold text-black tracking-tight leading-snug mb-1">
                      {event.title}
                    </h4>
                    <p className="text-sm text-gray-500 font-light leading-relaxed line-clamp-2">
                      {event.description}
                    </p>
                  </div>

                  {/* Speaker */}
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-black leading-none truncate">{event.speaker}</p>
                      <p className="text-xs text-gray-400 mt-0.5 truncate">{event.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
