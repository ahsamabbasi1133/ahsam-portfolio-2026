import { FiGithub, FiLinkedin, FiHeart, FiCode, FiArrowUp } from "react-icons/fi";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden border-t border-white/5 pt-16 pb-8 px-6">
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-accent-green/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Top section */}
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-accent-green/10 border border-accent-green/30 flex items-center justify-center">
                <span className="text-accent-green font-bold text-lg font-code">A</span>
              </div>
              <span className="text-white font-bold text-lg">
                ahsam<span className="text-accent-green">.</span>dev
              </span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Full Stack Developer crafting exceptional digital experiences with MERN Stack, Next.js, and modern web technologies.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-code text-gray-600 tracking-widest mb-5 uppercase">Quick Links</p>
            <div className="grid grid-cols-2 gap-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-500 text-sm hover:text-accent-green transition-colors hover:translate-x-1 inline-block transition-transform duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <p className="text-xs font-code text-gray-600 tracking-widest mb-5 uppercase">Connect</p>
            <div className="flex flex-col gap-4">
              <a
                href="https://github.com/ahsamabbasi1133"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-gray-500 hover:text-accent-green transition-all duration-300 group"
              >
                <div className="w-9 h-9 rounded-lg bg-white/3 border border-white/5 flex items-center justify-center group-hover:border-accent-green/30 group-hover:bg-accent-green/8 transition-all">
                  <FiGithub />
                </div>
                <span className="text-sm">GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/ahsam-abbasi1133"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-gray-500 hover:text-[#00bfff] transition-all duration-300 group"
              >
                <div className="w-9 h-9 rounded-lg bg-white/3 border border-white/5 flex items-center justify-center group-hover:border-[#00bfff]/30 group-hover:bg-[#00bfff]/8 transition-all">
                  <FiLinkedin />
                </div>
                <span className="text-sm">LinkedIn</span>
              </a>
              <a
                href="mailto:tech.ahsam143@email.com"
                className="flex items-center gap-3 text-gray-500 hover:text-purple-400 transition-all duration-300 group"
              >
                <div className="w-9 h-9 rounded-lg bg-white/3 border border-white/5 flex items-center justify-center group-hover:border-purple-400/30 group-hover:bg-purple-400/8 transition-all text-sm">
                  ✉
                </div>
                <span className="text-sm">Email Me</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-700 text-sm flex items-center gap-1.5">
            © {new Date().getFullYear()} Ahassam Shafiq. Built with
            <FiHeart className="text-red-500 text-xs animate-pulse" />
            using
            <FiCode className="text-accent-green text-xs" />
            React & Three.js
          </p>

          {/* Scroll to top */}
          <button
            onClick={scrollTop}
            className="flex items-center gap-2 text-gray-600 hover:text-accent-green transition-all text-sm group"
          >
            <span>Back to top</span>
            <div className="w-7 h-7 rounded-lg border border-white/5 flex items-center justify-center group-hover:border-accent-green/30 group-hover:bg-accent-green/8 group-hover:-translate-y-0.5 transition-all">
              <FiArrowUp className="text-xs" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}