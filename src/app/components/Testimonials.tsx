import React, { useState } from "react";
import { motion } from "framer-motion";
import damini from "@/assets/damini.jpeg";
import hardik from "@/assets/hardik.jpeg";
import kunal from "@/assets/kunal.jpeg";
import rono from "@/assets/rono.jpeg";
import aditya from "@/assets/aditya.jpeg";

const testimonials = [
  {
    name: "Aditya Panchal",
    role: "Founder, Saarthi",
    avatar: aditya,
    content:
      "Amit did a great job understanding what we needed for Saarthi. He took the time to learn about our users — students looking for jobs — and turned that into a product that actually makes sense to use. The designs were clean, well thought out, and easy to hand off to dev.",
  },
  {
    name: "Damini Agrawal",
    role: "Co-Founder, cricIQ",
    avatar: damini,
    content:
      "Cricket performance data is complicated, and Amit figured out how to present it in a way that players and coaches can actually understand. Every screen felt considered. He was easy to work with and always open to feedback.",
  },
  {
    name: "Hardik Panchal",
    role: "Senior Technical PM, NetApp",
    avatar: hardik,
    content:
      "We had dashboards that were cluttered and hard to navigate. Amit came in, understood the problem quickly, and redesigned them in a way that made the whole experience feel lighter. The team noticed the difference immediately.",
  },
  {
    name: "Kunal Abhishek",
    role: "Co-Founder, SportzEngage",
    avatar: kunal,
    content:
      "Amit helped us move from a rough idea to something we could actually test with users. His prototypes were detailed enough that we could validate quickly and iterate fast. He asks good questions before he starts designing.",
  },
  {
    name: "Rono Chakravarty",
    role: "Head of Creative, MPL",
    avatar: rono,
    content:
      "Good eye for visual balance. Amit knows when to add and when to pull back — which is rarer than you'd think. He delivered work that looked polished and professional without us having to ask for revisions multiple times.",
  },
];

const marqueeTestimonials = [...testimonials, ...testimonials, ...testimonials];

export function Testimonials() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      id="testimonials"
      className="relative py-24 md:py-32 bg-white overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Header — same pattern as all sections */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-mono uppercase tracking-widest text-[#1e60ff] mb-4"
            >
              Testimonials
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-semibold text-black tracking-tighter leading-none"
            >
              What clients{" "}
              <span className="text-gray-400">say</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-lg text-gray-500 max-w-xs font-light leading-relaxed"
          >
            From the people I've actually worked with — founders, PMs, and
            creative leads.
          </motion.p>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative w-full overflow-hidden pb-4">

        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div
          className="flex gap-5 w-max px-6 animate-marquee"
          style={{ animationPlayState: isPaused ? "paused" : "running" }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {marqueeTestimonials.map((t, index) => (
            <div
              key={index}
              className="group relative w-[340px] md:w-[420px] flex-shrink-0 bg-gray-50 border border-gray-100 rounded-[28px] p-8 flex flex-col justify-between hover:bg-white hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1 transition-all duration-400 cursor-default"
            >
              {/* Quote mark */}
              <span className="text-5xl font-serif leading-none text-gray-200 mb-2 block select-none">
                "
              </span>

              {/* Content */}
              <p className="text-gray-600 text-base font-light leading-relaxed mb-8 flex-1">
                {t.content}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm grayscale group-hover:grayscale-0 transition-all duration-500 flex-shrink-0"
                />
                <div>
                  <p className="text-sm font-semibold text-black tracking-tight group-hover:text-[#1e60ff] transition-colors duration-300">
                    {t.name}
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mt-0.5">
                    {t.role}
                  </p>
                </div>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-8 right-8 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#1e60ff]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}