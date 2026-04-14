import React from 'react';
import DocumentViewer, { Page } from '../components/DocumentViewer';
import { PROJECT_DETAILS, TEAM_MEMBERS } from '../constants/content';
import { CheckCircle2, User, Mail, Phone, ShieldCheck, Cpu, Globe, Database, Layout, Github, Users } from 'lucide-react';

export default function ProjectProposal() {
  const toc = [
    { id: 'header', label: 'Proposal Header' },
    { id: 'team', label: 'Team Details' },
    { id: 'focus', label: 'Focus Area' },
    { id: 'description', label: 'Significance' },
    { id: 'correlation', label: 'Industrial Correlation' },
    { id: 'tools', label: 'Tech Stack' },
  ];

  const totalPages = 2;

  return (
    <DocumentViewer title="Project Proposal" toc={toc}>
      {/* Page 1: Header, Team, Focus Area, Description */}
      <Page pageNumber={1} totalPages={totalPages}>
        <div className="space-y-12">
          <div id="header" className="text-center border-b border-slate-100 pb-10">
            <div className="space-y-1 mb-8">
              <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">{PROJECT_DETAILS.college}</h2>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em]">{PROJECT_DETAILS.department}</p>
              <p className="text-[9px] text-slate-400 uppercase tracking-widest">Even Semester: 2025-26 • B.Tech-VIII Semester</p>
            </div>
            
            <div className="inline-block px-4 py-1.5 bg-accent/10 rounded-full mb-6">
              <span className="text-[10px] font-bold text-accent uppercase tracking-[0.2em]">Project Proposal Form</span>
            </div>
            
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              {PROJECT_DETAILS.title}: Empowering Students Through Open-Source Projects
            </h1>
            
            <div className="flex flex-col items-center gap-1 mt-6">
              <p className="text-[11px] text-slate-400 uppercase tracking-widest font-bold">Project Guide</p>
              <p className="text-sm font-bold text-slate-900">Dr. Keshav Dev Gupta</p>
              <p className="text-[10px] text-slate-500">Associate Professor</p>
            </div>
          </div>

          <section id="team">
            <h3 className="text-xs font-bold text-accent uppercase tracking-widest mb-6 flex items-center gap-2">
              <Users className="w-3.5 h-3.5" />
              1) Details of Team Members
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {TEAM_MEMBERS.map((m, i) => (
                <div key={m.id} className="group flex items-center gap-6 p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-sm transition-all">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-accent transition-colors">
                    <User className="w-6 h-6" />
                  </div>
                  <div className="flex-1 grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Registration ID</p>
                      <p className="text-xs font-bold text-slate-900">{m.id}</p>
                      <p className="text-[11px] text-slate-600 mt-1">{m.name}</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Contact Details</p>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-600">
                        <Phone className="w-3 h-3" /> {m.contact}
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-600 mt-0.5">
                        <Mail className="w-3 h-3" /> {m.email.split('@')[0]}
                      </div>
                    </div>
                    <div className="flex flex-col justify-center items-end">
                      {i === 0 ? (
                        <div className="flex items-center gap-2 px-3 py-1 bg-accent/10 text-accent rounded-full border border-accent/20">
                          <ShieldCheck className="w-3 h-3" />
                          <span className="text-[9px] font-bold uppercase tracking-wider">Scrum Master</span>
                        </div>
                      ) : (
                        <span className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">Team Member</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="focus">
            <h3 className="text-xs font-bold text-accent uppercase tracking-widest mb-6 flex items-center gap-2">
              <Layout className="w-3.5 h-3.5" />
              4) Focus Area of Project
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Artificial Intelligence', checked: false },
                { label: 'Internet of Things (IOT)', checked: false },
                { label: 'Application Development with BI', checked: true, sub: '(Mobile & Web)' },
                { label: 'Cloud Computing', checked: false },
                { label: 'Big Data Analytics and Data Mining', checked: false },
                { label: 'Computer Networks & Security', checked: false },
                { label: 'Data Science & Data Analytics', checked: false },
              ].map((area, i) => (
                <div key={i} className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${area.checked ? 'bg-accent/5 border-accent/20' : 'bg-white border-slate-100'}`}>
                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${area.checked ? 'bg-accent border-accent text-white' : 'bg-white border-slate-300'}`}>
                    {area.checked && <CheckCircle2 className="w-3 h-3" />}
                  </div>
                  <div>
                    <p className={`text-[11px] font-bold ${area.checked ? 'text-slate-900' : 'text-slate-500'}`}>{area.label}</p>
                    {area.sub && <p className="text-[9px] text-slate-400">{area.sub}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="description">
            <h3 className="text-xs font-bold text-accent uppercase tracking-widest mb-4 flex items-center gap-2">
              <Globe className="w-3.5 h-3.5" />
              5) Significance of the Project
            </h3>
            <div className="prose prose-slate max-w-none">
              <p className="text-[13px] text-slate-600 leading-relaxed text-justify">
                The Poornima Nexus project operates in the critical intersection of computer science education and the professional software development industry. The project's area of focus is addressing the growing skill gap between what is taught in traditional academic curricula and what is required by employers. While formal education provides a strong theoretical foundation, it often lacks the emphasis on practical, collaborative, and real-world project experience.
              </p>
              <p className="text-[13px] text-slate-600 leading-relaxed text-justify mt-4">
                The significance of Poornima Nexus lies in its innovative approach to bridging this gap. By creating a dedicated platform for open-source contributions, the project serves as a practical training ground. It provides a structured environment where students can apply their knowledge, learn from experienced mentors, and collaborate with peers on meaningful projects.
              </p>
            </div>
          </section>
        </div>
      </Page>

      {/* Page 2: Correlation, Tech Stack */}
      <Page pageNumber={2} totalPages={totalPages}>
        <div className="space-y-12">
          <section id="correlation">
            <h3 className="text-xs font-bold text-accent uppercase tracking-widest mb-6 flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5" />
              6) Correlation with Industrial Training
            </h3>
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
              <h4 className="text-sm font-bold text-slate-900 mb-4">Bridging the Academia-Industry Gap</h4>
              <p className="text-[13px] text-slate-600 leading-relaxed text-justify">
                Industrial training and non-syllabus projects are crucial for student development, offering practical experience that complements theoretical knowledge. While industrial training provides exposure to a real-world corporate environment, non-syllabus projects—like open-source contributions—offer a flexible way to build skills and a portfolio.
              </p>
              <p className="text-[13px] text-slate-600 leading-relaxed text-justify mt-4">
                The skills developed from open-source work, such as version control, problem-solving, and teamwork, directly translate to success in an industrial setting, creating a powerful feedback loop that significantly enhances overall competence and career readiness.
              </p>
            </div>
          </section>

          <section id="tools">
            <h3 className="text-xs font-bold text-accent uppercase tracking-widest mb-6 flex items-center gap-2">
              <Database className="w-3.5 h-3.5" />
              7) Tools and Technologies to be used
            </h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { name: 'ReactJS', icon: Globe, color: 'text-blue-500' },
                { name: 'Node.js', icon: Cpu, color: 'text-green-600' },
                { name: 'MongoDB', icon: Database, color: 'text-emerald-500' },
                { name: 'Tailwind CSS', icon: Layout, color: 'text-sky-400' },
                { name: 'Bootstrap', icon: Layout, color: 'text-purple-600' },
                { name: 'GitHub', icon: Github, color: 'text-slate-900' },
              ].map((tech, i) => (
                <div key={i} className="flex flex-col items-center gap-3 p-6 bg-white border border-slate-100 rounded-2xl hover:border-accent/30 hover:shadow-sm transition-all group">
                  <div className={`p-3 rounded-xl bg-slate-50 group-hover:bg-accent/5 transition-colors ${tech.color}`}>
                    <tech.icon className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-bold text-slate-700">{tech.name}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="pt-12 border-t border-slate-100 flex justify-between items-center">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Submission Date</p>
              <p className="text-xs font-bold text-slate-900">April 14, 2026</p>
            </div>
            <div className="flex gap-12">
              <div className="text-center">
                <div className="w-24 h-[1px] bg-slate-200 mb-2" />
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Team Leader</p>
              </div>
              <div className="text-center">
                <div className="w-24 h-[1px] bg-slate-200 mb-2" />
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Project Guide</p>
              </div>
            </div>
          </div>
        </div>
      </Page>
    </DocumentViewer>
  );
}
