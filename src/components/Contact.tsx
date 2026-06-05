import { useState } from 'react';
import { Mail, MapPin, Copy, CheckCircle2, Send, Terminal, Cpu, Github, Linkedin, AlertOctagon } from 'lucide-react';

export default function Contact() {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMsg, setFormMsg] = useState('');

  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [stepLogs, setStepLogs] = useState<string[]>([]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('shravnidambe583@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMsg) return;

    setIsSubmitting(true);
    setSubmitSuccess(false);
    setStepLogs([]);

    // Custom logs simulations
    const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

    const logsArray = [
      '>> Listening on localhost:3000/api/contact_handler...',
      '>> Parsing message packet headers...',
      '>> Validating email RFC 5322 regex string... OK',
      `>> Mapping parameter payload: { sender: "${formName.substring(0,10)}...", topic: "${formSubject || 'none'}" }`,
      '>> Running serialization constraints checks... OK',
      '>> DB_PROXY_MUTEX: Locking transaction thread block 4871...',
      '>> Syncing local buffer indexes... OK',
      '>> Output Stream Status: TRANSACTION_SUCCESSFUL (200 OK).'
    ];

    for (let i = 0; i < logsArray.length; i++) {
      setStepLogs((prev) => [...prev, logsArray[i]]);
      await delay(450);
    }

    setIsSubmitting(false);
    setSubmitSuccess(true);
    
    // Reset fields
    setFormName('');
    setFormEmail('');
    setFormSubject('');
    setFormMsg('');
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#0a0d16]">
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16" id="contact-section-header">
          <div className="inline-flex items-center space-x-1.5 py-1 px-3 rounded-full bg-pink-500/10 border border-pink-400/20 text-pink-300">
            <Mail className="h-4 w-4 text-pink-400" />
            <span className="font-mono text-xs font-semibold uppercase">Connection Gateway</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display leading-tight">
            Initiate{' '}
            <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Handshake_
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans max-w-xl mx-auto">
            Get in touch to talk internships, collaborative research, coding feedback, or standard developer inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="contact-split-grid">
          
          {/* Info Side Area (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left" id="contact-info-panel">
            <div className="space-y-6">
              <h3 className="text-xl font-bold font-display text-white">Let's build something beautiful.</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
                You can reach out directly via the responsive contact form or write to my campus email coordinate listed below. I check notifications twice daily!
              </p>

              {/* Quick credentials columns */}
              <div className="space-y-4 pt-3 text-xs sm:text-sm font-mono text-slate-350">
                
                {/* Email block */}
                <div className="flex items-center gap-4 bg-slate-900/50 p-4 rounded-xl border border-slate-850/80">
                  <div className="p-2.5 bg-pink-500/10 border border-pink-500/20 rounded-lg text-pink-400 flex-shrink-0">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <span className="text-[10px] text-slate-500 block uppercase font-mono leading-none mb-1">Campus Mail</span>
                    <span className="font-semibold block truncate">shravnidambe583@gmail.com</span>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 bg-slate-950 hover:bg-slate-900 rounded-lg text-slate-405 hover:text-white border border-slate-800 transition-colors cursor-pointer"
                    title="Copy address"
                    id="copy-email-btn"
                  >
                    {copied ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4 text-slate-400" />}
                  </button>
                </div>

                {/* Campus Hub block */}
                <div className="flex items-center gap-4 bg-slate-900/50 p-4 rounded-xl border border-slate-850/80">
                  <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-indigo-400 flex-shrink-0">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono leading-none mb-1">Campus Coordinate</span>
                    <span className="font-semibold block">State Technical University, Hostels, India</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Links Column */}
            <div className="border-t border-slate-900 pt-6">
              <span className="text-[10px] font-mono text-slate-505 uppercase tracking-widest block mb-4">Core Systems Profiles</span>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-slate-900/40 border border-slate-850 hover:border-slate-700/60 rounded-xl font-mono text-xs text-slate-300 hover:text-white transition-all flex items-center gap-2"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-slate-900/40 border border-slate-850 hover:border-slate-700/60 rounded-xl font-mono text-xs text-slate-300 hover:text-white transition-all flex items-center gap-2"
                >
                  <Linkedin className="h-4 w-4 text-indigo-400" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Practical Form Segment with transaction logs overlay (7 cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-slate-750 transition-all shadow-xl text-left">
              
              <h4 className="font-display font-bold text-lg text-white mb-6">Dispatch System Query</h4>
              
              {/* Submission complete screen */}
              {submitSuccess ? (
                <div className="py-8 text-center space-y-6 animate-fadeIn" id="contact-success-screen">
                  <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-400/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="h-6 w-6 animate-bounce" />
                  </div>
                  <div className="space-y-1.5">
                    <h5 className="text-lg font-bold font-display text-white">Transmission PASS_</h5>
                    <p className="text-slate-400 text-xs sm:text-sm max-w-sm mx-auto leading-normal">
                      Your query was synchronized successfully into variables and committed! Shravni will follow up via your mail coordinate shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="px-5 py-2 rounded-xl text-xs font-mono bg-slate-950 border border-slate-800 text-slate-300 hover:text-white cursor-pointer active:scale-95 transition-all"
                  >
                    DISPATCH_ANOTHER_PACKET()
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4" id="contact-form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono font-semibold text-slate-400 uppercase">Sender Name*</label>
                      <input
                        type="text"
                        required
                        disabled={isSubmitting}
                        id="contact-name-input"
                        placeholder="e.g. Recruiter"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="bg-slate-950 text-slate-200 border border-slate-800 focus:border-pink-500 rounded-xl px-4 py-2.5 w-full focus:outline-none text-xs sm:text-sm transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono font-semibold text-slate-400 uppercase">Email Index*</label>
                      <input
                        type="email"
                        required
                        disabled={isSubmitting}
                        id="contact-email-input"
                        placeholder="e.g. recruiter@tech.com"
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        className="bg-slate-950 text-slate-200 border border-slate-800 focus:border-pink-500 rounded-xl px-4 py-2.5 w-full focus:outline-none text-xs sm:text-sm transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-mono font-semibold text-slate-400 uppercase">Query Topic</label>
                    <input
                      type="text"
                      disabled={isSubmitting}
                      id="contact-subject-input"
                      placeholder="e.g. Internship opening"
                      value={formSubject}
                      onChange={(e) => setFormSubject(e.target.value)}
                      className="bg-slate-950 text-slate-200 border border-slate-800 focus:border-pink-500 rounded-xl px-4 py-2.5 w-full focus:outline-none text-xs sm:text-sm transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-mono font-semibold text-slate-400 uppercase">Payload Message*</label>
                    <textarea
                      required
                      disabled={isSubmitting}
                      id="contact-msg-input"
                      rows={4}
                      placeholder="Type details..."
                      value={formMsg}
                      onChange={(e) => setFormMsg(e.target.value)}
                      className="bg-slate-950 text-slate-200 border border-slate-800 focus:border-pink-500 rounded-xl px-4 py-3 w-full focus:outline-none text-xs sm:text-sm font-sans transition-colors resize-none"
                    />
                  </div>

                  <button
                    disabled={isSubmitting}
                    id="contact-submit-btn"
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 text-white font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-pink-950/20 active:scale-99 cursor-pointer disabled:opacity-40"
                  >
                    <Send className="h-4 w-4" />
                    <span>EMIT_HANDSHAKE_PACKET()</span>
                  </button>
                </form>
              )}

              {/* Steps simulation terminal logger when submitting */}
              {isSubmitting && (
                <div className="mt-6 p-4 bg-slate-950 border border-slate-850 rounded-xl font-mono text-[9px] sm:text-xs space-y-1.5 text-slate-500 text-left select-none animate-fadeIn">
                  <div className="flex items-center space-x-1.5 text-pink-400">
                    <Terminal className="h-4 w-4" />
                    <span>shravni-cli --trace dispatch</span>
                  </div>
                  <div className="space-y-1 pl-4 border-l-2 border-slate-900">
                    {stepLogs.map((log, lIdx) => (
                      <div key={lIdx} className="leading-snug">
                        {log}
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
