import { FiAward, FiExternalLink, FiCalendar } from "react-icons/fi";
import { SiCoursera } from "react-icons/si";

const certifications = [
  {
    title: "IBM Full Stack Software Developer Professional Certificate",
    issuer: "IBM — Coursera",
    icon: <FiAward />,
    link: "#",
    date: "2026",
    category: "Full Stack",
    color: "blue",
  },
  {
    title: "Full Stack Software Developer Assessment",
    issuer: "Coursera",
    code: "YZ0EOXMJ5JTY",
    icon: <SiCoursera />,
    link: "https://coursera.org/verify/YZ0EOXMJ5JTY",
    date: "2026",
    category: "Full Stack",
    color: "blue",
  },
  {
    title: "Frontend Development",
    issuer: "Crafting Colons",
    code: "CIU-SM24-02",
    icon: <FiAward />,
    link: "#",
    date: "2024",
    category: "Frontend",
    color: "green",
  },
  {
    title: "Software Developer Career and Interview Preparation",
    issuer: "IBM",
    code: "3DHL9DGMOKNM",
    icon: <FiAward />,
    link: "https://coursera.org/verify/3DHL9DGMOKNM",
    date: "2026",
    category: "Career",
    color: "purple",
  },
  {
    title: "Backend Development",
    issuer: "Evamp & Saanga",
    icon: <FiAward />,
    link: "#",
    date: "2026",
    category: "Backend",
    color: "green",
  },
  {
    title: "Developing Front-End Apps with React",
    issuer: "IBM",
    code: "TZ22LYDZK8AD",
    icon: <FiAward />,
    link: "https://coursera.org/verify/TZ22LYDZK8AD",
    date: "2026",
    category: "Frontend",
    color: "green",
  },
  {
    title: "Git and GitHub",
    issuer: "Coursera",
    code: "YYF1SO7NYFJA",
    icon: <SiCoursera />,
    link: "https://coursera.org/verify/YYF1SO7NYFJA",
    date: "2026",
    category: "Tools",
    color: "orange",
  },
  {
    title: "Developing Back-End Apps with Node.js and Express",
    issuer: "IBM",
    icon: <FiAward />,
    link: "#",
    date: "2026",
    category: "Backend",
    color: "green",
  },
  {
    title: "Python for Data Science, AI & Development",
    issuer: "Coursera",
    icon: <SiCoursera />,
    link: "#",
    date: "2026",
    category: "AI/ML",
    color: "purple",
  },
  {
    title: "Django Application Development with SQL and Databases",
    issuer: "Coursera",
    icon: <SiCoursera />,
    link: "#",
    date: "2026",
    category: "Backend",
    color: "green",
  },
];

const colorMap = {
  green: { badge: "bg-accent-green/8 border-accent-green/20 text-accent-green", icon: "bg-accent-green/8 border-accent-green/15 text-accent-green" },
  blue: { badge: "bg-[#00bfff]/8 border-[#00bfff]/20 text-[#00bfff]", icon: "bg-[#00bfff]/8 border-[#00bfff]/15 text-[#00bfff]" },
  purple: { badge: "bg-purple-500/8 border-purple-500/20 text-purple-400", icon: "bg-purple-500/8 border-purple-500/15 text-purple-400" },
  orange: { badge: "bg-orange-400/8 border-orange-400/20 text-orange-400", icon: "bg-orange-400/8 border-orange-400/15 text-orange-400" },
};

export default function Certifications() {
  const categories = [...new Set(certifications.map((c) => c.category))];

  return (
    <section id="certifications" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-green/4 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-500/4 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Heading */}
        <div className="mb-20 text-center">
          <p className="section-tag justify-center">
            <span className="green-dot" />
            ACHIEVEMENTS
          </p>
          <h2 className="section-heading">
            My <span className="gradient-text">Certifications</span>
          </h2>
          <p className="section-subheading mx-auto mt-4">
            {certifications.length}+ certifications from IBM, Coursera, and industry partners.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          {[
            { num: "10+", label: "Total Certifications" },
            { num: "3", label: "Issuing Organizations" },
            { num: "2026", label: "Latest Achievement" },
          ].map((stat, i) => (
            <div key={i} className="glow-card p-5 text-center">
              <p className="text-2xl font-bold gradient-text mb-1">{stat.num}</p>
              <p className="text-gray-600 text-xs font-code">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Certifications list */}
        <div className="flex flex-col gap-4">
          {certifications.map((cert, i) => {
            const col = colorMap[cert.color] || colorMap.green;
            const hasLink = cert.link && cert.link !== "#";
            return (
              <div key={i} className="cert-card group">
                {/* Icon */}
                <div className={`cert-icon text-xl border ${col.icon}`}>
                  {cert.icon}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start gap-2 mb-1">
                    <h4 className="text-white font-semibold text-sm md:text-base leading-tight">
                      {cert.title}
                    </h4>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 mt-1.5">
                    <span className="text-gray-500 text-xs">{cert.issuer}</span>
                    {cert.code && (
                      <span className="text-gray-700 font-code text-xs">#{cert.code}</span>
                    )}
                    <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-md border font-code ${col.badge}`}>
                      {cert.category}
                    </span>
                    <span className="flex items-center gap-1 text-gray-700 text-xs">
                      <FiCalendar className="text-xs" /> {cert.date}
                    </span>
                  </div>
                </div>

                {/* Link */}
                <a
                  href={cert.link}
                  target={hasLink ? "_blank" : "_self"}
                  rel="noreferrer"
                  className={`text-xl flex-shrink-0 transition-all ${
                    hasLink
                      ? "text-gray-600 hover:text-accent-green group-hover:scale-110"
                      : "text-gray-800 cursor-default pointer-events-none"
                  }`}
                >
                  <FiExternalLink />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}