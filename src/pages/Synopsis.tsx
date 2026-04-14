import React from 'react';
import DocumentViewer, { Page } from '../components/DocumentViewer';
import { PROJECT_DETAILS, TEAM_MEMBERS } from '../constants/content';

export default function Synopsis() {
  const toc = [
    { id: 'header', label: 'Title & Team' },
    { id: 'abstract', label: 'Abstract' },
    { id: 'intro', label: 'Introduction' },
    { id: 'objectives', label: 'Objectives' },
    { id: 'literature', label: 'Literature Review' },
    { id: 'methodology', label: 'Methodology' },
    { id: 'design', label: 'System Design' },
    { id: 'implementation', label: 'Implementation Plan' },
    { id: 'outcomes', label: 'Expected Outcomes' },
    { id: 'conclusion', label: 'Conclusion' },
  ];

  const totalPages = 3;

  return (
    <DocumentViewer title="Project Synopsis" toc={toc}>
      {/* Page 1: Header, Abstract, Intro */}
      <Page pageNumber={1} totalPages={totalPages}>
        <div className="space-y-10">
          <div id="header" className="text-center border-b border-slate-100 pb-10">
            <div className="space-y-1 mb-8">
              <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">Poornima College of Engineering</h2>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em]">Department of Advance Computing</p>
              <p className="text-[9px] text-slate-400">Even Sem 2025-26 • Project Synopsis</p>
            </div>
            
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              {PROJECT_DETAILS.title}: Empowering Students Through Open-Source Projects
            </h1>
            
            <div className="flex justify-center gap-8 mt-6">
              {TEAM_MEMBERS.map(m => (
                <div key={m.id} className="text-left">
                  <p className="text-[11px] font-bold text-slate-900">{m.name}</p>
                  <p className="text-[10px] text-slate-400">{m.id}</p>
                </div>
              ))}
            </div>
          </div>

          <section id="abstract">
            <h3 className="text-xs font-bold text-accent uppercase tracking-widest mb-3">Abstract</h3>
            <p className="text-sm text-slate-600 leading-relaxed text-justify">
              Poornima Nexus addresses the lack of practical software development experience among students, hindering career readiness. This open-source platform connects students with curated projects, mentorship, workshops, and a community. Utilizing React, Node.js, and iterative development, it aims to increase student participation in open source, demonstrably improve technical and soft skills, enhance career prospects, and foster a thriving community at Poornima College. The expected outcome is a bridge between academia and industry, preparing students for successful tech careers.
            </p>
          </section>

          <section id="intro">
            <h3 className="text-xs font-bold text-accent uppercase tracking-widest mb-3">Introduction</h3>
            <p className="text-sm text-slate-600 leading-relaxed text-justify">
              The demand for practical software skills surpasses traditional academic learning, hindering student careers. Poornima Nexus addresses this by linking Poornima College students with real-world open-source projects. This initiative aims to enhance their technical and collaborative abilities, making them industry-ready and improving their career prospects in the dynamic tech sector.
            </p>
          </section>

          <section id="objectives">
            <h3 className="text-xs font-bold text-accent uppercase tracking-widest mb-4">Objectives</h3>
            <div className="grid grid-cols-1 gap-3">
              {[
                { title: 'Project Access', desc: 'Facilitate access to curated open-source projects.' },
                { title: 'Skill Enhancement', desc: 'Improve coding skills and learn new technologies.' },
                { title: 'Collaboration', desc: 'Foster teamwork and communication skills.' },
                { title: 'Mentorship', desc: 'Provide mentorship and guidance from experienced developers.' },
                { title: 'Community Building', desc: 'Create a thriving open-source community.' },
                { title: 'Career Readiness', desc: 'Equip students for successful industry transitions.' }
              ].map((obj, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="w-5 h-5 rounded-full bg-accent text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-[12px] font-bold text-slate-900">{obj.title}</p>
                    <p className="text-[11px] text-slate-500">{obj.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </Page>

      {/* Page 2: Literature Review, Methodology */}
      <Page pageNumber={2} totalPages={totalPages}>
        <div className="space-y-12">
          <section id="literature">
            <h3 className="text-xs font-bold text-accent uppercase tracking-widest mb-6">Literature Review</h3>
            <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 italic text-slate-600 text-[13px] mb-6">
              "Improving Student Coding Skills through Open-Source Contributions"
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider">Key Themes</h4>
                <ul className="space-y-3">
                  <li className="text-[12px] text-slate-600 leading-relaxed">
                    <span className="font-bold text-slate-800">Skill Enhancement:</span> Active participation directly correlates with improved coding proficiency through exposure to real-world practices.
                  </li>
                  <li className="text-[12px] text-slate-600 leading-relaxed">
                    <span className="font-bold text-slate-800">Teamwork:</span> Collaborative contributions develop communication, conflict management, and coordination.
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider">Likely Findings</h4>
                <ul className="space-y-2 text-[12px] text-slate-500">
                  <li>• Statistically significant coding skill improvement.</li>
                  <li>• Enhanced team collaboration abilities.</li>
                  <li>• Code reviews are particularly beneficial for skill development.</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="methodology">
            <h3 className="text-xs font-bold text-accent uppercase tracking-widest mb-6">Methodology</h3>
            <div className="space-y-8">
              <div>
                <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-4">Phased Approach (Agile & Iterative)</h4>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    'Phase 1: Platform Development (UI/UX & Core Functionality)',
                    'Phase 2: Project Onboarding & Curation',
                    'Phase 3: Mentorship Program Setup',
                    'Phase 4: Workshop Development & Delivery',
                    'Phase 5: Community Building & Outreach'
                  ].map((phase, i) => (
                    <div key={i} className="flex items-center gap-3 text-[12px] text-slate-600 p-2 bg-white border border-slate-100 rounded shadow-sm">
                      <span className="font-bold text-accent">0{i+1}</span>
                      {phase}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-3">Technology Stack</h4>
                  <p className="text-[12px] text-slate-500">React, HTML, Tailwind CSS, JavaScript, Google Analytics</p>
                </div>
                <div>
                  <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-3">Infrastructure</h4>
                  <p className="text-[12px] text-slate-500">AWS/Heroku Hosting, VS Code, MongoDB/PostgreSQL</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </Page>

      {/* Page 3: Design, Outcomes, Conclusion */}
      <Page pageNumber={3} totalPages={totalPages}>
        <div className="space-y-12">
          <section id="design">
            <h3 className="text-xs font-bold text-accent uppercase tracking-widest mb-6">Proposed System Design</h3>
            
            {/* Visual Architecture Diagram */}
            <div className="mb-10 p-6 bg-slate-900 rounded-2xl overflow-hidden relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.1),transparent)]" />
              <div className="relative z-10 flex flex-col items-center gap-8">
                <div className="flex items-center justify-center gap-4 w-full">
                  <div className="flex-1 p-3 bg-white/5 border border-white/10 rounded-xl text-center">
                    <p className="text-[10px] font-bold text-white uppercase tracking-wider mb-1">Frontend</p>
                    <p className="text-[9px] text-slate-400">React • Tailwind</p>
                  </div>
                  <div className="w-8 h-[1px] bg-slate-700" />
                  <div className="flex-1 p-3 bg-accent/20 border border-accent/30 rounded-xl text-center">
                    <p className="text-[10px] font-bold text-accent uppercase tracking-wider mb-1">API Layer</p>
                    <p className="text-[9px] text-slate-300">Node.js • Express</p>
                  </div>
                  <div className="w-8 h-[1px] bg-slate-700" />
                  <div className="flex-1 p-3 bg-white/5 border border-white/10 rounded-xl text-center">
                    <p className="text-[10px] font-bold text-white uppercase tracking-wider mb-1">Backend</p>
                    <p className="text-[9px] text-slate-400">Business Logic</p>
                  </div>
                </div>
                
                <div className="flex gap-20">
                  <div className="relative">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-[1px] h-8 bg-slate-700" />
                    <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-center min-w-[120px]">
                      <p className="text-[10px] font-bold text-white uppercase tracking-wider mb-1">Database</p>
                      <p className="text-[9px] text-slate-400">MongoDB</p>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-[1px] h-8 bg-slate-700" />
                    <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-center min-w-[120px]">
                      <p className="text-[10px] font-bold text-white uppercase tracking-wider mb-1">External</p>
                      <p className="text-[9px] text-slate-400">GitHub APIs</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-4">Functional Requirements</h4>
                <ul className="space-y-2 text-[12px] text-slate-600">
                  <li>• User Management & Profiles</li>
                  <li>• Project Discovery & Search</li>
                  <li>• Contribution Tracking</li>
                  <li>• Mentorship Matching</li>
                  <li>• Community Forum</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-4">Non-Functional Requirements</h4>
                <ul className="space-y-2 text-[12px] text-slate-600">
                  <li>• Usability & Intuitive Navigation</li>
                  <li>• Performance & Fast Loading</li>
                  <li>• Scalability for Growing Users</li>
                  <li>• Reliability & Security</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="outcomes">
            <h3 className="text-xs font-bold text-accent uppercase tracking-widest mb-6">Expected Outcomes</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { t: 'Increased Engagement', d: 'Significant rise in active open-source participation.' },
                { t: 'Enhanced Skills', d: 'Demonstrable improvement in coding and tool proficiency.' },
                { t: 'Collaboration', d: 'Better teamwork and problem-solving abilities.' },
                { t: 'Career Readiness', d: 'Stronger portfolios and professional networks.' }
              ].map((item, i) => (
                <div key={i} className="p-4 border border-slate-100 rounded-xl">
                  <p className="text-[12px] font-bold text-slate-900 mb-1">{item.t}</p>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{item.d}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="conclusion" className="pt-8 border-t border-slate-100">
            <h3 className="text-xs font-bold text-accent uppercase tracking-widest mb-4">Conclusion</h3>
            <p className="text-sm text-slate-600 leading-relaxed text-justify">
              Poornima Nexus aims to bridge the academia-industry gap by connecting students with open-source projects, fostering crucial practical skills and collaboration. This platform will empower Poornima College students with real-world experience, making them more competitive in the tech industry and contributing to the open-source ecosystem.
            </p>
            
            <div className="mt-10 pt-6 border-t border-slate-100 flex justify-between items-center">
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                Final Deliverable: Vercel & GitHub
              </div>
              <div className="flex gap-4">
                <span className="text-[10px] text-accent font-bold underline cursor-pointer">View Repository</span>
                <span className="text-[10px] text-accent font-bold underline cursor-pointer">Live Demo</span>
              </div>
            </div>
          </section>
        </div>
      </Page>
    </DocumentViewer>
  );
}
