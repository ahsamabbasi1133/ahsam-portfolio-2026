import { FiBriefcase, FiBookOpen, FiExternalLink } from "react-icons/fi";

const experiences = [
  {
    title: "Backend Development Intern",
    company: "Evamp & Saanga",
    companyUrl: "https://evampsaanga.com/",
    period: "2026",
    type: "Internship",
    description:
      "Built backend APIs and server-side applications using Node.js and Express.js. Developed an Employee Management System with JWT authentication and Role-Based Access Control (RBAC), structured using the MVC architecture for better code organization and scalability. Designed database schemas with MongoDB and Mongoose, and worked with MySQL for relational database operations.",
    tags: ["Node.js", "Express.js", "MongoDB", "MySQL", "JWT", "RBAC", "MVC"],
    highlight: "Company Management System with RBAC",
  },
  {
    title: "Frontend Development Intern",
    company: "Crafting Colons",
    companyUrl: "https://maps.app.goo.gl/npuxLgZHUQqqn1qB7",
    period: "2024",
    type: "Internship",
    description:
      "Built responsive and user-friendly web interfaces using HTML, CSS, Bootstrap, and JavaScript. Developed modern single-page applications (SPAs) using React.js and created optimized, dynamic web applications with Next.js.",
    tags: ["HTML", "CSS", "Bootstrap", "JavaScript", "React.js", "Next.js"],
    highlight: "Multiple SPAs with React.js",
  },
  {
    title: "Machine Learning Intern",
    company: "The Spark Foundation",
    companyUrl: "https://maps.app.goo.gl/G99Wu6isSq1WPFTZ9",
    period: "2024",
    type: "Remote Internship",
    description:
      "Worked on basic data analysis and implemented supervised machine learning models. Gained hands-on experience with Python, using pandas and scikit-learn for data processing, analysis, and model building.",
    tags: ["Python", "pandas", "scikit-learn", "Supervised Learning", "Data Analysis"],
    highlight: "Prediction models using scikit-learn",
  },
];

const education = [
  {
    title: "Bachelor of Science in Computer Science",
    institution: "University",
    period: "Graduated 2025",
    description:
      "Completed my graduation in Computer Science with a focus on software engineering, data structures, algorithms, and full-stack web development. Built my Final Year Project 'Smart Dining Hub' — a complete MERN stack restaurant management system with AI chatbot.",
    grade: "BS(CS)",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      {/* Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00bfff]/4 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-green/4 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Heading */}
        <div className="mb-20">
          <p className="section-tag">
            <span className="green-dot" />
            MY JOURNEY
          </p>
          <h2 className="section-heading">
            Experience & <span className="gradient-text">Education</span>
          </h2>
        </div>

        {/* Work Experience */}
        <div className="mb-20">
          <h3 className="flex items-center gap-3 text-gray-400 text-sm font-code tracking-widest uppercase mb-10">
            <FiBriefcase className="text-accent-green text-lg" />
            Work Experience
            <span className="flex-1 h-px bg-white/5" />
          </h3>

          <div className="vertical-timeline">
            {experiences.map((exp, i) => (
              <div key={i} className="timeline-item group">
                <div className="glass-card p-8 md:p-10 hover:border-accent-green/20">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-white group-hover:text-accent-green transition-colors">
                        {exp.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[#00bfff] text-sm font-semibold">{exp.company}</span>
                        <a href={exp.companyUrl} className="text-gray-700 hover:text-[#00bfff] transition-colors">
                          <FiExternalLink className="text-xs" />
                        </a>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="text-accent-green font-code text-xs bg-accent-green/8 border border-accent-green/20 px-3 py-1.5 rounded-full">
                        {exp.period}
                      </span>
                      <span className="text-gray-600 font-code text-xs">{exp.type}</span>
                    </div>
                  </div>

                  <p className="text-gray-500 text-sm leading-[1.8] mb-5">{exp.description}</p>

                  {/* Highlight */}
                  <div className="flex items-center gap-2 mb-5 py-3 px-4 rounded-xl bg-accent-green/4 border border-accent-green/10">
                    <span className="text-accent-green text-xs">✦</span>
                    <p className="text-accent-green/80 text-xs font-code">Key Achievement: {exp.highlight}</p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="tag-chip">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <h3 className="flex items-center gap-3 text-gray-400 text-sm font-code tracking-widest uppercase mb-10">
            <FiBookOpen className="text-accent-green text-lg" />
            Education
            <span className="flex-1 h-px bg-white/5" />
          </h3>

          <div className="vertical-timeline">
            {education.map((edu, i) => (
              <div key={i} className="timeline-item group">
                <div className="glass-card p-8 md:p-10 hover:border-accent-green/20">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-white group-hover:text-accent-green transition-colors">
                        {edu.title}
                      </h4>
                      <p className="text-[#00bfff] text-sm font-semibold mt-1">{edu.institution}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="text-accent-green font-code text-xs bg-accent-green/8 border border-accent-green/20 px-3 py-1.5 rounded-full">
                        {edu.period}
                      </span>
                      <span className="text-purple-400 font-code text-xs border border-purple-400/20 bg-purple-400/8 px-3 py-1 rounded-full">
                        {edu.grade}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm leading-[1.8]">{edu.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}