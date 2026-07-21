import { ArrowUpRight } from "lucide-react";
import Amit from "@/assets/Profile-Image.png";

const stats = [
  { val: "1.5", unit: "yrs", label: "Experience" },
  { val: "9", unit: "+", label: "Projects" },
  { val: "5", unit: "+", label: "Happy Clients" },
];

export function About() {
  return (
    <section id="about" className="relative py-20 md:py-28 overflow-hidden bg-white">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* ── IMAGE SIDE ── */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            {/* Outer wrapper — extra top padding so pin head has room */}
            <div className="relative w-full max-w-[320px] mt-10">

              {/* Photo card — rotated like a pinned print */}
              <div
                className="relative bg-white rounded-sm overflow-visible"
                style={{
                  transform: "rotate(-2deg)",
                  boxShadow: "4px 6px 20px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.10)",
                  padding: "10px 10px 52px 10px",
                }}
              >
                {/* Red pushpin — head only visible above card, needle hidden inside */}
                <div
                  className="absolute left-1/2 z-30"
                  style={{
                    top: "-15px",
                    transform: "translateX(-50%)",
                  }}
                >
                  <div style={{
                    width: "30px",
                    height: "30px",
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
                      width: "10px",
                      height: "8px",
                      borderRadius: "50%",
                      background: "radial-gradient(ellipse, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.05) 100%)",
                      transform: "rotate(-22deg)",
                    }} />
                  </div>
                </div>
                {/* Photo */}
                <img
                  src={Amit}
                  alt="Amit Singh — Product Designer"
                  className="w-full object-cover object-top rounded-sm"
                  style={{ height: "400px" }}
                />

                {/* Handwritten caption area below photo */}
                <div className="absolute bottom-0 inset-x-0 px-3 py-3 text-center">
                  <p className="handwrite text-base font-bold text-gray-800 leading-tight">Amit Singh</p>
                  <p className="handwrite text-sm text-gray-500">Product Designer · Bengaluru</p>
                </div>
              </div>

              {/* Second photo card peeking behind — slight offset */}
              <div
                className="absolute inset-0 bg-white rounded-sm -z-10"
                style={{
                  transform: "rotate(2.5deg)",
                  boxShadow: "2px 4px 12px rgba(0,0,0,0.10)",
                  padding: "10px 10px 52px 10px",
                }}
              />
            </div>
          </div>

          {/* ── TEXT SIDE ── */}
          <div className="order-2 lg:order-1">
            <p className="text-xs font-mono uppercase tracking-widest text-[#1e60ff] mb-4">
              About Me
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold text-black tracking-tighter leading-tight mb-6">
              Designer who
              <br />
              <span className="text-gray-400">keeps it simple.</span>
            </h2>

            <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-4 font-light">
              I'm Amit, a product designer based in Bengaluru. For the past 1.5 years I've been working with early-stage startups - designing health apps, student tools, and sports tech from scratch.
            </p>

            <p className="text-base text-gray-500 leading-relaxed mb-10 font-light">
              I like getting involved early, when things are messy and the right design decisions actually matter. I work mostly in Figma and stay close to the product side - not just the visuals.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 mb-10 border border-gray-100 rounded-2xl p-5">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="text-3xl font-semibold text-black tracking-tight leading-none">
                    {s.val}<span className="text-xl text-[#1e60ff]">{s.unit}</span>
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-2">{s.label}</p>
                </div>
              ))}
            </div>

            <a
              href="https://cal.com/iamit7245/15min"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-7 py-3 rounded-full border border-black text-base text-black hover:bg-black hover:text-white transition-colors duration-200"
            >
              Book a Call
              <ArrowUpRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
