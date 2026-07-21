import React from "react";
import { Linkedin, Mail, Twitter, CalendarDays } from "lucide-react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Work" },
  { href: "#uishowcase", label: "UI Showcase" },
  { href: "#skills", label: "Skills" },
  { href: "#events", label: "Events" },
];

const socialLinks = [
  { icon: <Linkedin size={16} />, href: "https://www.linkedin.com/in/iamit7245/", label: "LinkedIn" },
  { icon: <Twitter size={16} />, href: "https://x.com/iamit7245", label: "Twitter" },
  { icon: <CalendarDays size={16} />, href: "https://cal.com/iamit7245/15min", label: "Book a call" },
  { icon: <Mail size={16} />, href: "mailto:amitmansingh2003@gmail.com", label: "Email" },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-white border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-5 lg:px-8 py-14 md:py-16">

        {/* Top row */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 mb-12">

          {/* Left — identity (full width on mobile, fixed on desktop) */}
          <div className="md:max-w-xs">
            <a href="#home" className="text-lg font-semibold text-black tracking-tight logo">
              Amit Singh
            </a>
            <p className="text-base text-gray-500 font-light leading-relaxed mt-3">
              Product designer focused on UX research, interface design, and building products people actually use.
            </p>
            <a
              href="mailto:amitmansingh2003@gmail.com"
              className="inline-block mt-4 text-base text-[#1e60ff] hover:underline"
            >
              amitmansingh2003@gmail.com
            </a>
          </div>

          {/* Pages + Connect — side by side on mobile, separate columns on desktop */}
          <div className="grid grid-cols-2 md:contents gap-10">

            {/* Nav */}
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-4">Pages</p>
              <ul className="flex flex-col gap-2.5">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-base text-gray-600 hover:text-black transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-4">Connect</p>
              <ul className="flex flex-col gap-2.5">
                {socialLinks.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 text-base text-gray-600 hover:text-black transition-colors duration-200"
                    >
                      {s.icon}
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Amit Singh. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            <p className="text-sm text-gray-400">Available for freelance & full-time roles</p>
          </div>
        </div>

      </div>
    </footer>
  );
}
