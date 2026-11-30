import React, { useState } from "react";
import { Linkedin, Mail, Twitter, CalendarDays, Phone, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { ResumeModal } from "./ResumeModal";
import FaviconImg from "@/assets/Favicon-A.png";

const EASE = [0.16, 1, 0.3, 1];

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills & Process" },
];

const socialLinks = [
  { icon: <Linkedin size={15} />, href: "https://www.linkedin.com/in/iamit7245/", label: "LinkedIn" },
  { icon: <Twitter size={15} />, href: "https://x.com/iamit7245", label: "Twitter / X" },
  { icon: <CalendarDays size={15} />, href: "https://cal.com/iamit7245/15min", label: "Book 15m Chat" },
  { icon: <Mail size={15} />, href: "mailto:amitmansingh2003@gmail.com", label: "amitmansingh2003@gmail.com" },
  { icon: <Phone size={15} />, href: "tel:+916387388712", label: "+91 6387388712" },
];

export function Footer() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <>
      <footer id="contact" className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800/80 transition-colors duration-300">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="max-w-6xl mx-auto px-5 lg:px-8 py-14 md:py-16"
        >

          {/* Top row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">

            {/* Left Identity (5 cols) */}
            <div className="md:col-span-5 space-y-4">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  if (window.__lenis) {
                    window.__lenis.scrollTo(0, { duration: 1.2 });
                  } else {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                className="group flex items-center gap-2.5 text-xl font-extrabold text-gray-950 dark:text-white tracking-tight"
              >
                <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center shrink-0">
                  <img src={FaviconImg} alt="Amit Singh" className="w-full h-full object-contain" />
                </div>
                <span>Amit Singh</span>
              </a>

              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-normal max-w-sm">
                Technical Product Manager building products at the intersection of product, design, and code.
              </p>

              <div className="pt-2 flex flex-col gap-2 text-xs">
                <a
                  href="mailto:amitmansingh2003@gmail.com"
                  className="inline-flex items-center gap-2 text-gray-800 dark:text-gray-300 hover:text-[#1e60ff] dark:hover:text-blue-400 font-medium transition-colors"
                >
                  <Mail size={14} className="text-[#1e60ff] dark:text-blue-400" />
                  amitmansingh2003@gmail.com
                </a>
                <a
                  href="tel:+916387388712"
                  className="inline-flex items-center gap-2 text-gray-800 dark:text-gray-300 hover:text-[#1e60ff] dark:hover:text-blue-400 font-medium transition-colors"
                >
                  <Phone size={14} className="text-[#1e60ff] dark:text-blue-400" />
                  +91 6387388712 (Bengaluru, India)
                </a>
              </div>

              {/* View Resume Button */}
              <div className="pt-2">
                <button
                  onClick={() => setIsResumeOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100 text-xs font-semibold transition-all cursor-pointer shadow-2xs"
                >
                  <FileText size={14} className="text-[#1e60ff] dark:text-blue-400" />
                  View & Download Resume (PDF)
                </button>
              </div>
            </div>

            {/* Quick Navigation (3 cols) */}
            <div className="md:col-span-3">
              <p className="text-xs font-mono uppercase tracking-widest text-gray-400 dark:text-gray-500 font-semibold mb-4">
                Directory
              </p>
              <ul className="flex flex-col gap-2.5">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white hover:translate-x-0.5 transition-all inline-block"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect & Socials (4 cols) */}
            <div className="md:col-span-4">
              <p className="text-xs font-mono uppercase tracking-widest text-gray-400 dark:text-gray-500 font-semibold mb-4">
                Connect & Schedule
              </p>
              <ul className="flex flex-col gap-3">
                {socialLinks.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-gray-700 dark:text-gray-300 hover:text-[#1e60ff] dark:hover:text-blue-400 transition-colors"
                    >
                      <span className="p-1.5 rounded-md bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300">
                        {s.icon}
                      </span>
                      <span className="font-medium">{s.label}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 p-4 rounded-xl bg-blue-50/60 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/60">
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-900 dark:text-blue-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Open to Opportunities
                </div>
                <p className="text-[11px] text-gray-600 dark:text-gray-400 mt-1 leading-relaxed">
                  Available for Technical PM, Product Management & Product Design engagements.
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-100 dark:border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400 dark:text-gray-500">
            <p>© {new Date().getFullYear()} Amit Singh. Designed & built with care.</p>
            <div className="flex items-center gap-2">
              <span>Bengaluru, Karnataka, India</span>
              <span>•</span>
              <a href="https://www.designwithamit.in" className="hover:text-gray-700 dark:hover:text-gray-300">designwithamit.in</a>
            </div>
          </div>

        </motion.div>
      </footer>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  );
}
