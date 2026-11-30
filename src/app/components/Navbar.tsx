import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, X, FileText, CalendarDays, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { ResumeModal } from "./ResumeModal";
import FaviconImg from "@/assets/Favicon-A.png";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
  ];

  const scrollToSection = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);

    const targetEl = document.querySelector(href);
    if (window.__lenis && targetEl) {
      window.__lenis.scrollTo(targetEl as HTMLElement, { offset: -70, duration: 1.2 });
      return;
    }

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    } else {
      document.querySelector(href)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300 flex justify-center py-4 px-3 sm:px-6">
        <nav
          className={`relative flex items-center justify-between px-4 sm:px-6 transition-all duration-300 ease-in-out ${
            scrolled
              ? "w-full max-w-6xl rounded-2xl bg-white/85 dark:bg-gray-900/85 backdrop-blur-xl border border-gray-200/70 dark:border-gray-800 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.4)] py-3"
              : "w-full max-w-7xl bg-transparent py-3"
          }`}
        >
          {/* Brand Logo & Title */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              if (window.__lenis) {
                window.__lenis.scrollTo(0, { duration: 1.2 });
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="group flex items-center gap-2.5"
          >
            <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center shrink-0">
              <img src={FaviconImg} alt="Amit Singh" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-base font-bold text-gray-900 dark:text-white tracking-tight leading-none group-hover:text-[#1e60ff] dark:group-hover:text-blue-400 transition-colors">
                Amit Singh
              </span>
              <span className="text-[10px] font-mono text-gray-500 dark:text-gray-400 tracking-wider uppercase mt-1">
                Technical PM
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-600 dark:text-gray-300 hover:text-[#1e60ff] dark:hover:text-blue-400 transition-colors relative py-1"
              >
                {link.label}
              </a>
            ))}

            <div className="h-4 w-[1px] bg-gray-200 dark:bg-gray-800" />

            {/* Interactive Resume Button */}
            <button
              onClick={() => setIsResumeOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-gray-200 dark:border-gray-700 bg-gray-50/80 dark:bg-gray-800/80 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 transition-all shadow-2xs cursor-pointer"
            >
              <FileText size={13} className="text-[#1e60ff] dark:text-blue-400" />
              <span>Resume (PDF)</span>
            </button>

            {/* Light / Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? <Sun size={15} className="text-yellow-400" /> : <Moon size={15} />}
            </button>

            {/* Book Call / Contact */}
            <a
              href="https://cal.com/iamit7245/15min"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-black dark:bg-white text-white dark:text-black text-xs font-semibold rounded-full hover:bg-[#1e60ff] dark:hover:bg-[#1e60ff] dark:hover:text-white transition-all active:scale-95 shadow-sm"
            >
              <CalendarDays size={13} />
              Book 15m Call
            </a>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Theme Toggle Mobile */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-1.5 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200 transition-colors"
            >
              {theme === "dark" ? <Sun size={15} className="text-yellow-400" /> : <Moon size={15} />}
            </button>

            <button
              onClick={() => setIsResumeOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-[#1e60ff] dark:text-blue-400 border border-blue-100 dark:border-blue-900"
            >
              <FileText size={13} />
              <span>CV</span>
            </button>

            <button
              className="p-1.5 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Mobile Dropdown */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="absolute top-full left-0 right-0 mt-3 p-5 bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl rounded-2xl border border-gray-100 dark:border-gray-800 shadow-2xl lg:hidden flex flex-col gap-3 items-stretch"
              >
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-base font-semibold text-gray-800 dark:text-gray-200 hover:text-[#1e60ff] dark:hover:text-blue-400 transition-colors py-1"
                  >
                    {link.label}
                  </a>
                ))}

                <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex flex-col gap-2">
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsResumeOpen(true);
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 font-semibold text-sm rounded-xl"
                  >
                    <FileText size={15} className="text-[#1e60ff] dark:text-blue-400" />
                    Interactive CV & Resume
                  </button>

                  <a
                    href="https://cal.com/iamit7245/15min"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1e60ff] text-white font-semibold text-sm rounded-xl"
                  >
                    <CalendarDays size={15} />
                    Book a 15-min Call
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>

      {/* Global Interactive Resume Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  );
}
