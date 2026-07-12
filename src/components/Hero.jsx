import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { Suspense, useState, useEffect } from "react";
import Earth from "./Earth";
import FloatingCubes from "./FloatingCubes";
import { FiArrowDown, FiGithub, FiLinkedin } from "react-icons/fi";

const roles = [
  "Full Stack Developer",
  "MERN Stack Specialist",
  "React.js Expert",
  "Backend Engineer",
  "Problem Solver",
];

function TypeWriter() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  return (
    <span className="text-accent-green">
      {displayed}
      <span className="typewriter-cursor h-7 md:h-9 align-middle inline-block" />
    </span>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Canvas */}
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.2} />
            <directionalLight position={[5, 3, 5]} intensity={1.2} color="#4ade80" />
            <pointLight position={[-5, -3, -5]} intensity={0.4} color="#00bfff" />
            <pointLight position={[0, 5, 0]} intensity={0.3} color="#a78bfa" />
            <Stars radius={120} depth={60} count={4000} factor={4} saturation={0} fade speed={1} />
            <Earth />
            <FloatingCubes />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={0.4}
              maxPolarAngle={Math.PI / 1.8}
              minPolarAngle={Math.PI / 2.5}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient overlays */}
      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-[#030303] to-transparent z-10" />
      <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-[#030303]/70 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#030303]/30 via-transparent to-[#030303]/30 z-10" />

      {/* Main content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent-green/20 bg-accent-green/5 backdrop-blur-sm mb-8 animate-fade-in-up opacity-0">
          <span className="green-dot" />
          <span className="font-code text-accent-green text-xs tracking-widest">AVAILABLE FOR WORK</span>
        </div>

        {/* Greeting */}
        <p className="text-gray-500 font-code text-sm md:text-base tracking-[0.3em] mb-3 animate-fade-in-up opacity-0 delay-100">
          &lt; Hello &gt; I'm
        </p>

        {/* Name */}
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-4 animate-fade-in-up opacity-0 delay-200 tracking-tight">
          <span className="gradient-text">Ahassam</span>
        </h1>

        {/* Typewriter role */}
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-300 mb-6 animate-fade-in-up opacity-0 delay-300 min-h-[2.5rem]">
          <TypeWriter />
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto mb-10 animate-fade-in-up opacity-0 delay-400 leading-relaxed">
          I craft exceptional digital experiences at the intersection of{" "}
          <span className="text-gray-400">design</span> &amp;{" "}
          <span className="text-gray-400">engineering</span>. Turning complex
          problems into elegant, scalable solutions.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12 animate-fade-in-up opacity-0 delay-500">
          <a href="#projects" className="btn-primary">
            View My Work
          </a>
          <a href="#contact" className="btn-outline">
            Get In Touch
          </a>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-5 animate-fade-in-up opacity-0 delay-600">
          <a
            href="https://github.com/ahsamabbasi1133"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-gray-600 hover:text-accent-green transition-all duration-300 text-sm font-code hover:-translate-y-0.5 hover:drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]"
          >
            <FiGithub className="text-lg" /> GitHub
          </a>
          <div className="w-px h-4 bg-gray-700" />
          <a
            href="https://www.linkedin.com/in/ahsam-abbasi1133"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-gray-600 hover:text-[#00bfff] transition-all duration-300 text-sm font-code hover:-translate-y-0.5 hover:drop-shadow-[0_0_8px_rgba(0,191,255,0.5)]"
          >
            <FiLinkedin className="text-lg" /> LinkedIn
          </a>
        </div>
      </div>

      {/* Scroll arrow */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <a
          href="#about"
          className="flex flex-col items-center gap-1 text-gray-700 hover:text-accent-green transition-colors group"
        >
          <span className="font-code text-xs tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">SCROLL</span>
          <FiArrowDown className="text-xl" />
        </a>
      </div>
    </section>
  );
}