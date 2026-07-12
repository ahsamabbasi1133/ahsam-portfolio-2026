import { useEffect, useRef, useState } from "react";
import { FiCode, FiLayers, FiZap, FiMapPin, FiMail, FiDownload } from "react-icons/fi";

function CountUp({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const observed = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !observed.current) {
          observed.current = true;
          let start = 0;
          const end = parseInt(target);
          if (isNaN(end)) { setCount(target); return; }
          const duration = 1800;
          const step = duration / end;
          const timer = setInterval(() => {
            start += 1;
            setCount(start);
            if (start >= end) clearInterval(timer);
          }, step);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{typeof count === "number" ? count : target}{suffix}</span>;
}

const stats = [
  { icon: <FiCode className="text-xl" />, value: "5", suffix: "+", label: "Projects Completed", color: "accent-green" },
  { icon: <FiLayers className="text-xl" />, value: "3", suffix: "+", label: "Internships Done", color: "accent-blue" },
  { icon: <FiZap className="text-xl" />, value: "10", suffix: "+", label: "Certifications", color: "purple-400" },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent-green/4 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#00bfff]/4 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section heading */}
        <div className="mb-20">
          <p className="section-tag">
            <span className="green-dot" />
            INTRODUCTION
          </p>
          <h2 className="section-heading">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subheading mt-4">
            A passionate developer who loves turning ideas into impactful digital products.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-16 items-center">
          {/* Left: Text */}
          <div className="lg:col-span-3 space-y-6">
            <p className="text-gray-400 leading-[1.9] text-lg">
              I'm{" "}
              <span className="text-white font-semibold">Ahassam Shafiq</span>, a
              passionate Full Stack Developer who loves building modern web applications
              with real-world scalability. I graduated in Computer Science and I'm
              actively pushing my skills to an industry level.
            </p>
            <p className="text-gray-500 leading-[1.9] text-base">
              My journey started with HTML, CSS, and Bootstrap, and gradually I
              mastered JavaScript, React.js, and Next.js. On the backend, I work with
              Node.js, Express.js, and MongoDB making me a complete{" "}
              <span className="text-accent-green font-semibold">MERN Stack Developer</span>.
            </p>
            <p className="text-gray-500 leading-[1.9] text-base">
              I have practical experience in building REST APIs, Postman testing, JWT
              Authentication, Role-Based Access Control (RBAC), and secure backend
              systems. I follow clean, scalable coding practices.
            </p>

            {/* Info chips */}
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <FiMapPin className="text-accent-green" />
                <span>Islamabad, Pakistan</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <FiMail className="text-accent-green" />
                <span>tech.ahsam143@email.com</span>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a href="/ahassam.pdf" target="_blank" rel="noreferrer" className="btn-primary">
                <FiDownload /> Download CV
              </a>
              <a href="#contact" className="btn-outline">Get In Touch</a>
            </div>
          </div>

          {/* Right: Stats */}
          <div className="lg:col-span-2 grid grid-cols-1 gap-5">
            {stats.map((stat, i) => (
              <div key={i} className="glow-card p-7 group">
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 rounded-2xl bg-accent-green/8 border border-accent-green/15 flex items-center justify-center text-accent-green group-hover:bg-accent-green/15 transition-all duration-300 group-hover:shadow-[0_0_25px_rgba(74,222,128,0.2)]`}>
                    {stat.icon}
                  </div>
                  <div>
                    <p className="stat-number">
                      <CountUp target={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Currently working on */}
            <div className="glow-card p-6">
              <p className="text-xs font-code text-gray-600 tracking-widest mb-3">CURRENTLY BUILDING</p>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse" />
                <p className="text-gray-300 text-sm font-medium">Smart Dining Hub v2</p>
              </div>
              <div className="mt-3 h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-gradient-to-r from-accent-green to-[#00bfff] rounded-full" />
              </div>
              <p className="text-xs text-gray-600 mt-2 font-code">75% complete</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}