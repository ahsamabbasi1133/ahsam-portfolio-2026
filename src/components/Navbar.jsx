import { useState, useEffect } from "react";
import { FiMenu, FiX, FiGithub, FiLinkedin, FiDownload } from "react-icons/fi";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section tracking
  useEffect(() => {
    const sections = navLinks.map((l) => l.href.slice(1));
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.4 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "nav-glass py-3" : "py-5 bg-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-accent-green/10 border border-accent-green/30 flex items-center justify-center transition-all group-hover:bg-accent-green/20 group-hover:shadow-[0_0_20px_rgba(74,222,128,0.3)]">
              <span className="text-accent-green font-bold text-lg font-code">A</span>
            </div>
            <span className="text-white font-bold text-lg tracking-tight hidden sm:block">
              ahsam<span className="text-accent-green">.</span>dev
            </span>
          </a>

          {/* Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`nav-link uppercase tracking-wider ${activeSection === link.href.slice(1) ? "active" : ""
                  }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://github.com/ahsamabbasi1133"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-accent-green text-xl transition-all duration-300 hover:-translate-y-0.5 hover:drop-shadow-[0_0_8px_rgba(74,222,128,0.6)]"
            >
              <FiGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/ahsam-abbasi1133"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-[#00bfff] text-xl transition-all duration-300 hover:-translate-y-0.5 hover:drop-shadow-[0_0_8px_rgba(0,191,255,0.6)]"
            >
              <FiLinkedin />
            </a>
            <a
              href="/ahassam.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-sm py-2.5 px-5"
            >
              <FiDownload className="text-sm" /> CV
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white text-2xl hover:text-accent-green transition-colors p-1"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <FiMenu />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`mobile-overlay ${mobileOpen ? "open" : ""}`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        <button
          className="absolute top-6 right-6 text-gray-400 hover:text-white text-2xl transition-colors"
          onClick={() => setMobileOpen(false)}
        >
          <FiX />
        </button>

        {/* Mobile logo */}
        <div className="mb-10 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent-green/10 border border-accent-green/30 flex items-center justify-center">
            <span className="text-accent-green font-bold font-code">A</span>
          </div>
          <span className="text-white font-bold tracking-tight">
            ahsam<span className="text-accent-green">.</span>dev
          </span>
        </div>

        <div className="flex flex-col gap-5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-base font-medium transition-colors ${activeSection === link.href.slice(1)
                ? "text-accent-green"
                : "text-gray-400 hover:text-white"
                }`}
              onClick={() => setMobileOpen(false)}
            >
              <span className="font-code text-accent-green/40 text-xs mr-2">0{navLinks.findIndex(l => l.href === link.href) + 1}.</span>
              {link.name}
            </a>
          ))}

          <div className="flex items-center gap-4 mt-6 pt-6 border-t border-white/5">
            <a
              href="https://github.com/ahsamabbasi1133"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-accent-green text-xl transition-colors"
            >
              <FiGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/ahsam-abbasi1133"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-[#00bfff] text-xl transition-colors"
            >
              <FiLinkedin />
            </a>
          </div>
          <a href="/ahassam.pdf" target="_blank" rel="noreferrer" className="btn-primary text-center mt-2">
            <FiDownload /> CV
          </a>
        </div>
      </div>
    </>
  );
}