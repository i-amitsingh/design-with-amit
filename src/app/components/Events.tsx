import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users } from "lucide-react";

const events = [
  {
    title: "Navigating UX Design",
    type: "Organizer",
    speaker: "Amiya Chaturvedi",
    description:
      "Shared practical insights on user-centered design and balancing business goals with user needs.",
    image:
      "https://framerusercontent.com/images/rAKYsvVPZpOpiIe80DLwxUtYqME.png",
  },
  {
    title: "Unlock the Frontend",
    type: "Organizer",
    speaker: "Anurag Singh",
    description:
      "Frontend expert sharing real-world insights and best practices to level up development skills.",
    image:
      "https://framerusercontent.com/images/0z75vmS9zniXn3ev4CqLojNq8o.png",
  },
  {
    title: "Talk about Design",
    type: "Organizer",
    speaker: "Shubham",
    description:
      "CEO of Design Talk sharing insights into design thinking and building a personal brand.",
    image:
      "https://framerusercontent.com/images/dWqV3887OQnuchLlSewN7LF0SSU.png?scale-down-to=1024",
  },
  {
    title: "Research on UX",
    type: "Organizer",
    speaker: "Nicholas K. Osei",
    description:
      "Startup partner with Microsoft sharing powerful insights on user research in tech.",
    image:
      "https://framerusercontent.com/images/UV8wB54En5OzRRk4HZ9KXJb5so.png?scale-down-to=1024",
  },
];

const marqueeEvents = [...events, ...events, ...events, ...events];

export function Events() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      id="events"
      className="relative py-24 md:py-32 bg-gray-50 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Header — matches Testimonials pattern */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-mono uppercase tracking-widest text-[#1e60ff] mb-4"
            >
              Events
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-semibold text-black tracking-tighter leading-none"
            >
              Talks I've{" "}
              <span className="text-gray-400">organized</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-lg text-gray-500 max-w-xs font-light leading-relaxed"
          >
            Bringing designers, developers, and founders together to share what
            actually works.
          </motion.p>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative w-full overflow-hidden pb-4">

        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none" />

        <div
          className="flex gap-5 w-max px-6 animate-marquee"
          style={{ animationPlayState: isPaused ? "paused" : "running" }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {marqueeEvents.map((event, index) => (
            <div
              key={index}
              className="group relative w-[320px] md:w-[420px] flex-shrink-0 bg-white p-3 rounded-[28px] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1 transition-all duration-400 cursor-default"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-gray-100">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>

              <div className="p-6">
                <h4 className="text-xl font-semibold text-black tracking-tight mb-3 group-hover:text-[#1e60ff] transition-colors duration-300">
                  {event.title}
                </h4>
                <div className="flex items-center gap-2 mb-4">
                  <Users size={13} className="text-gray-400 flex-shrink-0" />
                  <p className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
                    Guest —{" "}
                    <span className="text-black font-semibold">
                      {event.speaker}
                    </span>
                  </p>
                </div>
                <p className="text-gray-500 text-sm font-light leading-relaxed line-clamp-3">
                  {event.description}
                </p>
              </div>

              {/* Bottom accent — matches Testimonials */}
              <div className="absolute bottom-0 left-8 right-8 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#1e60ff]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}