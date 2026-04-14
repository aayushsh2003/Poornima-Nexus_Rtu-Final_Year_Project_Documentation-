import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Minimize2, 
  Play, 
  Pause,
  Layout,
  LineChart,
  Github,
  Database,
  Cpu,
  Globe,
  CheckCircle2,
  Users,
  Presentation as PresentationIcon,
  Home
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECT_DETAILS, TEAM_MEMBERS } from '../constants/content';

const SLIDES = [
  {
    id: 1,
    type: 'title',
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center p-12">
        <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center mb-12 border border-white/20">
          <PresentationIcon className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-sm font-bold text-rose-400 uppercase tracking-[0.4em] mb-4">A Project Presentation on</h2>
        <h1 className="text-6xl font-black text-white mb-8 tracking-tight leading-tight">
          {PROJECT_DETAILS.title.toUpperCase()} :<br/>
          <span className="text-rose-400">{PROJECT_DETAILS.subtitle}</span>
        </h1>
        <div className="grid grid-cols-2 gap-20 mt-12 text-left">
          <div>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-4">Presented By</p>
            <div className="space-y-2">
              {TEAM_MEMBERS.map(m => (
                <p key={m.id} className="text-sm font-bold text-white/80">{m.name} ({m.id})</p>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-4">Guide Name & Designation</p>
            <p className="text-sm font-bold text-white/80">Dr. Keshav Dev Gupta</p>
            <p className="text-xs text-white/50">Associate Professor</p>
          </div>
        </div>
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center">
          <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em]">{PROJECT_DETAILS.department}</p>
          <p className="text-[9px] text-white/20 mt-1">FEBRUARY 2026</p>
        </div>
      </div>
    )
  },
  {
    id: 2,
    type: 'content',
    title: 'CONTENTS',
    content: (
      <div className="grid grid-cols-2 gap-12 h-full items-center">
        <div className="space-y-3">
          {[
            'Abstract', 'Literature Review', 'Literature Review Summary', 
            'Problem Statement & Objectives', 'Proposed Methodology', 
            'Design & Implementation', 'Project Snapshots', 'Testing', 
            'Results & Analysis', 'Conclusion', 'Future Scope', 
            'GitHub Deployment', 'References'
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 group cursor-pointer">
              <span className="text-xs font-bold text-rose-500/50 group-hover:text-rose-400 transition-colors">{(i + 1).toString().padStart(2, '0')}</span>
              <p className="text-lg font-bold text-white/70 group-hover:text-white transition-colors">{item}</p>
            </div>
          ))}
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-rose-500/20 blur-[100px] rounded-full" />
          <div className="relative p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-xl">
            <img 
              src="https://picsum.photos/seed/presentation/800/600" 
              alt="Presentation Illustration" 
              className="rounded-xl opacity-80 mix-blend-overlay"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    )
  },
  {
    id: 3,
    type: 'content',
    title: 'ABSTRACT',
    content: (
      <div className="space-y-12">
        <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
          <h3 className="text-rose-400 font-bold mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" /> Goal
          </h3>
          <p className="text-2xl text-white/90 leading-relaxed">
            Empower Poornima College students through structured open-source engagement.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-rose-400 font-bold flex items-center gap-2">
              <Layout className="w-5 h-5" /> Platform Features
            </h3>
            <ul className="space-y-4 text-white/70">
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2" />
                <p>20+ active projects across 15+ technologies</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2" />
                <p>React, TypeScript, Tailwind CSS, Node.js ecosystem</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2" />
                <p>Integrated mentorship and community support</p>
              </li>
            </ul>
          </div>
          <div className="space-y-6">
            <h3 className="text-rose-400 font-bold flex items-center gap-2">
              <LineChart className="w-5 h-5" /> Key Results
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <p className="text-3xl font-black text-white">75%</p>
                <p className="text-[10px] text-white/40 uppercase tracking-widest">Monthly Active</p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <p className="text-3xl font-black text-white">30%</p>
                <p className="text-[10px] text-white/40 uppercase tracking-widest">Skill Gain</p>
              </div>
            </div>
            <p className="text-sm text-white/60 italic">"Bridges academia-industry gap through real-world project contributions"</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 4,
    type: 'content',
    title: 'LITERATURE REVIEW PAPER 01',
    content: (
      <div className="space-y-8">
        <div className="p-6 bg-rose-500/10 border border-rose-500/20 rounded-xl">
          <h3 className="text-xl font-bold text-white mb-2">Smith et al. (2022) - IEEE Transactions on Education</h3>
          <p className="text-rose-400 font-medium">Topic: Improving Student Coding Skills through OSS Contributions</p>
        </div>
        <div className="grid grid-cols-2 gap-12">
          <div className="space-y-6">
            <section>
              <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3">Approach</h4>
              <p className="text-white/80">Structured semester program with mentorship and code reviews.</p>
            </section>
            <section>
              <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3">Key Findings</h4>
              <ul className="space-y-2 text-white/70 text-sm">
                <li>• 30%+ coding proficiency improvement</li>
                <li>• Enhanced teamwork and collaboration skills</li>
                <li>• Significant statistical validation (p &lt; 0.05)</li>
              </ul>
            </section>
          </div>
          <div className="space-y-6">
            <section>
              <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3">Limitations</h4>
              <ul className="space-y-2 text-white/70 text-sm">
                <li>• Requires dedicated mentors</li>
                <li>• Project selection complexity</li>
              </ul>
            </section>
            <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
              <p className="text-xs font-bold text-rose-400 uppercase tracking-widest mb-2">Relevance</p>
              <p className="text-sm text-white/60 italic">Validates mentorship-based approach for Poornima Nexus</p>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 5,
    type: 'content',
    title: 'PROBLEM STATEMENT & OBJECTIVES',
    content: (
      <div className="grid grid-cols-2 gap-12">
        <div className="space-y-8">
          <h3 className="text-xl font-bold text-rose-400">Problem Statement</h3>
          <div className="space-y-4">
            {[
              'Difficulty finding beginner-friendly projects',
              'Lack of mentorship and structured guidance',
              'No integration with institutional learning goals',
              'Limited visibility of contribution impact'
            ].map((text, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="w-2 h-2 rounded-full bg-rose-500 mt-1.5" />
                <p className="text-sm text-white/80">{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-8">
          <h3 className="text-xl font-bold text-rose-400">Objectives</h3>
          <div className="space-y-4">
            {[
              'Create curated repository of 20+ projects',
              'Improve coding proficiency by 25–30%',
              'Provide structured mentorship & docs',
              'Build active community (75%+ engagement)',
              'Enhance career readiness via portfolio'
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4">
                <span className="text-xs font-bold text-rose-500/50">0{i+1}</span>
                <p className="text-sm text-white/80">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  },
  {
    id: 6,
    type: 'content',
    title: 'PROPOSED METHODOLOGY',
    content: (
      <div className="space-y-12">
        <div className="grid grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Planning', desc: 'Project curation, tech stack selection' },
            { step: '02', title: 'Implementation', desc: 'React/Vite frontend, MongoDB backend' },
            { step: '03', title: 'Deployment', desc: 'Vercel with GitHub integration' },
            { step: '04', title: 'Evaluation', desc: 'Pre/post skill assessments, surveys' }
          ].map((item, i) => (
            <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-2xl relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 text-6xl font-black text-white/5 group-hover:text-rose-500/10 transition-colors">{item.step}</div>
              <h4 className="text-rose-400 font-bold mb-2">{item.title}</h4>
              <p className="text-xs text-white/60 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-12">
          <div className="p-8 bg-rose-500/5 border border-rose-500/10 rounded-3xl">
            <h3 className="text-lg font-bold text-white mb-6">Data Collection</h3>
            <ul className="grid grid-cols-2 gap-4">
              {['Surveys (100 students)', 'Interviews (10–15)', 'GitHub Analytics', 'Platform Usage'].map(t => (
                <li key={t} className="flex items-center gap-2 text-sm text-white/70">
                  <CheckCircle2 className="w-4 h-4 text-rose-500" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="text-lg font-bold text-white mb-4">Research Design</h3>
            <p className="text-2xl font-bold text-rose-400 mb-4">Mixed-methods Approach</p>
            <p className="text-sm text-white/50 leading-relaxed">Combining quantitative statistics with qualitative thematic coding for comprehensive analysis.</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 7,
    type: 'content',
    title: 'DESIGN AND IMPLEMENTATION',
    content: (
      <div className="space-y-12">
        <div className="flex flex-col items-center gap-8">
          <div className="w-full max-w-2xl space-y-2">
            <div className="p-4 bg-rose-500 text-white font-bold text-center rounded-t-xl">Presentation Layer (React)</div>
            <div className="p-4 bg-rose-600 text-white font-bold text-center">Application Layer (Node/Express)</div>
            <div className="p-4 bg-rose-700 text-white font-bold text-center rounded-b-xl">Data Layer (MongoDB)</div>
          </div>
          <div className="flex gap-20 text-center">
            <div>
              <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Frontend</p>
              <p className="text-sm text-white/80">React, Vite, Tailwind</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Backend</p>
              <p className="text-sm text-white/80">Node.js, Express.js</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Database</p>
              <p className="text-sm text-white/80">MongoDB Atlas</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {['/projects', '/docs', '/community', '/about'].map(page => (
            <div key={page} className="p-3 bg-white/5 border border-white/10 rounded-lg text-center text-xs font-mono text-rose-400">
              {page}
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 8,
    type: 'content',
    title: 'PROJECT SNAPSHOTS',
    content: (
      <div className="grid grid-cols-2 gap-8 h-full items-center">
        <div className="space-y-6">
          <h3 className="text-3xl font-black text-white leading-tight">
            Innovate Together at <span className="text-rose-400">Poornima Nexus</span>
          </h3>
          <p className="text-white/60 leading-relaxed">
            Discover, contribute, and collaborate on open-source projects from Poornima College's talented developers.
          </p>
          <div className="flex gap-4">
            <div className="px-6 py-3 bg-rose-500 text-white font-bold rounded-lg text-sm">Explore Projects</div>
            <div className="px-6 py-3 bg-white/10 text-white font-bold rounded-lg text-sm border border-white/10">Documentation</div>
          </div>
        </div>
        <div className="relative group">
          <div className="absolute inset-0 bg-rose-500/20 blur-3xl rounded-full group-hover:bg-rose-500/30 transition-all" />
          <img 
            src="https://picsum.photos/seed/snapshot/800/600" 
            alt="Project Snapshot" 
            className="relative rounded-2xl border border-white/10 shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    )
  },
  {
    id: 9,
    type: 'content',
    title: 'TESTING',
    content: (
      <div className="grid grid-cols-3 gap-8">
        <div className="space-y-6">
          <h4 className="text-rose-400 font-bold flex items-center gap-2"><Cpu className="w-4 h-4" /> Unit Testing</h4>
          <ul className="text-sm text-white/70 space-y-2">
            <li>• Component-level React tests (Jest)</li>
            <li>• API endpoint validation (Mocha)</li>
          </ul>
          <h4 className="text-rose-400 font-bold flex items-center gap-2"><Users className="w-4 h-4" /> Integration</h4>
          <ul className="text-sm text-white/70 space-y-2">
            <li>• GitHub API integration</li>
            <li>• MongoDB CRUD operations</li>
            <li>• Authentication flows</li>
          </ul>
        </div>
        <div className="space-y-6">
          <h4 className="text-rose-400 font-bold flex items-center gap-2"><Globe className="w-4 h-4" /> System Testing</h4>
          <ul className="text-sm text-white/70 space-y-2">
            <li>• End-to-end user workflows</li>
            <li>• Cross-browser compatibility</li>
            <li>• Responsive design validation</li>
          </ul>
          <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
            <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-2">Performance</p>
            <p className="text-xl font-bold text-white">&lt; 2s load time</p>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center text-center p-8 bg-rose-500/10 rounded-3xl border border-rose-500/20">
          <div className="text-5xl font-black text-white mb-2">95%+</div>
          <p className="text-xs font-bold text-rose-400 uppercase tracking-widest">Test Coverage</p>
          <div className="mt-8 space-y-1">
            <p className="text-sm font-bold text-white">Zero Critical Bugs</p>
            <p className="text-[10px] text-white/40">at launch</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 10,
    type: 'content',
    title: 'RESULTS & ANALYSIS',
    content: (
      <div className="space-y-12">
        <div className="grid grid-cols-3 gap-8">
          {[
            { label: 'Participation', value: '75%', desc: 'Monthly Active' },
            { label: 'Skill Gain', value: '+30%', desc: 'Coding Proficiency' },
            { label: 'Satisfaction', value: '8.5/10', desc: 'Average Rating' }
          ].map((stat, i) => (
            <div key={i} className="p-8 bg-white/5 border border-white/10 rounded-3xl text-center">
              <p className="text-4xl font-black text-white mb-2">{stat.value}</p>
              <p className="text-[10px] font-bold text-rose-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-[10px] text-white/40">{stat.desc}</p>
            </div>
          ))}
        </div>
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/10 text-white font-bold">
              <tr>
                <th className="p-4">Skill</th>
                <th className="p-4">Pre-Score</th>
                <th className="p-4">Post-Score</th>
                <th className="p-4 text-rose-400">Improvement</th>
              </tr>
            </thead>
            <tbody className="text-white/70">
              {[
                { s: 'Coding', pre: 65, post: 85, imp: '30%' },
                { s: 'Teamwork', pre: 70, post: 85, imp: '21.4%' },
                { s: 'Problem-Solving', pre: 60, post: 78, imp: '30%' },
                { s: 'Communication', pre: 75, post: 90, imp: '20%' }
              ].map((row, i) => (
                <tr key={i} className="border-t border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-4 font-bold">{row.s}</td>
                  <td className="p-4">{row.pre}</td>
                  <td className="p-4">{row.post}</td>
                  <td className="p-4 font-bold text-rose-400">{row.imp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  },
  {
    id: 11,
    type: 'content',
    title: 'CONCLUSION',
    content: (
      <div className="space-y-12">
        <div className="grid grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="text-xl font-bold text-rose-400">Achievements</h3>
            <ul className="space-y-4">
              {[
                'Successfully deployed 20+ projects',
                'Exceeded skill improvement targets',
                'Built active community with 75% engagement',
                'High satisfaction (8.5/10) validates approach'
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3 text-white/80">
                  <CheckCircle2 className="w-5 h-5 text-rose-500 shrink-0" /> {text}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-8">
            <h3 className="text-xl font-bold text-rose-400">Key Success Factors</h3>
            <div className="grid grid-cols-1 gap-4">
              {[
                'Structured mentorship with defined roles',
                'College-relevant projects (practical value)',
                'Comprehensive documentation',
                'Modern tech stack (React, Tailwind)'
              ].map((text, i) => (
                <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-xl text-sm text-white/70">
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="p-8 bg-rose-500 text-white rounded-3xl text-center">
          <p className="text-xl font-bold italic leading-relaxed">
            "Poornima Nexus provides a scalable model for engineering colleges to bridge the academia-industry gap through open-source."
          </p>
        </div>
      </div>
    )
  },
  {
    id: 12,
    type: 'content',
    title: 'FUTURE SCOPE',
    content: (
      <div className="grid grid-cols-3 gap-8">
        <div className="p-8 bg-white/5 border border-white/10 rounded-3xl space-y-6">
          <h4 className="text-rose-400 font-bold uppercase tracking-widest text-xs">Platform Expansion</h4>
          <ul className="text-sm text-white/70 space-y-3">
            <li>• Grow to 50+ projects</li>
            <li>• Advanced analytics dashboard</li>
            <li>• Gamification system</li>
          </ul>
        </div>
        <div className="p-8 bg-white/5 border border-white/10 rounded-3xl space-y-6">
          <h4 className="text-rose-400 font-bold uppercase tracking-widest text-xs">Community Scaling</h4>
          <ul className="text-sm text-white/70 space-y-3">
            <li>• Regular hackathons</li>
            <li>• Industry partnerships</li>
            <li>• Alumni mentorship</li>
          </ul>
        </div>
        <div className="p-8 bg-white/5 border border-white/10 rounded-3xl space-y-6">
          <h4 className="text-rose-400 font-bold uppercase tracking-widest text-xs">Technical Enhancements</h4>
          <ul className="text-sm text-white/70 space-y-3">
            <li>• AI project recommendations</li>
            <li>• Real-time notifications</li>
            <li>• Automated labeling</li>
          </ul>
        </div>
      </div>
    )
  },
  {
    id: 13,
    type: 'closing',
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center p-12">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="w-32 h-32 bg-rose-500 rounded-full flex items-center justify-center mb-12 shadow-[0_0_50px_rgba(244,63,94,0.3)]"
        >
          <CheckCircle2 className="w-16 h-16 text-white" />
        </motion.div>
        <h1 className="text-7xl font-black text-white mb-6 tracking-tighter">THANK YOU</h1>
        <p className="text-xl text-rose-400 font-bold mb-12 uppercase tracking-[0.4em]">Innovate Together at Poornima Nexus</p>
        <div className="flex gap-4">
          <Link to="/" className="flex items-center gap-2 px-8 py-4 bg-white text-slate-900 font-bold rounded-xl hover:bg-rose-50 transition-colors">
            <Home className="w-5 h-5" /> Back to Home
          </Link>
          <a href="https://github.com/aayushsh2003/Poornima-Nexus-Poornima-College-Of-Engineering" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-bold rounded-xl border border-white/10 hover:bg-white/20 transition-colors">
            <Github className="w-5 h-5" /> View Repository
          </a>
        </div>
      </div>
    )
  }
];

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % SLIDES.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const nextSlide = () => setCurrentSlide(prev => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrentSlide(prev => (prev - 1 + SLIDES.length) % SLIDES.length);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  const slide = SLIDES[currentSlide];

  return (
    <div className={`min-h-screen bg-slate-950 flex flex-col transition-all duration-500 ${isFullscreen ? 'p-0' : 'p-4 md:p-8'}`}>
      {/* Top Bar */}
      {!isFullscreen && (
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/" className="p-2 bg-white/5 border border-white/10 rounded-lg text-white/50 hover:text-white transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-lg font-bold text-white">Project Presentation</h1>
              <p className="text-xs text-white/40 uppercase tracking-widest">{PROJECT_DETAILS.title}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-xs transition-all ${isPlaying ? 'bg-rose-500 text-white' : 'bg-white/5 text-white/50 hover:text-white'}`}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isPlaying ? 'PAUSE' : 'AUTOPLAY'}
            </button>
            <button 
              onClick={toggleFullscreen}
              className="p-2 bg-white/5 border border-white/10 rounded-lg text-white/50 hover:text-white transition-colors"
            >
              {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </button>
          </div>
        </div>
      )}

      {/* Main Slide Stage */}
      <div className="flex-1 relative flex items-center justify-center">
        <div className={`w-full max-w-6xl aspect-video bg-slate-900 rounded-[2rem] border border-white/10 shadow-2xl relative overflow-hidden ${isFullscreen ? 'rounded-none border-none max-w-none h-screen' : ''}`}>
          {/* Slide Background Elements */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(244,63,94,0.15),transparent)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_100%,rgba(37,99,235,0.05),transparent)] pointer-events-none" />
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 20, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="h-full w-full p-16 relative z-10"
            >
              {slide.type === 'content' && (
                <div className="h-full flex flex-col">
                  <div className="flex items-center justify-between mb-12">
                    <h2 className="text-4xl font-black text-white tracking-tight">{slide.title}</h2>
                    <div className="w-12 h-1 bg-rose-500 rounded-full" />
                  </div>
                  <div className="flex-1">
                    {slide.content}
                  </div>
                </div>
              )}
              {(slide.type === 'title' || slide.type === 'closing') && slide.content}
            </motion.div>
          </AnimatePresence>

          {/* Slide Progress */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
            <motion.div 
              className="h-full bg-rose-500"
              initial={{ width: 0 }}
              animate={{ width: `${((currentSlide + 1) / SLIDES.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          
          {/* Slide Number */}
          <div className="absolute bottom-6 right-8 text-[10px] font-bold text-white/20 uppercase tracking-[0.3em]">
            Slide {currentSlide + 1} / {SLIDES.length}
          </div>
        </div>

        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white/50 hover:text-white transition-all backdrop-blur-md z-20"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white/50 hover:text-white transition-all backdrop-blur-md z-20"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Thumbnails / Slide List */}
      {!isFullscreen && (
        <div className="mt-12 flex justify-center gap-2 overflow-x-auto pb-4 px-4">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-3 h-3 rounded-full transition-all ${currentSlide === i ? 'bg-rose-500 w-8' : 'bg-white/10 hover:bg-white/20'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
