import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SkillsGrid from './components/SkillsGrid';
import ProjectsSection from './components/ProjectsSection';
import AlgoPlayground from './components/AlgoPlayground';
import CodingStats from './components/CodingStats';
import Contact from './components/Contact';
import { Cpu, Terminal, ArrowUp } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor viewport intersections to highlight the correct nav item
  useEffect(() => {
    const handleIntersection = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'playground', 'coding-hub', 'contact'];
      const scrollPosition = window.scrollY + 160; // offset matches navbar buffer

      for (const sect of sections) {
        const el = document.getElementById(sect);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sect);
            break;
          }
        }
      }

      // Show or hide scroll top button
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleIntersection, { passive: true });
    return () => window.removeEventListener('scroll', handleIntersection);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleExploreProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      const offset = 85;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      });
    }
  };

  const handleLaunchPlayground = () => {
    const el = document.getElementById('playground');
    if (el) {
      const offset = 85;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#070913] text-slate-100 antialiased overflow-hidden selection:bg-indigo-500/30 selection:text-white">
      
      {/* GLOBAL AMBIENT BG GLOW EFFECTS */}
      <div className="absolute top-[8%] left-[25%] -translate-x-1/2 w-[450px] sm:w-[700px] h-[350px] sm:h-[600px] rounded-full bg-indigo-500/10 blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute top-[40%] right-[10%] w-[350px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-pink-500/5 blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-[20%] left-[5%] w-[400px] sm:w-[600px] h-[350px] sm:h-[550px] rounded-full bg-emerald-500/5 blur-3xl opacity-50 pointer-events-none" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />

      {/* Navigation Header */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* MAIN VIEWPORT BODY */}
      <main className="relative z-10">
        <Hero 
          onExploreProjects={handleExploreProjects} 
          onLaunchPlayground={handleLaunchPlayground} 
        />
        <About />
        <SkillsGrid />
        <ProjectsSection />
        <AlgoPlayground />
        <CodingStats />
        <Contact />
      </main>

      {/* SCREEN FOOTER */}
      <footer className="relative border-t border-slate-900 bg-[#060810]/95 py-12 z-20 overflow-hidden">
        {/* Foot grids */}
        <div className="absolute inset-0 grid-overlay opacity-5 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-slate-900 pb-8">
            
            {/* Branding detail */}
            <div className="space-y-1 text-center sm:text-left">
              <span className="font-display font-bold text-white text-base">
                shravni<span className="text-pink-400">.dev</span>
              </span>
              <p className="text-xs text-slate-450 font-mono">
                ~/btech-cse-academics • State Technical University © 2026
              </p>
            </div>

            {/* Micro stack descriptions */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-mono text-slate-500">
              <span className="flex items-center gap-1">
                <Cpu className="h-3 w-3 text-slate-650" /> React 19 SPA
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Terminal className="h-3 w-3 text-slate-650" /> Tailwind v4 CSS
              </span>
              <span>•</span>
              <span>Lucide Icons</span>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-550 text-slate-400">
            <span>DESIGN_VECT_KEY: ACCELERATED</span>
            <span className="text-[10px] leading-relaxed">
              Strictly respecting intellectual frameworks of logical system analysis and academic guidelines.
            </span>
          </div>
        </div>
      </footer>

      {/* FLOATING ACTION: SCROLL-TO-TOP BUTTON */}
      {showScrollTop && (
        <button
          onClick={handleScrollToTop}
          id="global-scroll-top-btn"
          className="fixed bottom-6 right-6 p-3 rounded-full bg-indigo-650/80 hover:bg-indigo-600 text-white shadow-lg border border-indigo-500/20 backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer z-40 shadow-indigo-950/40"
          title="Scroll back to initialization vector"
        >
          <ArrowUp className="h-4.5 w-4.5" />
        </button>
      )}

    </div>
  );
}
