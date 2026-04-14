import React from 'react';
import DocumentViewer, { Page } from '../components/DocumentViewer';
import { PROJECT_DETAILS, TEAM_MEMBERS } from '../constants/content';
import { ShieldCheck, FileText, List, Table as TableIcon, Info, BookOpen, CheckCircle2, Layout, Cpu, Database, Globe, LineChart } from 'lucide-react';

export default function ProjectReport() {
  const chapters = [
    { id: 'cover', label: 'Cover Page' },
    { id: 'cert', label: 'Department Certificate' },
    { id: 'decl', label: 'Candidate Declaration' },
    { id: 'ack', label: 'Acknowledgement' },
    { id: 'lof', label: 'List of Figures' },
    { id: 'lot', label: 'List of Tables' },
    { id: 'loa', label: 'List of Acronyms' },
    { id: 'ch1', label: 'Chapter 1: Introduction' },
    { id: 'ch2', label: 'Chapter 2: Literature Survey' },
    { id: 'ch3', label: 'Chapter 3: Theoretical Aspects' },
    { id: 'ch4', label: 'Chapter 4: Methodology' },
    { id: 'ch5', label: 'Chapter 5: Design & Implementation' },
    { id: 'ch6', label: 'Chapter 6: Results & Analysis' },
    { id: 'ch7', label: 'Chapter 7: Conclusion' },
    { id: 'ref', label: 'References' },
  ];

  const totalPages = 12;

  return (
    <DocumentViewer title="Project Report" toc={chapters}>
      {/* Page 1: Cover */}
      <Page pageNumber={1} totalPages={totalPages}>
        <div className="min-h-[800px] flex flex-col items-center justify-between py-12 text-center">
          <div className="space-y-4">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-tight uppercase">
              {PROJECT_DETAILS.title}
            </h1>
            <p className="text-lg text-slate-500 font-medium italic">
              Empowering Students Through Open-Source Projects
            </p>
          </div>

          <div className="max-w-xl space-y-6">
            <p className="text-sm text-slate-600 leading-relaxed">
              A project report submitted in partial fulfilment of the requirements for the award of the degree of
            </p>
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-slate-900">Bachelor of Technology</h2>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">in</p>
              <h3 className="text-xl font-bold text-slate-800">Computer Science & Engineering (Artificial Intelligence)</h3>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-12 w-full max-w-2xl text-left">
            <div className="space-y-4">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">By</p>
              <div className="space-y-2">
                {TEAM_MEMBERS.map(m => (
                  <div key={m.id}>
                    <p className="text-sm font-bold text-slate-900">{m.name}</p>
                    <p className="text-[10px] text-slate-500 font-mono">Reg No: {m.id}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Under the guidance of</p>
              <div>
                <p className="text-sm font-bold text-slate-900">Dr. Keshav Dev Gupta</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Associate Professor</p>
                <p className="text-[10px] text-slate-400">Department of Advance Computing</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="w-24 h-24 mx-auto bg-slate-50 rounded-full flex items-center justify-center border border-slate-100 p-4">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyezPnFxvfCSp0z_W2hg_MtuvNeIp4JDdrkcuynFcLcQ&s" alt="College Logo" className="opacity-50 grayscale" referrerPolicy="no-referrer" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">(Session 2025-26)</p>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest">{PROJECT_DETAILS.department}</h4>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest">{PROJECT_DETAILS.college}</h4>
              <p className="text-[10px] text-slate-500">ISI-6, RIICO Institutional Area, Sitapura, Jaipur – 302022</p>
              <p className="text-xs font-bold text-slate-900 mt-4 uppercase tracking-widest">April, 2026</p>
            </div>
          </div>
        </div>
      </Page>

      {/* Page 2: Certificate & Declaration */}
      <Page pageNumber={2} totalPages={totalPages}>
        <div className="space-y-16">
          <section id="cert" className="space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-xl font-bold text-slate-900 uppercase tracking-[0.2em]">Department Certificate</h2>
              <div className="w-12 h-1 bg-accent mx-auto rounded-full" />
            </div>
            <p className="text-sm text-slate-600 leading-relaxed text-justify indent-12">
              This is to certify that <strong>Aayush Sharma (PCE22CA001), Divyam Upadhyay (PCE22CA015), Utkarsh Batham (PCE22CA058)</strong> of the VIII semester Department of Advance Computing, has submitted this Project report entitled <strong>“Poornima Nexus: Empowering Students Through Open Source Projects”</strong> under the supervision of <strong>Dr. Keshav Dev Gupta, Associate Professor</strong> working in division of Advance Computing as per the requirements of the Bachelor of Technology program at Poornima College of Engineering, Jaipur affiliated by Rajasthan Technical University.
            </p>
            <div className="flex justify-between pt-12">
              <div className="text-center space-y-1">
                <div className="w-32 h-[1px] bg-slate-200 mb-2" />
                <p className="text-xs font-bold text-slate-900">Dr. Amol Saxena</p>
                <p className="text-[10px] text-slate-50 text-slate-500 uppercase tracking-wider">HOD, Dept. of Advance Computing</p>
              </div>
              <div className="text-center space-y-1">
                <div className="w-32 h-[1px] bg-slate-200 mb-2" />
                <p className="text-xs font-bold text-slate-900">Dr. Keshav Dev Gupta</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Project Coordinator - CSE (AI)</p>
              </div>
            </div>
          </section>

          <section id="decl" className="space-y-8 pt-12 border-t border-slate-50">
            <div className="text-center space-y-2">
              <h2 className="text-xl font-bold text-slate-900 uppercase tracking-[0.2em]">Candidate’s Declaration</h2>
              <div className="w-12 h-1 bg-accent mx-auto rounded-full" />
            </div>
            <p className="text-sm text-slate-600 leading-relaxed text-justify">
              We hereby declare that the work which is being presented in this project report entitled <strong>“Poornima Nexus: Empowering Students Through Open-Source Projects”</strong> in the partial fulfilment for the award of the Degree of Bachelor of Technology in Computer Sc. & Engineering (Artificial Intelligence), submitted in the Department of Advance Computing, Poornima College of Engineering, Jaipur, is an authentic record of our own work done during the period from <strong>Dec 2025 to Apr 2026</strong> under the supervision and guidance of <strong>Dr. Keshav Dev Gupta</strong>.
            </p>
            <div className="grid grid-cols-2 gap-4 text-xs">
              {TEAM_MEMBERS.map(m => (
                <div key={m.id} className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <p className="font-bold text-slate-900">{m.name}</p>
                  <p className="text-slate-500">{m.id}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </Page>

      {/* Page 3: Acknowledgement & Lists */}
      <Page pageNumber={3} totalPages={totalPages}>
        <div className="space-y-12">
          <section id="ack" className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-xl font-bold text-slate-900 uppercase tracking-[0.2em]">Acknowledgement</h2>
              <div className="w-12 h-1 bg-accent mx-auto rounded-full" />
            </div>
            <div className="prose prose-slate prose-sm max-w-none text-justify leading-relaxed text-slate-600">
              <p>I would like to convey my profound sense of reverence and admiration to my supervisor <strong>Dr. Keshav Dev Gupta</strong>, Associate Professor, Department of Advance Computing, Poornima College of Engineering, for his intense concern, attention, priceless direction, guidance and encouragement throughout this research work.</p>
              <p>I am grateful to <strong>Dr. Mahesh Bundele</strong>, Principal & Director and <strong>Dr. Pankaj Dhemla</strong>, Vice-Principal for providing the necessary resources and a conducive environment to carry out this project.</p>
              <p>My special heartfelt gratitude goes to <strong>Dr. Amol Saxena</strong>, HOD and <strong>Dr. Kamlesh Gautam</strong>, Dy. HOD, for unvarying support and motivation.</p>
              <p>I am deeply thankful to my parents and all other family members for their blessings and inspiration. At last, but not least I would like to give special thanks to God who enabled me to complete my dissertation on time.</p>
            </div>
          </section>

          <div className="grid grid-cols-2 gap-8 pt-12 border-t border-slate-50">
            <section id="lof" className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <List className="w-3.5 h-3.5" /> List of Figures
              </h3>
              <div className="space-y-2 text-[10px]">
                {[
                  { n: '6.1', d: 'Students in development' },
                  { n: '6.2', d: 'RTU Result Analyzer' },
                  { n: '6.3', d: 'Text to Handwriting Converter' },
                  { n: '6.4', d: 'Projects in development' },
                  { n: '6.5', d: 'Distribution of project types' }
                ].map(f => (
                  <div key={f.n} className="flex justify-between border-b border-slate-50 pb-1">
                    <span className="text-slate-500 font-mono">Fig {f.n}</span>
                    <span className="text-slate-900 font-medium">{f.d}</span>
                  </div>
                ))}
              </div>
            </section>
            <section id="lot" className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <TableIcon className="w-3.5 h-3.5" /> List of Tables
              </h3>
              <div className="space-y-2 text-[10px]">
                {[
                  { n: '1', d: 'Research Paper Review' },
                  { n: '4.1', d: 'Timeline Phases' },
                  { n: '5.1', d: 'Database Design' },
                  { n: '6.1', d: 'Skill Assessment Scores' }
                ].map(t => (
                  <div key={t.n} className="flex justify-between border-b border-slate-50 pb-1">
                    <span className="text-slate-500 font-mono">Table {t.n}</span>
                    <span className="text-slate-900 font-medium">{t.d}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </Page>

      {/* Page 4: Abstract & Intro */}
      <Page pageNumber={4} totalPages={totalPages}>
        <div className="space-y-12">
          <section id="ch1" className="space-y-6">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white font-bold">01</div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Introduction</h2>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Chapter One</p>
              </div>
            </div>
            <div className="prose prose-slate prose-sm max-w-none text-justify leading-relaxed text-slate-600">
              <p>In recent years technology has advanced rapidly. This has changed both education and the software industry. As a result, there is a demand for graduates with strong practical development skills and theoretical knowledge. Traditional college courses often focus on classroom teaching and individual assignments. These courses do not give students experience with real-world code, teamwork and industry-standard tools.</p>
              <p>Many students struggle to move from college to software engineering jobs. They lack experience with version control, team collaboration and open development practices. Open-source software development can help bridge this gap. It allows students to work on projects used by actual users and communities.</p>
              <h4 className="text-slate-900 font-bold mt-6 mb-2">1.1 Background Information</h4>
              <p>Open-source software development is about being transparent working together as a community and sharing ownership of the code. This way people from backgrounds can work together to build and maintain software systems. When students join in on projects, they get to see real code repositories learn coding standards and understand how code reviews and issue tracking work.</p>
            </div>
          </section>
        </div>
      </Page>

      {/* Page 5: Theoretical Aspects */}
      <Page pageNumber={5} totalPages={totalPages}>
        <section id="ch3" className="space-y-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white font-bold">03</div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Theoretical Aspects</h2>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Chapter Three</p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent" /> 3.1 Open-Source Principles
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed text-justify">
                Open-source software development is based on openness and transparency. Licenses like MIT, Apache 2.0, and GPL enable collaboration. Poornima Nexus leverages these principles to provide a transparent learning environment where students can fork, modify, and contribute back to real-world repositories.
              </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-accent" /> 3.2 Collaborative Workflows
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed text-justify">
                Git and GitHub are central to modern software development. The contribution lifecycle—forking, branching, coding, testing, and pull requests—is a critical skill set. Poornima Nexus integrates these workflows into the student experience, reducing confusion and increasing the likelihood of successful contributions.
              </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                <Globe className="w-4 h-4 text-accent" /> 3.3 Community Dynamics
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed text-justify">
                Engagement theories suggest that visibility and recognition drive participation. By tracking contributions and providing shoutouts, Poornima Nexus fosters a sense of belonging and progress, encouraging students to stay active within the community.
              </p>
            </div>
          </div>
        </section>
      </Page>

      {/* Page 6: Methodology */}
      <Page pageNumber={6} totalPages={totalPages}>
        <section id="ch4" className="space-y-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white font-bold">04</div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Proposed Methodology</h2>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Chapter Four</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="p-8 bg-slate-900 rounded-3xl text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 blur-3xl rounded-full -mr-16 -mt-16" />
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Info className="w-5 h-5 text-accent" /> 4.1 Research Design
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-8">
                Poornima Nexus uses a mixed-methods approach, combining quantitative statistics (engagement metrics, skill scores) with qualitative feedback (interviews, focus groups) to evaluate platform effectiveness.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { l: 'Primary Data', d: 'Surveys, Interviews, Analytics' },
                  { l: 'Secondary Data', d: 'Literature Benchmarks' }
                ].map((item, i) => (
                  <div key={i} className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <p className="text-[10px] font-bold text-accent uppercase tracking-widest mb-1">{item.l}</p>
                    <p className="text-xs font-medium">{item.d}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">4.6 Implementation Timeline</h4>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { m: 'Month 1', t: 'Planning', c: 'Curation & Design' },
                  { m: 'Month 2', t: 'Launch', c: 'Vercel Deployment' },
                  { m: 'Month 3-4', t: 'Data', c: 'Surveys & Monitoring' },
                  { m: 'Month 5', t: 'Analysis', c: 'Processing Results' },
                  { m: 'Month 6', t: 'Reporting', c: 'Final Updates' }
                ].map((phase, i) => (
                  <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="text-[9px] font-bold text-accent uppercase">{phase.m}</p>
                    <p className="text-xs font-bold text-slate-900">{phase.t}</p>
                    <p className="text-[10px] text-slate-500">{phase.c}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Page>

      {/* Page 7: Design & Implementation */}
      <Page pageNumber={7} totalPages={totalPages}>
        <section id="ch5" className="space-y-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white font-bold">05</div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Design and Implementation</h2>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Chapter Five</p>
            </div>
          </div>
          <div className="space-y-8">
            <div className="p-6 border border-slate-100 rounded-2xl">
              <h3 className="text-sm font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Layout className="w-4 h-4 text-accent" /> 5.1 System Architecture
              </h3>
              <div className="flex flex-col gap-2 max-w-md mx-auto">
                <div className="p-4 bg-slate-900 text-white text-center rounded-xl font-bold text-xs">Presentation Layer (React)</div>
                <div className="flex justify-center"><div className="w-[1px] h-4 bg-slate-200" /></div>
                <div className="p-4 bg-slate-800 text-white text-center rounded-xl font-bold text-xs">Application Layer (Node/Express)</div>
                <div className="flex justify-center"><div className="w-[1px] h-4 bg-slate-200" /></div>
                <div className="p-4 bg-slate-700 text-white text-center rounded-xl font-bold text-xs">Data Layer (MongoDB)</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">5.2 Technology Stack</h4>
                <div className="grid grid-cols-2 gap-2">
                  {['React', 'Vite', 'Tailwind', 'Node.js', 'Express', 'MongoDB', 'Git/GitHub', 'Vercel'].map(tech => (
                    <div key={tech} className="px-3 py-2 bg-slate-50 rounded-lg border border-slate-100 text-[10px] font-bold text-slate-700">{tech}</div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">5.3 Database Design</h4>
                <div className="space-y-2">
                  {[
                    { c: 'Users', p: 'Profiles & Activity' },
                    { c: 'Projects', p: 'Curation & Details' },
                    { c: 'Contributions', p: 'Tracking & Badges' }
                  ].map(col => (
                    <div key={col.c} className="flex justify-between items-center p-2 bg-slate-50 rounded-lg border border-slate-100">
                      <span className="text-[10px] font-bold text-slate-900">{col.c}</span>
                      <span className="text-[9px] text-slate-500 italic">{col.p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Page>

      {/* Page 8: Results & Analysis */}
      <Page pageNumber={8} totalPages={totalPages}>
        <section id="ch6" className="space-y-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white font-bold">06</div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Experimental Results</h2>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Chapter Six</p>
            </div>
          </div>
          <div className="space-y-12">
            <div className="grid grid-cols-3 gap-6">
              {[
                { l: 'Engagement', v: '75%', d: 'Monthly Active' },
                { l: 'Skill Gain', v: '30%', d: 'Coding Proficiency' },
                { l: 'Satisfaction', v: '8.5/10', d: 'Average Rating' }
              ].map((stat, i) => (
                <div key={i} className="p-6 bg-accent/5 border border-accent/10 rounded-2xl text-center">
                  <p className="text-3xl font-black text-accent mb-1">{stat.v}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.l}</p>
                  <p className="text-[10px] text-slate-500">{stat.d}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest">6.2 Skill Development Assessment</h4>
              <div className="overflow-hidden rounded-xl border border-slate-100">
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-slate-50 text-slate-900 font-bold">
                    <tr>
                      <th className="p-3">Skill Area</th>
                      <th className="p-3">Pre-Score</th>
                      <th className="p-3">Post-Score</th>
                      <th className="p-3 text-accent">Improvement</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-600">
                    {[
                      { s: 'Coding Proficiency', pre: 65, post: 85, imp: '30%' },
                      { s: 'Teamwork Skills', pre: 70, post: 85, imp: '21.4%' },
                      { s: 'Problem-Solving', pre: 60, post: 78, imp: '30%' },
                      { s: 'Communication', pre: 75, post: 90, imp: '20%' }
                    ].map((row, i) => (
                      <tr key={i} className="border-t border-slate-50 hover:bg-slate-50/50 transition-colors">
                        <td className="p-3 font-bold text-slate-900">{row.s}</td>
                        <td className="p-3">{row.pre}</td>
                        <td className="p-3">{row.post}</td>
                        <td className="p-3 font-bold text-accent">{row.imp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </Page>

      {/* Page 9: Conclusion & Future Scope */}
      <Page pageNumber={9} totalPages={totalPages}>
        <section id="ch7" className="space-y-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white font-bold">07</div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Conclusion & Future Scope</h2>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Chapter Seven</p>
            </div>
          </div>
          <div className="space-y-8">
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 mb-4">Achievements</h3>
              <ul className="space-y-3 text-xs text-slate-600">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <p>Successfully deployed 20+ projects across 15+ technologies.</p>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <p>Exceeded skill improvement targets (30% actual vs 25% goal).</p>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <p>Built a thriving community with 75% monthly engagement.</p>
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">7.3 Future Scope</h4>
                <ul className="space-y-2 text-[11px] text-slate-600">
                  <li>• Expand to 50+ projects (AI/ML, Mobile)</li>
                  <li>• Gamification (badges, leaderboards)</li>
                  <li>• Industry partnerships for internships</li>
                  <li>• Open-source the platform itself</li>
                </ul>
              </div>
              <div className="flex flex-col justify-center p-6 bg-accent text-white rounded-2xl">
                <p className="text-sm font-bold italic leading-relaxed">
                  "Poornima Nexus provides a scalable model for engineering colleges to bridge the academia-industry gap."
                </p>
              </div>
            </div>
          </div>
        </section>
      </Page>

      {/* Page 10: References */}
      <Page pageNumber={10} totalPages={totalPages}>
        <section id="ref" className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-xl font-bold text-slate-900 uppercase tracking-[0.2em]">References</h2>
            <div className="w-12 h-1 bg-accent mx-auto rounded-full" />
          </div>
          <div className="space-y-6 text-[11px] text-slate-600">
            {[
              { a: 'Smith et al.', t: 'Improving Student Coding Skills through OSS', j: 'IEEE Trans. Education', y: '2025' },
              { a: 'Johnson & Lee', t: 'Impact of OSS on Student Motivation', j: 'Springer Journal', y: '2024' },
              { a: 'Brown et al.', t: 'Barriers to Entry in OSS Communities', j: 'Elsevier', y: '2023' },
              { a: 'Thompson', t: 'Community Engagement Strategies', j: 'ACM Communications', y: '2022' },
              { a: 'Patel et al.', t: 'Hands-on Workshops for Skill Development', j: 'Ed Tech Society', y: '2021' },
              { a: 'Davis & Wilson', t: 'Long-Term Career Impact', j: 'J. Computing', y: '2020' },
              { a: 'Rodriguez et al.', t: 'Diversity and Inclusion in OSS', j: 'SSRN', y: '2020' },
              { a: 'Lee & Chen', t: 'Sustainability of OSS Projects', j: 'Software Engineering Journal', y: '2020' }
            ].map((ref, i) => (
              <div key={i} className="flex gap-4 border-b border-slate-50 pb-4">
                <span className="font-bold text-slate-300">{i + 1}</span>
                <p>
                  <strong>{ref.a}</strong>, "{ref.t}," <em>{ref.j}</em>, {ref.y}.
                </p>
              </div>
            ))}
          </div>
        </section>
      </Page>
    </DocumentViewer>
  );
}
