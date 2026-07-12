import { FiGithub, FiExternalLink, FiStar } from "react-icons/fi";

const projects = [
  {
    title: "Smart Dining Hub",
    description:
      "Full-stack restaurant management system with JWT & NextAuth authentication, AI chatbot (Gemini API), online ordering, reservations, and admin dashboard.",
    image: "/smart-dinning-hub.jpg",
    tags: ["Next.js", "Node.js", "MongoDB", "Gemini API", "JWT"],
    github: "https://github.com/ahsamabbasi1133/Smart-Dining-HUB",
    live: "https://smart-dining-hub.vercel.app/",
    featured: true,
    year: "2025",
    status: "live",
  },
  {
    title: "Iqra University Website Clone",
    description:
      "Pixel-perfect clone of Iqra University's official website, built to practice responsive design and modern CSS techniques.",
    image: "/Iqra-University.jpg",
    tags: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    github: "https://github.com/ahsamabbasi1133/iqra-university-website",
    live: "https://iqra-university-website.vercel.app/",
    featured: true,
    year: "2024",
    status: "live",
  },
  {
    title: "Ezitech Website Clone",
    description:
      "Accurate clone of Ezitech's website focusing on layout precision, responsive grids, and interactive UI elements.",
    image: "/Ezitech.jpg",
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
    github: "https://github.com/ahsamabbasi1133/Ezitech-HTMLCss-website",
    live: "https://ezitech-html-css-website.vercel.app/",
    featured: true,
    year: "2024",
    status: "live",
  },
  {
    title: "Company Management System",
    description:
      "A complete company management system with Role-Based Access Control (RBAC), REST APIs, secure authentication, and advanced backend logic.",
    image: "/CMs.jpg",
    tags: ["Node.js", "Express.js", "MongoDB", "JWT", "RBAC"],
    github: "https://github.com/ahsamabbasi1133",
    live: "#",
    featured: false,
    year: "2026",
    status: "completed",
  },
  {
    title: "Library Management System",
    description:
      "Console-based Java application for managing library operations including book issuance, returns, and inventory tracking.",
    image: "/LMS.jpg",
    tags: ["Java", "OOP", "Console App", "Logic Building"],
    github: "https://github.com/ahsamabbasi1133",
    live: "https://github.com/ahsamabbasi1133",
    featured: false,
    year: "2023",
    status: "completed",
  },
];

const statusConfig = {
  live: { color: "text-accent-green", bg: "bg-accent-green/10", border: "border-accent-green/20", dot: "bg-accent-green", label: "Live" },
  private: { color: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/20", dot: "bg-amber-400", label: "Private" },
  completed: { color: "text-[#00bfff]", bg: "bg-[#00bfff]/10", border: "border-[#00bfff]/20", dot: "bg-[#00bfff]", label: "Completed" },
};

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00bfff]/4 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/4 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <div className="mb-20 text-center">
          <p className="section-tag justify-center">
            <span className="green-dot" />
            WHAT I'VE BUILT
          </p>
          <h2 className="section-heading">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subheading mx-auto mt-4">
            A selection of real-world projects that showcase my skills and passion for building.
          </p>
        </div>

        {/* Featured Project — Large card */}
        {featured.map((project, i) => (
          <div key={i} className="glow-card overflow-hidden mb-8 group">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Image */}
              <div className="relative overflow-hidden lg:h-full h-[250px]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-75 saturate-90"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#030303]/60 hidden lg:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030303]/80 to-transparent lg:hidden" />
                
                {/* Star badge */}
                <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-amber-400/15 border border-amber-400/30 rounded-full">
                  <FiStar className="text-amber-400 text-xs" />
                  <span className="text-amber-400 text-xs font-code font-semibold">FEATURED</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`flex items-center gap-1.5 text-xs font-code px-3 py-1 rounded-full border ${statusConfig[project.status].bg} ${statusConfig[project.status].border} ${statusConfig[project.status].color}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${statusConfig[project.status].dot} ${project.status === "live" ? "animate-pulse" : ""}`} />
                    {statusConfig[project.status].label}
                  </span>
                  <span className="text-gray-700 font-code text-xs">{project.year}</span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-accent-green transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-500 leading-[1.8] mb-6">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-chip">{tag}</span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline py-2.5 px-5 text-sm"
                  >
                    <FiGithub /> Code
                  </a>
                  {project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary py-2.5 px-5 text-sm"
                    >
                      <FiExternalLink /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Rest of projects — grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {rest.map((project, i) => (
            <div key={i} className="glass-card overflow-hidden group">
              {/* Image */}
              <div className="project-img-wrapper relative">
                <img src={project.image} alt={project.title} loading="lazy" />
                
                {/* Overlay on hover */}
                <div className="project-overlay">
                  <div className="flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-xl text-white text-sm hover:bg-accent-green hover:text-[#030303] transition-all font-semibold"
                    >
                      <FiGithub /> GitHub
                    </a>
                    {project.live !== "#" && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-accent-green text-[#030303] rounded-xl text-sm font-semibold hover:bg-white transition-all"
                      >
                        <FiExternalLink /> Live
                      </a>
                    )}
                  </div>
                </div>

                {/* Status badge */}
                <div className={`absolute top-3 right-3 flex items-center gap-1.5 text-xs font-code px-2.5 py-1 rounded-full border backdrop-blur-md ${statusConfig[project.status].bg} ${statusConfig[project.status].border} ${statusConfig[project.status].color}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${statusConfig[project.status].dot}`} />
                  {statusConfig[project.status].label}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-bold text-white group-hover:text-accent-green transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-gray-700 font-code text-xs">{project.year}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-lg bg-white/3 text-gray-600 border border-white/5 font-code">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://github.com/ahsamabbasi1133"
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            <FiGithub /> View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}