import { useState } from 'react';
import { Cpu, Server, Code, ShieldAlert, CheckCircle2, XCircle, HelpCircle, ArrowRight, Zap } from 'lucide-react';
import { Skill, QuizQuestion } from '../types';

export default function SkillsGrid() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Languages' | 'Core CS Pillars' | 'Web Development' | 'Tools & Cloud'>('All');
  
  // Custom interactive Trivia Game states
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [points, setPoints] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const skillsList: Skill[] = [
    // Languages
    {
      name: 'C++',
      category: 'Languages',
      level: 90,
      iconName: 'Code',
      subtopics: ['STL (Vectors, Maps)', 'Memory Management', 'Pointers', 'Template classes'],
      shortDescription: 'Core language for competitive programming, bare-metal simulations & performance testing.',
    },
    {
      name: 'TypeScript / JS',
      category: 'Languages',
      level: 85,
      iconName: 'Code',
      subtopics: ['ES6+ standards', 'Async / Event Loop', 'Type constraints', 'Pragmatic interfaces'],
      shortDescription: 'Primary language for developing dynamic UI elements and robust server proxies.',
    },
    {
      name: 'Python',
      category: 'Languages',
      level: 80,
      iconName: 'Code',
      subtopics: ['Pandas & NumPy', 'Scikit-Learn', 'Script automation', 'Socket modeling'],
      shortDescription: 'Used for algorithms proofing, AI classification tasks and micro API scripting.',
    },
    {
      name: 'SQL',
      category: 'Languages',
      level: 85,
      iconName: 'Code',
      subtopics: ['Joins & Subqueries', 'Indexes (B+ Tree)', 'Transaction locks', 'Relational design'],
      shortDescription: 'Constructing robust relational blueprints and validating ACID compliance.',
    },

    // Core CS
    {
      name: 'Database Internals',
      category: 'Core CS Pillars',
      level: 85,
      iconName: 'Server',
      subtopics: ['Query cost optimization', 'WAL (Write Ahead Logging)', 'Normal Form (3NF/BCNF)', 'Isolation levels'],
      shortDescription: 'Deep understanding of how relational tables, hashes and segments are indexed.',
    },
    {
      name: 'Operating Systems',
      category: 'Core CS Pillars',
      level: 82,
      iconName: 'Cpu',
      subtopics: ['CPU Schedulers', 'Deadlock (Bankers algorithm)', 'Semaphore locking', 'Virtual Memory Page tables'],
      shortDescription: 'Theoretical knowledge applied to writing process synchronizations.',
    },
    {
      name: 'Design & Analysis of Algo',
      category: 'Core CS Pillars',
      level: 88,
      iconName: 'Cpu',
      subtopics: ['Asymptotic limits', 'Dynamic programming', 'Graph paths (Dijkstra)', 'Divide & Conquer'],
      shortDescription: 'Strong problem-solving foundation optimized for time & space parameters.',
    },

    // Web Dev
    {
      name: 'React.js',
      category: 'Web Development',
      level: 92,
      iconName: 'Server',
      subtopics: ['Custom React Hooks', 'State management', 'Vite Bundler', 'Tailwind modularity'],
      shortDescription: 'Designing modular interfaces, optimizing micro-flickers, and configuring animation state triggers.',
    },
    {
      name: 'Node.js & Express',
      category: 'Web Development',
      level: 88,
      iconName: 'Server',
      subtopics: ['REST APIs design', 'Express middleware proxies', 'Asynchronous processing', 'Helmet security'],
      shortDescription: 'Developing high-concurrency API routers and proxying secure environment keys.',
    },

    // Tools
    {
      name: 'Git & GitHub',
      category: 'Tools & Cloud',
      level: 90,
      iconName: 'Server',
      subtopics: ['Branching & Merging', 'Rebase logic', 'CI/CD GitHub Actions', 'Visual log modeling'],
      shortDescription: 'Standard version tracking and deploying production pipelines cleanly.',
    },
    {
      name: 'Docker / Sandbox Containers',
      category: 'Tools & Cloud',
      level: 78,
      iconName: 'Server',
      subtopics: ['Dockerfile construction', 'Port routing', 'Multi-stage builds', 'Shared Volumes'],
      shortDescription: 'Isolating runtimes to guarantee execution uniformity across multiple nodes.',
    }
  ];

  // Core CS Questions Pool
  const quizPool: QuizQuestion[] = [
    {
      id: 1,
      category: 'Database Management',
      question: 'Which of the following database concepts is primary in guaranteeing transactions are resilient to sudden physical power hardware crashes?',
      options: [
        'Write-Ahead Logging (WAL)',
        '3rd Normal Form (3NF)',
        'Foreign Key Cascades',
        'B-Tree Index Splicing'
      ],
      correctIdx: 0,
      explanation: 'WAL ensures that all transaction modifications are written to non-volatile storage/journal BEFORE the changes are actually applied to data segments. This guarantees ACID durability!'
    },
    {
      id: 2,
      category: 'Operating Systems',
      question: 'What mechanism prevents low-priority processes from starvation when CPU core slots are dominated by high-priority routines?',
      options: [
        'Priority Inversion',
        'Thread Thashing',
        'Aging (Dynamic Priority Scaling)',
        'Spinlock Yields'
      ],
      correctIdx: 2,
      explanation: 'Aging is a scheduling technique that projects gradual priority increments for jobs waiting in queues long-term, guaranteeing starvation safety.'
    },
    {
      id: 3,
      category: 'Algorithms & Data Structures',
      question: 'What does a Binary Search Tree (BST) produce if we perform a recursive Inorder (Left-Root-Right) traversal?',
      options: [
        'An array in strictly parsed sorted ascending order',
        'A perfectly mapped level-by-level array breadth breadth-first',
        'An array in strictly sorted descending order',
        'A heap-ordered max array root leaf structure'
      ],
      correctIdx: 0,
      explanation: 'By definition, performing an Inorder traversal on a binary search tree visits nodes from lowest value to highest, yielding a sorted ascending sequence.'
    },
    {
      id: 4,
      category: 'Computer Networks',
      question: 'In TCP protocols, which field or mechanism allows the receiver to prevent a fast transmitter from overflowing their internal memory buffer capacity?',
      options: [
        '3-way Handshake Flag',
        'Receive Window Size (Flow Control)',
        'Time-To-Live Header (TTL)',
        'Checksum validation packet'
      ],
      correctIdx: 1,
      explanation: 'The Receive Window (rwnd) is advertised in TCP headers to specify how much buffer memory the receiver has left, performing flow control by limiting the sender.'
    }
  ];

  const handleOptionSelect = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOptIdx(idx);
    setHasAnswered(true);
    if (idx === quizPool[currentQuizIdx].correctIdx) {
      setPoints((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOptIdx(null);
    setHasAnswered(false);
    if (currentQuizIdx < quizPool.length - 1) {
      setCurrentQuizIdx((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuizIdx(0);
    setSelectedOptIdx(null);
    setHasAnswered(false);
    setPoints(0);
    setQuizFinished(false);
  };

  // Filters variables
  const categories = ['All', 'Languages', 'Core CS Pillars', 'Web Development', 'Tools & Cloud'];
  
  const filteredSkills = skillsList.filter((s) => {
    if (activeCategory === 'All') return true;
    return s.category === activeCategory;
  });

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#0a0d16]">
      {/* Abstract radial grids */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full h-[500px] radial-glow pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16" id="skills-section-header">
          <div className="inline-flex items-center space-x-1.5 py-1 px-3 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-300">
            <Cpu className="h-4 w-4" />
            <span className="font-mono text-xs font-semibold uppercase">CS Intellect</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display leading-tight">
            Technical Arsenal &amp;{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-400 bg-clip-text text-transparent">
              Proficiencies
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans max-w-xl mx-auto">
            A verified representation of code languages, framework engineering, and structural computer science basics.
          </p>
        </div>

        {/* Category Buttons Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12" id="skills-filter-nav">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`filters-${cat.toLowerCase().replace(/\s+/g, '-')}-btn`}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-4 py-2 rounded-full font-mono text-xs tracking-wider border transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300 hover:bg-emerald-500/15'
                  : 'bg-slate-900/40 border-slate-800/85 hover:border-slate-700/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat === 'All' ? 'ALL_MODULES' : cat.toUpperCase().replace(/\s+/g, '_')}
            </button>
          ))}
        </div>

        {/* Core Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left" id="skills-items-grid">
          {filteredSkills.map((skill, idx) => (
            <div
              key={skill.name}
              id={`skill-tile-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="group bg-slate-900/60 p-5 rounded-2xl border border-slate-800/80 hover:border-emerald-500/20 hover:bg-slate-900/80 transition-all duration-300 flex flex-col justify-between space-y-4 hover:shadow-lg hover:shadow-emerald-950/10"
            >
              <div className="space-y-3.5">
                {/* Header (Title, icon & percentage bar) */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-bold text-slate-150 font-display group-hover:text-emerald-300 transition-colors">
                      {skill.name}
                    </h3>
                    <span className="inline-block font-mono text-[9px] text-slate-500 bg-slate-950 px-2 py-0.5 rounded border border-slate-900 leading-none">
                      {skill.category}
                    </span>
                  </div>
                  
                  {/* Status Percentage visual circle */}
                  <div className="text-right">
                    <span className="font-mono text-xs font-semibold text-emerald-400">
                      {skill.level}%
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed font-sans line-clamp-2">
                  {skill.shortDescription}
                </p>

                {/* Subtopics bullet layout */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {skill.subtopics.map((topic, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono font-medium text-slate-300 bg-slate-950/60 px-2 py-0.5 rounded border border-slate-800"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Progress metric baseline */}
              <div className="pt-2">
                <div className="h-1 w-full bg-slate-950 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full group-hover:from-emerald-400 group-hover:to-indigo-500 transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DYNAMIC CONCEPT TRIVIA CHALLENGE CARD */}
        <div id="cs-concepts-challenge-panel" className="mt-20 max-w-2xl mx-auto">
          <div className="bg-gradient-to-tr from-slate-950 via-[#0d1222] to-slate-950/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            
            {/* Visual glow overlay */}
            <div className="absolute top-0 right-0 w-44 h-44 bg-indigo-500/10 blur-3xl rounded-full pointer-events-none" />
            
            <div className="flex items-center space-x-2.5 mb-6" id="quiz-badge-header">
              <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-400/20 text-indigo-400">
                <HelpCircle className="h-5 w-5 animate-pulse" />
              </div>
              <div>
                <span className="font-mono text-[10px] sm:text-xs font-semibold text-indigo-300 uppercase tracking-wider block">Interactive Sandbox</span>
                <h4 className="text-base sm:text-lg font-bold text-white font-display">Core CS Concept Quiz</h4>
              </div>
            </div>

            {/* Quiz Body */}
            {!quizFinished ? (
              <div className="space-y-5 text-left" id="quiz-question-box">
                {/* Score and Rank tracker */}
                <div className="flex justify-between items-center text-xs font-mono text-slate-400 border-b border-slate-900 pb-3">
                  <span>Question {currentQuizIdx + 1} of {quizPool.length}</span>
                  <span className="text-emerald-400 font-semibold bg-emerald-500/5 px-2.5 py-0.5 rounded-full border border-emerald-500/10">
                    Validated Status: {points} / {quizPool.length} XP
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-semibold text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                    # {quizPool[currentQuizIdx].category}
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-slate-100 font-display">
                    {quizPool[currentQuizIdx].question}
                  </p>
                </div>

                {/* Option buttons */}
                <div className="grid grid-cols-1 gap-3 pt-2">
                  {quizPool[currentQuizIdx].options.map((opt, oIdx) => {
                    const isSelected = selectedOptIdx === oIdx;
                    const isCorrect = oIdx === quizPool[currentQuizIdx].correctIdx;
                    
                    let bgBorderClass = 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/80 text-slate-300';
                    let iconState = null;

                    if (hasAnswered) {
                      if (isCorrect) {
                        bgBorderClass = 'bg-emerald-500/10 border-emerald-500/50 text-emerald-200';
                        iconState = <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />;
                      } else if (isSelected) {
                        bgBorderClass = 'bg-rose-500/10 border-rose-500/40 text-rose-300';
                        iconState = <XCircle className="h-4 w-4 text-rose-400 flex-shrink-0" />;
                      } else {
                        bgBorderClass = 'bg-slate-900/20 border-slate-900 text-slate-500 opacity-60';
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        id={`quiz-opt-btn-${oIdx}`}
                        disabled={hasAnswered}
                        onClick={() => handleOptionSelect(oIdx)}
                        className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all flex items-center justify-between gap-3 ${bgBorderClass} ${!hasAnswered ? 'cursor-pointer active:scale-99' : ''}`}
                      >
                        <span className="flex items-center space-x-3">
                          <span className="h-6 w-6 rounded-full bg-slate-950 flex items-center justify-center text-xs font-mono border border-slate-800 font-bold">
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span>{opt}</span>
                        </span>
                        {iconState}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation text */}
                {hasAnswered && (
                  <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800/85 space-y-1.5 animate-fadeIn" id="quiz-explanation">
                    <span className="font-mono text-xs font-semibold text-emerald-400 flex items-center gap-1">
                      <Zap className="h-3.5 w-3.5 fill-current" /> EXPLANATION:
                    </span>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
                      {quizPool[currentQuizIdx].explanation}
                    </p>
                  </div>
                )}

                {/* Proceed button */}
                {hasAnswered && (
                  <button
                    id="quiz-next-question-btn"
                    onClick={handleNextQuestion}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-medium font-mono flex items-center justify-center gap-2 self-end ml-auto cursor-pointer shadow-indigo-950/20 shadow-md"
                  >
                    <span>{currentQuizIdx < quizPool.length - 1 ? 'LOAD_NEXT_QUERY' : 'COMPUTE_FINAL_SCORE'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ) : (
              <div className="py-8 text-center space-y-6 animate-pulse" id="quiz-result-screen">
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-400/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <h5 className="text-xl font-bold text-white font-display">Sandbox Challenge Complete!</h5>
                  <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto leading-normal">
                    You demonstrated structural mastery over academic computer science pillars! Shravni has configured these same logic modules across multiple codebase projects.
                  </p>
                  <p className="text-2xl font-mono font-bold text-emerald-400 mt-2">
                    Score: {points} / {quizPool.length} Correct
                  </p>
                </div>
                <button
                  id="quiz-retry-btn"
                  onClick={restartQuiz}
                  className="px-6 py-2.5 rounded-xl border border-slate-800 hover:border-slate-700 bg-slate-900/60 hover:bg-slate-900 text-slate-300 hover:text-white font-mono text-xs tracking-wider cursor-pointer active:scale-95 transition-all"
                >
                  REBOOT_CHALLENGE()
                </button>
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}
