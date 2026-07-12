import { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let animId;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;
      }
      animId = requestAnimationFrame(animate);
    };

    const onEnter = () => ringRef.current?.classList.add("hovered");
    const onLeave = () => ringRef.current?.classList.remove("hovered");

    window.addEventListener("mousemove", onMove);
    const interactives = document.querySelectorAll("a, button, [data-cursor]");
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    animId = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}

function ScrollProgress() {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const progress = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setWidth(progress);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="scroll-progress" style={{ width: `${width}%` }} />;
}

function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-[#030303] flex items-center justify-center z-[9999]">
      <div className="text-center">
        {/* Animated Logo */}
        <div className="relative mb-10">
          <div className="w-24 h-24 mx-auto relative">
            <div className="absolute inset-0 rounded-full border-2 border-accent-green/20 animate-ping" />
            <div className="absolute inset-2 rounded-full border-2 border-accent-green/40" style={{ animation: "spin 2s linear infinite" }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl font-bold gradient-text">A</span>
            </div>
          </div>
        </div>

        {/* Name */}
        <p className="text-white font-bold text-2xl tracking-widest mb-2">AHASSAM SHAFIQ</p>
        <p className="text-gray-600 font-code text-xs tracking-[0.3em] mb-10">FULL STACK DEVELOPER</p>

        {/* Progress Bar */}
        <div className="w-64 mx-auto h-px bg-white/5 rounded-full overflow-hidden">
          <div className="loader-bar w-full" />
        </div>
        <p className="text-accent-green/40 font-code text-xs mt-4 tracking-widest">LOADING...</p>
      </div>

      {/* Background orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent-green/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent-blue/5 rounded-full blur-[120px] pointer-events-none" />
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <div className="bg-[#030303] min-h-screen relative">
      {/* Noise texture overlay */}
      <div className="noise-overlay" />
      
      {/* Custom cursor */}
      <CustomCursor />
      
      {/* Scroll progress */}
      <ScrollProgress />

      {/* Global ambient glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent-green/3 rounded-full blur-[200px] pointer-events-none z-0" />

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;