import { useState, useEffect } from 'react';
import { Terminal, Code, Cpu, Eye, Menu, X, Github, Linkedin, Mail } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Academics', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'CS Playground', id: 'playground' },
    { label: 'Coding Hub', id: 'coding-hub' },
    { label: 'Connect', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800/60 py-3 shadow-lg shadow-indigo-950/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand/Logo Logo */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center space-x-2 font-mono group text-left cursor-pointer"
            id="nav-logo-btn"
          >
            <div className="p-2 rounded-lg bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 text-white shadow-sm shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Terminal className="h-4 sm:h-5 w-4 sm:w-5" />
            </div>
            <div>
              <span className="text-white font-bold font-display text-sm sm:text-base tracking-tight select-none">
                shravni<span className="text-pink-400">.dev</span>
              </span>
              <div className="text-[10px] text-slate-400 font-mono hidden sm:block">
                ~/btech-cse % <span className="text-emerald-400 animate-pulse">■</span>
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1" id="desktop-nav">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium font-display transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'text-white bg-slate-800/40'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/20'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span 
                      id={`nav-pill-${item.id}`}
                      className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-indigo-400 via-pink-400 to-amber-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Button & Socials */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white p-1.5 hover:bg-slate-800/40 rounded-lg transition-colors"
              title="GitHub"
              id="header-social-github"
            >
              <Github className="h-4.5 w-4.5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-indigo-400 p-1.5 hover:bg-slate-800/40 rounded-lg transition-colors"
              title="LinkedIn"
              id="header-social-linkedin"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-4 py-1.5 font-mono text-xs font-semibold rounded-lg border border-indigo-500/50 hover:border-indigo-400 text-indigo-300 hover:text-indigo-200 bg-indigo-500/5 hover:bg-indigo-500/10 transition-all duration-300 cursor-pointer shadow-inner shadow-indigo-500/10"
              id="header-hire-btn"
            >
              make_contact()
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={mobileMenuOpen}
              id="mobile-menu-toggle-btn"
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-slate-950 border-b border-slate-800/90 ${
          mobileMenuOpen ? 'max-h-screen py-4 px-4 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="space-y-1.5">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-item-${item.id}`}
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-base font-semibold font-display transition-all ${
                  isActive
                    ? 'text-white bg-slate-800/60 border-l-4 border-indigo-500 pl-3'
                    : 'text-slate-300 hover:text-white hover:bg-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 pt-6 border-t border-slate-800 flex items-center justify-between px-4">
          <div className="flex space-x-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-indigo-400"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:shravnidambe583@gmail.com"
              className="text-slate-400 hover:text-pink-400"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-4 py-1.5 font-mono text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm"
          >
            connect.exe
          </button>
        </div>
      </div>
    </header>
  );
}
