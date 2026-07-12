import {
  FaReact, FaNodeJs, FaServer, FaCode, FaPython, FaKey, FaGitAlt, FaDocker, FaFigma,
} from "react-icons/fa";
import {
  SiNextdotjs, SiTypescript, SiMysql, SiPostman, SiJavascript, SiTailwindcss,
  SiMongodb, SiFirebase, SiExpress, SiHtml5, SiVercel, SiGithub,
} from "react-icons/si";

const skillCategories = [
  {
    title: "Frontend",
    emoji: "🎨",
    gradient: "from-accent-green/20 to-[#00bfff]/10",
    borderColor: "rgba(74,222,128,0.2)",
    skills: [
      { name: "React.js", icon: <FaReact />, level: 90 },
      { name: "Next.js", icon: <SiNextdotjs />, level: 85 },
      { name: "TypeScript", icon: <SiTypescript />, level: 75 },
      { name: "JavaScript", icon: <SiJavascript />, level: 92 },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, level: 88 },
      { name: "HTML5", icon: <SiHtml5 />, level: 95 },
    ],
  },
  {
    title: "Backend",
    emoji: "⚙️",
    gradient: "from-[#00bfff]/20 to-purple-500/10",
    borderColor: "rgba(0,191,255,0.2)",
    skills: [
      { name: "Node.js", icon: <FaNodeJs />, level: 88 },
      { name: "Express.js", icon: <SiExpress />, level: 85 },
      { name: "REST APIs", icon: <FaServer />, level: 90 },
      { name: "JWT Auth", icon: <FaKey />, level: 85 },
      { name: "Python", icon: <FaPython />, level: 70 },
      { name: "MongoDB", icon: <SiMongodb />, level: 82 },
      { name: "MySQL", icon: <SiMysql />, level: 75 },
      { name: "Firebase", icon: <SiFirebase />, level: 72 },
    ],
  },
  {
    title: "Tools & DevOps",
    emoji: "🛠️",
    gradient: "from-purple-500/20 to-accent-green/10",
    borderColor: "rgba(167,139,250,0.2)",
    skills: [
      { name: "Git", icon: <FaGitAlt />, level: 88 },
      { name: "GitHub", icon: <SiGithub />, level: 90 },
      { name: "Postman", icon: <SiPostman />, level: 85 },
      { name: "Docker", icon: <FaDocker />, level: 65 },
      { name: "Vercel", icon: <SiVercel />, level: 88 },
      { name: "Figma", icon: <FaFigma />, level: 70 },
      { name: "VS Code", icon: <FaCode />, level: 95 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent-green/4 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <div className="mb-20 text-center">
          <p className="section-tag justify-center">
            <span className="green-dot" />
            WHAT I KNOW
          </p>
          <h2 className="section-heading">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subheading mx-auto text-center mt-4">
            A curated set of technologies I've mastered through real-world projects and internships.
          </p>
        </div>

        {/* Categories grid */}
        <div className="grid md:grid-cols-3 gap-7">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="glow-card p-8 group"
              style={{ "--border-color": cat.borderColor }}
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-8">
                <span className="text-2xl">{cat.emoji}</span>
                <div>
                  <h3 className="text-lg font-bold text-white">{cat.title}</h3>
                  <p className="text-xs text-gray-600 font-code">{cat.skills.length} technologies</p>
                </div>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="skill-badge group/badge">
                    <span className="text-accent-green text-base transition-transform group-hover/badge:scale-110 duration-300">
                      {skill.icon}
                    </span>
                    <span className="relative z-10">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom: Currently Learning */}
        <div className="mt-10 glow-card p-6">
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <p className="text-xs font-code text-gray-600 tracking-widest mb-1">CURRENTLY EXPLORING</p>
              <p className="text-white font-semibold">Always learning & growing 🚀</p>
            </div>
            <div className="flex flex-wrap gap-3 ml-auto">
              {["GraphQL", "Redis", "Kubernetes", "AWS"].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-10 bg-white/3 border border-white/5 text-gray-500 text-xs font-code flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}