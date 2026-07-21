import { ArrowUpRight } from "lucide-react";
import Amit from "@/assets/Profile-Image.png";

const skills = [
  "UX Research",
  "UI Design",
  "Design Systems",
  "Wireframing",
  "Prototyping",
  "Mobile Apps",
  "Web Apps",
];

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 overflow-hidden bg-white"
    >
      {/* Dot background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* LEFT — Text content */}
          <div className="order-2 lg:order-1">
            <p className="text-xs font-mono uppercase tracking-widest text-[#1e60ff] mb-4">
              About Me
            </p>

            <h2 className="text-5xl md:text-6xl font-semibold text-black tracking-tighter leading-none mb-8">
              Designer who
              <br />
              <span className="text-gray-400">keeps it simple.</span>
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed mb-10 max-w-lg font-light">
              I'm Amit Singh, a Product Designer based in Bengaluru. I work with
              startups and small teams to design products that are easy to use
              and good to look at — from the first sketch to a finished,
              shippable product.
            </p>

            <div className="mb-10">
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">
                What I do
              </p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full border border-gray-200 text-sm text-gray-600 bg-gray-50 hover:border-[#1e60ff] hover:text-[#1e60ff] transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-6">
              <a
                href="https://cal.com/iamit7245/15min"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-mono uppercase tracking-widest text-black border-b border-black pb-0.5 hover:text-[#1e60ff] hover:border-[#1e60ff] transition-colors duration-200"
              >
                Book a Call
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>

          {/* RIGHT — Image card */}
          <div className="relative flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative w-full max-w-sm">
              <div className="rounded-[20px] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.1)] hover:shadow-[0_30px_80px_rgba(30,96,255,0.15)] transition-shadow duration-300">
                <img
                  src={Amit}
                  alt="Amit Singh — Product Designer"
                  className="w-full h-[480px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
