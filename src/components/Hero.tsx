import { useState, useEffect } from 'react';
import { Terminal, Cpu, ArrowDownRight, Award, Coffee, Zap, Sparkles, ChevronRight, FileCode } from 'lucide-react';

interface HeroProps {
  onExploreProjects: () => void;
  onLaunchPlayground: () => void;
}

export default function Hero({ onExploreProjects, onLaunchPlayground }: HeroProps) {
  const titles = [
    'Computer Science Student',
    'Full-Stack Developer',
    'Algorithms Enthusiast',
    'Open Source Contributor',
  ];
  const [titleIdx, setTitleIdx] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Stats for the terminal overlay
  const systemState = {
    gpa: '9.24 / 10.00',
    semester: '6th Semester (B.Tech)',
    primaryLanguage: 'C++ / TypeScript',
    status: 'Ready to Intern & Collaborate',
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = titles[titleIdx];

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayText((prev) => prev.slice(0, -1));
        setTypingSpeed(45);
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setDisplayText((prev) => currentFullText.slice(0, prev.length + 1));
        setTypingSpeed(110);
      }, typingSpeed);
    }

    if (!isDeleting && displayText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setTitleIdx((prev) => (prev + 1) % titles.length);
      setTypingSpeed(200);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIdx]);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 sm:pt-36 pb-16 flex items-center overflow-hidden"
    >
      {/* Background Decorative Blob Effects */}
      <div className="absolute top-1/4 left-1/10 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 opacity-25 blur-3xl float-blob-1 pointer-events-none" />
      <div className="absolute bottom-1/5 right-1/10 w-80 sm:w-100 h-80 sm:h-100 rounded-full bg-gradient-to-tr from-pink-600 to-amber-600 opacity-20 blur-3xl float-blob-2 pointer-events-none" />
      
      {/* Grid background overlay */}
      <div className="absolute inset-0 grid-overlay opacity-40 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0d111c] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Text branding section */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left" id="hero-interactive-text">
            <div className="inline-flex items-center space-x-2 py-1.5 px-3 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 transform hover:scale-[1.02] transition-all">
              <Sparkles className="h-4 w-4 text-indigo-400 animate-spin" />
              <span className="font-mono text-xs font-semibold tracking-wider uppercase">B.Tech Engineering • CSE Student</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display leading-[1.1] tracking-tight">
              Design, Code,{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
                Optimize_
              </span>
            </h1>

            <div className="space-y-4">
              <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans font-light">
                Hi, I'm <strong className="font-semibold text-slate-100">Shravni Dambe</strong>. Building high-performance software systems and elegant solutions.
              </p>
              
              {/* Typewriter target */}
              <div className="h-10 flex items-center justify-center lg:justify-start">
                <span className="font-mono text-base sm:text-lg text-emerald-400 bg-slate-900/60 font-semibold px-4 py-1.5 rounded-lg border border-slate-800 shadow-inner">
                  &gt; <span className="font-mono">{displayText}</span>
                  <span className="animate-pulse font-bold text-emerald-400 ml-0.5">|</span>
                </span>
              </div>
            </div>

            {/* Micro badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-slate-300 font-mono text-xs">
              <div className="flex items-center space-x-1 px-3 py-1 bg-slate-900/40 rounded-md border border-slate-800/80">
                <Coffee className="h-3.5 w-3.5 text-amber-400" />
                <span>400+ LeetCode Solved</span>
              </div>
              <div className="flex items-center space-x-1 px-3 py-1 bg-slate-900/40 rounded-md border border-slate-800/80">
                <Award className="h-3.5 w-3.5 text-rose-400" />
                <span>9.24 CGPA</span>
              </div>
              <div className="flex items-center space-x-1 px-3 py-1 bg-slate-900/40 rounded-md border border-slate-800/80">
                <Zap className="h-3.5 w-3.5 text-indigo-400" />
                <span>Specialist @ Codeforce</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onExploreProjects}
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold font-display text-sm tracking-wide bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 text-white shadow-lg shadow-indigo-500/20 active:scale-95 transition-all flex items-center justify-center space-x-2 group cursor-pointer"
                id="hero-projects-cta"
              >
                <span>Academic Projects</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onLaunchPlayground}
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold font-display text-sm tracking-wide text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 active:scale-95 transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-indigo-950/20"
                id="hero-playgo-cta"
              >
                <Cpu className="h-4 w-4 text-emerald-400" />
                <span>Interactive CS Playground</span>
              </button>
            </div>
          </div>

          {/* Interactive Diagnostic Terminal Container */}
          <div className="lg:col-span-5 w-full flex justify-center" id="hero-diagnostic-terminal">
            <div className="w-full max-w-md bg-slate-950/90 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl shadow-slate-950/80 flex flex-col transform hover:translate-y--1 hover:border-slate-700/80 transition-all duration-300">
              
              {/* Terminal Window Header */}
              <div className="bg-slate-900/90 px-4 py-3 flex items-center justify-between border-b border-slate-800/60">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="text-xs text-slate-400 font-mono flex items-center space-x-1">
                  <Cpu className="h-3 w-3 text-indigo-400" />
                  <span>core_system.shravni</span>
                </div>
                <div className="w-6" /> {/* spacer balance */}
              </div>

              {/* Terminal Body */}
              <div className="p-5 font-mono text-xs sm:text-sm space-y-4 text-left overflow-y-auto max-h-80 select-none">
                <div className="text-slate-500">
                  Initializing shravni_runtime v1.0.4 on 2026-06-05...
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-emerald-400 font-bold">&gt;</span>
                  <span className="text-slate-200 font-semibold">get_academic_profile --details</span>
                </div>
                
                {/* Stats Outputs */}
                <div className="grid grid-cols-1 gap-2.5 bg-slate-900/50 p-3 rounded-lg border border-slate-800/50">
                  <div className="flex justify-between">
                    <span className="text-slate-400">gpaIndex</span>
                    <span className="text-amber-300 font-semibold">{systemState.gpa}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">academicYear</span>
                    <span className="text-indigo-300 font-semibold">{systemState.semester}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">primaryStack</span>
                    <span className="text-sky-300 font-semibold">{systemState.primaryLanguage}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">statusState</span>
                    <span className="text-emerald-300 font-semibold uppercase">{systemState.status}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-emerald-400 font-bold">&gt;</span>
                  <span className="text-slate-200">show_specializations</span>
                </div>
                <div className="pl-4 text-indigo-300 space-y-1">
                  <div>• Algorithms &amp; Data Structures</div>
                  <div>• Advanced DBMS &amp; SQL Query Logic</div>
                  <div>• Full stack React/TypeScript &amp; NodeJS</div>
                  <div>• OS Threading &amp; Bare-Metal simulations</div>
                </div>

                {/* Blinking input simulation */}
                <div className="flex items-center space-x-1 pt-1">
                  <span className="text-emerald-400 font-bold">&gt;</span>
                  <span className="text-slate-400">awaiting input</span>
                  <span className="animate-ping bg-emerald-400 h-2 w-1.5 inline-block" />
                </div>
              </div>

              {/* Terminal Footer Info */}
              <div className="bg-slate-900/40 px-4 py-2 text-[10px] text-slate-500 border-t border-slate-900 font-mono flex items-center justify-between">
                <span>MEM: 16.0 GB USED</span>
                <span className="text-emerald-500/80 flex items-center space-x-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>ONLINE</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
