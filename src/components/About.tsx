import { useState } from 'react';
import { GraduationCap, Award, BookOpen, Layers, Target, Library, Calendar, CheckCircle2 } from 'lucide-react';

export default function About() {
  const [activeTab, setActiveTab] = useState<'journey' | 'courses' | 'achievements'>('journey');

  const timeline = [
    {
      year: '2023 - Present',
      title: 'B.Tech in Computer Science & Engineering',
      institution: 'State Technical University (CSE Department)',
      description: 'Currently pursuing 3rd year. Focused on design and analysis of algorithms, database internals, and systems engineering.',
      score: 'CGPA: 9.24 / 10.00',
    },
    {
      year: '2021 - 2023',
      title: 'Senior Secondary Education (HSC Physics, Chemistry, Math)',
      institution: 'K. J. Science Academy',
      description: 'Completed Higher Secondary with intense specialization in Mathematics and Physics. Awarded Merit Certificate.',
      score: 'Percentage: 94.2%',
    },
    {
      year: '2021',
      title: 'Secondary School Education (SSC)',
      institution: 'Holy Cross School',
      description: 'Foundational schooling. Developed strong logical, algebraic, and analytical foundations.',
      score: 'Grade Points: 10.0 / 10.0',
    },
  ];

  const courses = [
    {
      code: 'CS301',
      name: 'Design & Analysis of Algorithms',
      description: 'Complexity analysis, dynamic programming, greedy algorithms, graph traversals (Dijkstra, A*), and NP-Complete limits.',
      status: 'Grade: O (Outstanding)',
    },
    {
      code: 'CS302',
      name: 'Database Management Systems',
      description: 'Relational algebra, SQL engine query optimization, indexing strategies (B+ Trees), normalizing forms, and ACID transaction rules.',
      status: 'Grade: O (Outstanding)',
    },
    {
      code: 'CS401',
      name: 'Operating Systems & Concurrency',
      description: 'Multi-threading mechanics, process synchronization primitives (Semaphores), custom schedulers, memory paging, and deadlock prevention.',
      status: 'Grade: A+ (Excellent)',
    },
    {
      code: 'CS402',
      name: 'Computer Networks',
      description: 'TCP/IP routing protocols, socket API programming, sliding window Flow Control, DNS mechanics, and custom HTTP client simulations.',
      status: 'Grade: O (Outstanding)',
    },
    {
      code: 'CS501',
      name: 'Object Oriented Software Design',
      description: 'UML structural modelling, OOP design patterns (Factory, Observer, Singleton, Strategy), clean architecture, and SOLID practices.',
      status: 'Grade: A+ (Excellent)',
    },
    {
      code: 'CS502',
      name: 'Compiler Design',
      description: 'Lexical analysis (lex), syntax parsers (yacc), syntax-directed translations, generation of intermediate 3-address assemblies, and static optimizations.',
      status: 'Ongoing',
    },
  ];

  const trophies = [
    {
      title: 'Top 3 Runner Up • HackInIndia Hackathon 2025',
      event: 'Annual Nationwide Hackathon of 150+ Technical Groups',
      description: 'Engineered a decentralized real-time system monitoring panel to securely schedule medical dispatches using offline synchronization.',
    },
    {
      title: '1st Rank • Department Coding Conclave',
      event: 'State Technical University, CSE Division',
      description: 'Solved all 6 advanced dynamic-programming and geometry competitive programming puzzles in under 90 minutes with zero compiler penalty.',
    },
    {
      title: 'Academic Excellence Excellence Award',
      event: 'Presented by Dean of Academic Affairs (2024 & 2025)',
      description: 'Awarded to the top 2% of Computer Science undergraduates maintaining consecutive semesters with perfect or near-perfect GPA indexes.',
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      {/* Background blobs */}
      <div className="absolute top-1/2 left-3/4 w-80 h-80 rounded-full bg-indigo-900/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16" id="about-section-header">
          <div className="inline-flex items-center space-x-1.5 py-1 px-3 rounded-full bg-pink-500/10 border border-pink-400/20 text-pink-300">
            <GraduationCap className="h-4 w-4" />
            <span className="font-mono text-xs font-semibold uppercase">Academic Blueprint</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display leading-tight">
            Academics &amp;{' '}
            <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              CSE Pedigree
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans max-w-xl mx-auto">
            Detailing my engineering milestones, theoretical computer science foundations, and awards.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch" id="about-interactive-layout">
          
          {/* Profile card (4 cols) */}
          <div className="lg:col-span-4 flex flex-col space-y-6">
            <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 flex flex-col justify-between flex-grow hover:border-slate-700/60 transition-all shadow-xl shadow-slate-950/30">
              <div className="space-y-6 text-left">
                {/* Visual Avatar Placeholder */}
                <div className="relative w-28 h-28 mx-auto xl:mx-0 rounded-2xl bg-gradient-to-tr from-pink-500 via-indigo-500 to-amber-500 p-[3px] shadow-lg shadow-indigo-500/10 group overflow-hidden">
                  <div className="w-full h-full rounded-[14px] bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden">
                    {/* Generative fallback */}
                    <img 
                      src="https://picsum.photos/seed/shravnicse/200/200" 
                      alt="CSE Student Portrait" 
                      className="absolute inset-0 w-full h-full object-cover rounded-[14px] opacity-80"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-x-0 bottom-0 py-1 bg-slate-950/80 text-[10px] text-center text-slate-300 font-mono tracking-wide z-10">
                      B.Tech CSE
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 text-center xl:text-left">
                  <h3 className="text-xl font-bold text-white font-display">Shravni Dambe</h3>
                  <p className="text-xs text-indigo-400 font-mono">B.Tech Student • CSE Department</p>
                  <p className="text-xs text-slate-400 font-sans">State Technical University, India</p>
                </div>

                <div className="border-t border-slate-800/60 pt-4 space-y-3.5 text-xs text-slate-300 font-mono">
                  <div className="flex items-center space-x-2.5">
                    <Calendar className="h-4 w-4 text-pink-400 flex-shrink-0" />
                    <span>Graduating: June 2027</span>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <Target className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                    <span>Major: Software Architecting</span>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <Library className="h-4 w-4 text-amber-400 flex-shrink-0" />
                    <span>Academic Focus: Systems &amp; Compilers</span>
                  </div>
                </div>
              </div>

              {/* CSE Balance Radar Card */}
              <div className="mt-8 pt-4 border-t border-slate-800/60">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-3 text-left">My Balance Spectrum</div>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-[11px] font-mono text-slate-300 mb-1">
                      <span>Systems &amp; Backends</span>
                      <span className="text-pink-400">90%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div className="h-full bg-gradient-to-r from-pink-500 to-indigo-500 rounded-full" style={{ width: '90%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] font-mono text-slate-300 mb-1">
                      <span>Algorithmic Design</span>
                      <span className="text-purple-400">85%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full" style={{ width: '85%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] font-mono text-slate-300 mb-1">
                      <span>UI &amp; Visual Engineering</span>
                      <span className="text-indigo-400">75%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full" style={{ width: '75%' }} />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Interactive Content switcher (8 cols) */}
          <div className="lg:col-span-8 flex flex-col space-y-6">
            
            {/* Tabs Trigger Navigation */}
            <div className="bg-slate-900/40 border border-slate-800/80 p-1.5 rounded-xl flex space-x-1" id="about-navigation-tabs">
              <button
                id="tab-journey-btn"
                onClick={() => setActiveTab('journey')}
                className={`flex-1 py-2.5 rounded-lg text-xs sm:text-sm font-medium font-mono tracking-wide transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2 ${
                  activeTab === 'journey'
                    ? 'bg-gradient-to-r from-pink-500/15 via-indigo-500/15 to-purple-500/15 border border-purple-500/30 text-white shadow-inner font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
                }`}
              >
                <Layers className="h-3.5 w-3.5 text-pink-400" />
                <span>Academic Timeline</span>
              </button>
              <button
                id="tab-courses-btn"
                onClick={() => setActiveTab('courses')}
                className={`flex-1 py-2.5 rounded-lg text-xs sm:text-sm font-medium font-mono tracking-wide transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2 ${
                  activeTab === 'courses'
                    ? 'bg-gradient-to-r from-pink-500/15 via-indigo-500/15 to-purple-500/15 border border-purple-500/30 text-white shadow-inner font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 text-purple-400" />
                <span>Major Coursework</span>
              </button>
              <button
                id="tab-achievements-btn"
                onClick={() => setActiveTab('achievements')}
                className={`flex-1 py-2.5 rounded-lg text-xs sm:text-sm font-medium font-mono tracking-wide transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2 ${
                  activeTab === 'achievements'
                    ? 'bg-gradient-to-r from-pink-500/15 via-indigo-500/15 to-purple-500/15 border border-purple-500/30 text-white shadow-inner font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
                }`}
              >
                <Award className="h-3.5 w-3.5 text-indigo-400" />
                <span>Key Milestones</span>
              </button>
            </div>

            {/* TAB PANELS CONTAINER */}
            <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 flex-grow flex flex-col justify-start min-h-[360px]" id="about-panel-container">
              
              {/* TIMELINE PANEL */}
              {activeTab === 'journey' && (
                <div className="space-y-6 text-left animate-fadeIn">
                  <div className="relative border-l border-slate-800/80 pl-6 ml-4 space-y-8">
                    {timeline.map((item, idx) => (
                      <div key={idx} className="relative group" id={`timeline-item-${idx}`}>
                        {/* Dot */}
                        <span className="absolute -left-[31px] top-1 h-4 w-4 rounded-full bg-slate-950 border-2 border-pink-500 flex items-center justify-center ring-4 ring-pink-500/10 group-hover:bg-pink-500 transition-colors duration-300">
                          <CheckCircle2 className="h-2 w-2 text-white opacity-0 group-hover:opacity-100" />
                        </span>
                        
                        <div className="space-y-1.5">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <span className="font-mono text-xs font-semibold text-pink-400 bg-pink-500/10 px-2 py-0.5 rounded-md border border-pink-500/20 self-start">
                              {item.year}
                            </span>
                            <span className="font-mono text-xs font-bold text-slate-400">
                              {item.score}
                            </span>
                          </div>
                          
                          <h4 className="text-base sm:text-lg font-bold text-white font-display group-hover:text-pink-300 transition-colors">
                            {item.title}
                          </h4>
                          
                          <p className="text-xs text-slate-300 font-medium">
                            {item.institution}
                          </p>
                          
                          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-2xl">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* COURSEWORK PANEL */}
              {activeTab === 'courses' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left animate-fadeIn">
                  {courses.map((course, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-slate-950/40 hover:bg-slate-900/60 rounded-xl border border-slate-800/80 hover:border-slate-700/60 transition-all duration-300 flex flex-col justify-between"
                      id={`course-card-${idx}`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                            {course.code}
                          </span>
                          <span className="font-mono text-[10px] sm:text-xs text-amber-400 bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/10 font-bold">
                            {course.status}
                          </span>
                        </div>
                        <h4 className="text-sm sm:text-base font-bold text-white font-display">
                          {course.name}
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                          {course.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* KEY CHAMPIONSHIPS PANEL */}
              {activeTab === 'achievements' && (
                <div className="space-y-4 text-left animate-fadeIn">
                  {trophies.map((trophy, idx) => (
                    <div
                      key={idx}
                      className="p-5 bg-gradient-to-r from-slate-950/80 to-slate-900/60 rounded-2xl border border-slate-800/80 hover:border-slate-700/60 transition-all duration-300 flex items-start gap-4"
                      id={`trophy-row-${idx}`}
                    >
                      <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-500/20 text-purple-400 flex-shrink-0 self-start">
                        <Award className="h-5.5 w-5.5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-semibold text-white font-display tracking-tight">
                          {trophy.title}
                        </h4>
                        <p className="text-xs font-mono text-purple-300">
                          {trophy.event}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed leading-normal mt-1.5">
                          {trophy.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
