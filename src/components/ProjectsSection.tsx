import { useState } from 'react';
import { Project } from '../types';
import { FolderGit2, ArrowUpRight, Github, Code, Server, Network, Sparkles, X, Terminal, Cpu } from 'lucide-react';

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Systems' | 'Web Dev' | 'AI / ML' | 'Algorithms'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projectsList: Project[] = [
    {
      id: 'novadb',
      title: 'NovaDB — Distributed Raft Key-Value Store',
      description: 'A cluster-aware key-value database engine matching client-commands to active follower consensus nodes securely.',
      longDescription: 'NovaDB is a custom bare-metal key-value datastore implemented to study data availability limits and fault tolerances in distributed networks. It features a complete implementation of the Raft Consensus Protocol including state transitions, leader election timeouts, and synchronized heartbeat triggers. It uses Write-Ahead Logging to parse incoming commands safely before disk sync, recovering node indexes on startup reliably.',
      category: 'Systems',
      techStack: ['C++', 'gRPC & ProtoBuf', 'POSIX Threads', 'Docker', 'SQLite'],
      complexity: 'High',
      keyFeatures: [
        'Custom Raft election timeout controllers resolving partition deadlocks.',
        'Structured Write-Ahead Log (WAL) mapping transaction history sequentially.',
        'State-machine snapshot serialization reducing logs by up to 70%.',
        'Multi-threaded task scheduler resolving race conditions with POSIX mutex locks.'
      ],
      githubUrl: 'https://github.com',
      liveUrl: 'none'
    },
    {
      id: 'sentinelai',
      title: 'Sentinel AI — Real-time Pathfinding Guard',
      description: 'An AI-powered computer vision surveillance coordinator calculating optimum patrol graphs using A* optimization.',
      longDescription: 'Sentinel AI integrates high-resolution surveillance node matrices with local graph-traversal algorithms. The system identifies intruders using lightweight CNN models, updates obstruction weights dynamically in the patrol matrix network, and instructs autonomous security units to deploy on computed physical shortest-paths using an accelerated A* search algorithm.',
      category: 'AI / ML',
      techStack: ['Python', 'OpenCV', 'PyTorch (light CNN)', 'A* Graph Logic', 'Flask'],
      complexity: 'High',
      keyFeatures: [
        'Pre-trained MobileNet-V2 running local classification frames at 35 FPS.',
        'Accelerated pathfinder computing grids of up to 500x500 vectors near-instantly.',
        'Dynamic weight adjustment to avoid congested areas or persistent obstacles.',
        'Full React Web dashboard plotting canvas updates via real-time SSE streams.'
      ],
      githubUrl: 'https://github.com',
      liveUrl: 'none'
    },
    {
      id: 'gitlite',
      title: 'Git-Lite — Pure JavaScript VCS Simulation',
      description: 'A structural directory-hashing version tracker mapping blobs, trees and commits under standard Node setups.',
      longDescription: 'Git-Lite is a lightweight, local VCS written to study standard Git metadata models and DAG structures. The script recursively hashes file payloads to generate binary blobs, arranges direct file branches into structured JSON subtrees, and generates commit snapshots that lock reference hashes together, allowing users to safely checkout or review historical revisions.',
      category: 'Algorithms',
      techStack: ['NodeJS', 'Crypto (SHA-1)', 'FS module API', 'Zlib Compression', 'TypeScript'],
      complexity: 'Medium',
      keyFeatures: [
        'Complete implementation of Git Blob, Tree, and Commit serialization models.',
        'Dynamic SHA-1 checksum generator safeguarding directories from duplicates.',
        'Recursive hash comparison delivering delta-snapshots instantly.',
        'Integrated interactive command line utility supporting status, commit, and checkout.'
      ],
      githubUrl: 'https://github.com',
      liveUrl: 'none'
    },
    {
      id: 'lexicompiler',
      title: 'LexiCompiler — Syntactic Token Compiler',
      description: 'Full-phase syntactic translator compiling arithmetic math strings into optimized 3-address assembly lists.',
      longDescription: 'LexiCompiler is a complete multi-phase string translator written to dissect front-end language syntax. It features an automated DFA Lexical Scanner parsing alphanumeric expressions into tokens, an LL(1) syntactic parser establishing operator hierarchies, an AST (Abstract Syntax Tree) visual builder, and a static assembly codegen translating expressions into clean ASM code.',
      category: 'Systems',
      techStack: ['C++', 'DFA Parsing', 'AST Modeling', 'Stack Automata', 'Bash Scripting'],
      complexity: 'Core',
      keyFeatures: [
        'Robust RegEx DFA tokenizer translating literal strings without flex dependencies.',
        'Operator-precedence parsing ensuring correct math-brackets evaluations.',
        'Intermediate 3-address assembly generation supporting register caching.',
        'Dead-code elimination optimizer deleting duplicate instructions recursively.'
      ],
      githubUrl: 'https://github.com',
      liveUrl: 'none'
    }
  ];

  const filteredProjects = projectsList.filter((proj) => {
    if (activeCategory === 'All') return true;
    return proj.category === activeCategory;
  });

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-950/20">
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      {/* Tiny decoration */}
      <div className="absolute bottom-1/4 left-1/10 w-96 h-96 bg-purple-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16" id="projects-section-header">
          <div className="inline-flex items-center space-x-1.5 py-1 px-3 rounded-full bg-purple-500/10 border border-purple-400/20 text-purple-300">
            <FolderGit2 className="h-4 w-4" />
            <span className="font-mono text-xs font-semibold uppercase">Academic Projects</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display leading-tight">
            Proof of{' '}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
              Implementation
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans max-w-xl mx-auto">
            Deep dive into functional computer science projects with robust complexity and structural architectures.
          </p>
        </div>

        {/* Filter categories tabs navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12" id="projects-cat-nav">
          {['All', 'Systems', 'AI / ML', 'Algorithms'].map((cat) => (
            <button
              key={cat}
              id={`projects-filter-${cat.toLowerCase().replace(/\s+/g, '-')}-btn`}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-4.5 py-1.5 rounded-full font-mono text-xs transition-all cursor-pointer border ${
                activeCategory === cat
                  ? 'bg-purple-500/10 border-purple-400/40 text-purple-200'
                  : 'bg-slate-900/40 border-slate-850 hover:border-slate-700/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              / {cat.toUpperCase().replace(/\s+/g, '_')}
            </button>
          ))}
        </div>

        {/* Projects Cards Deck */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left" id="projects-cards-container">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className="bg-slate-900/45 rounded-2xl border border-slate-800/85 hover:border-purple-500/30 overflow-hidden flex flex-col justify-between group hover:shadow-xl hover:shadow-purple-950/5 transition-all duration-300"
            >
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between">
                  {/* Category Stamp */}
                  <span className="font-mono text-[10px] font-bold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-md border border-purple-500/20 uppercase tracking-widest leading-none">
                    {project.category}
                  </span>
                  
                  {/* Complexity Tag */}
                  <div className="flex items-center space-x-1.5 text-slate-500 text-xs font-mono">
                    <span className="h-1.5 w-1.5 bg-indigo-400 rounded-full animate-ping" />
                    <span className="text-slate-400">COMPLEXITY: <strong>{project.complexity}</strong></span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-lg sm:text-xl font-bold text-white font-display leading-tight group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-450 text-xs sm:text-sm font-sans leading-relaxed text-slate-400 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Micro tech badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono font-medium bg-slate-950 text-slate-300 px-2.5 py-0.5 rounded border border-slate-850"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action baseline */}
              <div className="bg-slate-900/20 px-6 sm:px-8 py-4 border-t border-slate-800/60 flex items-center justify-between">
                <div className="flex space-x-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white flex items-center space-x-1.5 font-mono text-xs transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>View Repository</span>
                  </a>
                </div>

                <button
                  id={`view-specs-${project.id}-btn`}
                  onClick={() => setSelectedProject(project)}
                  className="px-4 py-1.5 font-mono text-xs font-bold text-indigo-300 bg-indigo-500/5 hover:bg-indigo-500/10 rounded-lg border border-indigo-500/20 hover:border-indigo-400/40 cursor-pointer active:scale-97 transition-all flex items-center gap-1"
                >
                  <span>Specs_</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* DETAILED SPECS MODAL WINDOW */}
        {selectedProject && (
          <div
            id="specs-detailed-modal"
            className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div className="bg-slate-950 border border-slate-800 max-w-2xl w-full rounded-2xl shadow-2xl overflow-hidden animate-fadeIn text-left">
              
              {/* Modal window header */}
              <div className="bg-slate-900/95 px-6 py-4 flex items-center justify-between border-b border-slate-800/80">
                <div className="flex items-center space-x-2">
                  <div className="p-1 px-2.5 bg-purple-500/10 rounded-md text-purple-400 font-mono text-xs font-bold border border-purple-500/20">
                    {selectedProject.category.toUpperCase()}
                  </div>
                  <span className="text-slate-400 font-mono text-xs">/ {selectedProject.id}_specifications.json</span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1 hover:bg-slate-800/60 rounded-lg text-slate-450 hover:text-white transition-colors cursor-pointer"
                  id="close-specs-modal-btn"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal window content */}
              <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-semibold text-slate-500">PROJECT PROFILE</span>
                  <h4 className="text-xl sm:text-2xl font-bold font-display text-white">
                    {selectedProject.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
                    {selectedProject.longDescription}
                  </p>
                </div>

                {/* Project Specs Matrix */}
                <div className="grid grid-cols-2 gap-4 bg-slate-900/50 p-4 rounded-xl border border-slate-850/80">
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-500 font-mono">CSE RATING</span>
                    <p className="text-sm text-indigo-300 font-semibold font-mono">{selectedProject.complexity} Complexity</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-500 font-mono">PRIMARY LAYER</span>
                    <p className="text-sm text-emerald-300 font-semibold font-mono">Backend System Engines</p>
                  </div>
                </div>

                {/* Key architectural highlights */}
                <div className="space-y-3.5">
                  <span className="text-[10px] font-mono text-pink-400 font-semibold uppercase tracking-wider block">Core Engineering Milestones</span>
                  <ul className="space-y-2.5">
                    {selectedProject.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="flex gap-3 text-xs sm:text-sm text-slate-300">
                        <span className="font-mono text-purple-400 font-semibold flex-shrink-0">
                          [{idx + 1}]
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Simulated Console Compiler box */}
                <div className="bg-slate-900/80 border border-slate-850 rounded-xl p-4 font-mono text-xs space-y-2 text-slate-450 select-none">
                  <div className="flex items-center space-x-1 text-emerald-400">
                    <Terminal className="h-4.5 w-4.5" />
                    <span>shravni-cli --verify {selectedProject.id}</span>
                  </div>
                  <div className="text-slate-500 pl-4 py-0.5 border-l-2 border-slate-800">
                    Checking {selectedProject.id} system dependencies... OK<br />
                    Mapping memory segments... 0x7FFF982A<br />
                    Consensus socket initialized. Server listening on PORT 3001.<br />
                    <span className="text-emerald-400 font-bold">Verification Successful (0 warnings, 0 errors).</span>
                  </div>
                </div>
              </div>

              {/* Modal window footer */}
              <div className="bg-slate-900/50 px-6 py-4 flex justify-between items-center border-t border-slate-800/80">
                <span className="text-[10px] text-slate-500 font-mono select-none">SHA1-SIGNATURE: SECURE</span>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-1.5 font-mono text-xs font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-lg cursor-pointer"
                >
                  DISMISS
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
