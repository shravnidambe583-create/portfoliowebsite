import { useState } from 'react';
import { Cpu, Github, ExternalLink, GraduationCap, Award, CheckCircle2, Star, Flame, Trophy } from 'lucide-react';
import { CodingProfile } from '../types';

export default function CodingStats() {
  const [flippedIdx, setFlippedIdx] = useState<number | null>(null);

  const profiles: CodingProfile[] = [
    {
      platform: 'LeetCode',
      username: 'shravni214',
      rating: '1,740 (Top 12%)',
      solvedCount: 420,
      badge: 'Knight Candidate',
      colorClass: 'from-amber-500 via-orange-500 to-amber-600 border-amber-500/20 shadow-amber-950/10',
      globalRank: '48,150',
      url: 'https://leetcode.com',
    },
    {
      platform: 'Codeforces',
      username: 'shravnidambe',
      rating: '1,420 (Specialist)',
      solvedCount: 180,
      badge: 'Specialist',
      colorClass: 'from-sky-500 via-indigo-500 to-blue-600 border-sky-500/20 shadow-sky-950/10',
      globalRank: 'Specialist Division',
      url: 'https://codeforces.com',
    },
    {
      platform: 'GitHub',
      username: 'shravnidambe',
      rating: '480+ Commits (2025)',
      solvedCount: 38, // Repositories
      badge: 'Active Contributor',
      colorClass: 'from-purple-500 via-pink-500 to-indigo-600 border-purple-500/20 shadow-purple-950/10',
      globalRank: '32 Contributions last month',
      url: 'https://github.com',
    }
  ];

  const credentials = [
    {
      title: 'Google Cloud Certified Associate Cloud Engineer',
      issuer: 'Google Cloud Platform',
      date: 'Earned: Oct 2025',
      id: 'ID: GCP-ACE-9824AB',
      skills: ['GCP IAM', 'GKE Containers', 'Cloud SQL Systems', 'Stackdriver Monitoring']
    },
    {
      title: 'Certified Oracle Java Programmer Associate',
      issuer: 'Oracle Academy',
      date: 'Earned: Dec 2024',
      id: 'ID: OJA-887413',
      skills: ['Multithreading', 'OOP Abstractions', 'Garbage Collection Algorithms', 'Exception Handling']
    },
    {
      title: 'PostgreSQL Relational DB Architect Developer',
      issuer: 'Drizzle DB Training Conclave',
      date: 'Earned: Mar 2025',
      id: 'ID: PSQL-MAR-2194',
      skills: ['B+Tree Indexes', 'ACID Isolations', 'Normal Forms modeling', 'Query optimizations']
    }
  ];

  return (
    <section id="coding-hub" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      <div className="absolute bottom-1/2 right-1/4 w-80 h-80 bg-blue-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16" id="codingstats-header">
          <div className="inline-flex items-center space-x-1.5 py-1 px-3 rounded-full bg-sky-500/10 border border-sky-400/20 text-sky-300">
            <Trophy className="h-4 w-4" />
            <span className="font-mono text-xs font-semibold uppercase">Coding Chronicles</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display leading-tight">
            Competitive Profiles &amp;{' '}
            <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Credentials
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-sans max-w-xl mx-auto">
            Live indicators of algorithm problem counts, competitive developer ratings, and cloud system verifications.
          </p>
        </div>

        {/* Profiles Deck Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mb-20" id="profiles-grid-deck">
          {profiles.map((prof) => (
            <div
              key={prof.platform}
              id={`profile-card-${prof.platform.toLowerCase()}`}
              className="group relative bg-[#090b14] border border-slate-850/80 rounded-3xl overflow-hidden hover:border-slate-700/60 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              {/* Colored top gradient bar glow banner */}
              <div className={`h-2 bg-gradient-to-r ${prof.colorClass}`} />
              
              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex justify-between items-center">
                  <span className="font-display text-lg font-bold text-white group-hover:text-indigo-350 transition-colors">
                    {prof.platform}
                  </span>
                  {prof.platform === 'GitHub' ? (
                    <Github className="h-6 w-6 text-slate-400 group-hover:text-white transition-colors" />
                  ) : (
                    <span className="text-[10px] uppercase font-mono text-indigo-400 px-2 py-0.5 rounded bg-indigo-500/5 border border-indigo-500/15">
                      Competitive
                    </span>
                  )}
                </div>

                {/* Main metric row display */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-500 font-mono uppercase block">Active Handle</span>
                      <strong className="text-slate-200 font-mono text-base font-semibold">@{prof.username}</strong>
                    </div>
                    {prof.platform !== 'GitHub' ? (
                      <div className="text-right">
                        <span className="text-[10px] text-slate-500 font-mono uppercase block">Max Rating</span>
                        <strong className="text-amber-400 text-sm font-mono font-bold leading-none">{prof.rating}</strong>
                      </div>
                    ) : (
                      <div className="text-right">
                        <span className="text-[10px] text-slate-500 font-mono block">COMMITS</span>
                        <strong className="text-emerald-400 text-sm font-mono font-semibold">{prof.rating}</strong>
                      </div>
                    )}
                  </div>

                  {/* Solved Problems progress ticker visualization */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-mono text-slate-400">
                      <span>{prof.platform === 'GitHub' ? 'Repositories Created' : 'Solved Submissions'}</span>
                      <span className="text-white font-medium">{prof.solvedCount} Units</span>
                    </div>

                    <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                      {/* Simulating progress of the slider dial */}
                      <div 
                        className={`h-full bg-gradient-to-r ${prof.colorClass.split(' ').slice(0,2).join(' ')} rounded-full`}
                        style={{ width: prof.platform === 'LeetCode' ? '65%' : prof.platform === 'Codeforces' ? '45%' : '80%' }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-900 pt-4 text-xs font-mono">
                  <span className="text-slate-450">{prof.globalRank}</span>
                  <span className="text-indigo-400 bg-indigo-500/5 px-2.5 py-0.5 border border-indigo-500/10 rounded-full font-semibold">
                    {prof.badge}
                  </span>
                </div>
              </div>

              {/* Card Footer External Redirect anchor */}
              <a
                href={prof.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900/30 hover:bg-slate-900 border-t border-slate-900 px-6 py-3.5 text-xs text-slate-400 hover:text-white transition-colors flex items-center justify-between"
              >
                <span>Compile metrics live profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>

        {/* CREDENTIALS CABINET */}
        <div id="credentials-shelf" className="space-y-8 max-w-4xl mx-auto">
          <div className="flex items-center space-x-2.5" id="credentials-heading">
            <Award className="h-5.5 w-5.5 text-indigo-400" />
            <h3 className="font-display font-semibold text-lg sm:text-xl text-white">System Certifications Cabinet</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="certs-container">
            {credentials.map((cred, idx) => (
              <div
                key={idx}
                id={`cert-capsule-${idx}`}
                className="bg-slate-900/50 p-5 rounded-2xl border border-slate-850 hover:border-slate-800 transition-all duration-300 flex flex-col justify-between space-y-4 hover:shadow-lg text-left"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <span className="text-[9px] font-bold font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded border border-indigo-500/20 uppercase">
                      verified_lic
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">{cred.date}</span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-sm sm:text-base font-semibold text-white font-display leading-tight">{cred.title}</h4>
                    <span className="text-[10px] text-slate-400 block font-mono">{cred.issuer}</span>
                  </div>

                  {/* Skills lists */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {cred.skills.slice(0,3).map((sk) => (
                      <span
                        key={sk}
                        className="text-[9px] font-mono font-medium text-slate-350 bg-slate-950 px-2 py-0.5 rounded border border-slate-900 leading-none"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-900 pt-3 flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span>{cred.id}</span>
                  <div className="flex items-center text-emerald-400 space-x-1">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>AUTH_PASS</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
