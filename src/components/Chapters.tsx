import React from 'react';
import { TEAM_MEMBERS, PROJECT_DETAILS, LITERATURE_PAPERS, RESULTS_DATA } from '../constants/content';
import { Info, Mail, Phone, CheckCircle2 } from 'lucide-react';

export const Abstract = () => (
  <div className="prose">
    <div className="chapter-tag">Chapter 01</div>
    <h1>Abstract</h1>
    <p className="lead">
      Bridging the gap between theoretical knowledge and practical industry skills through structured open-source engagement.
    </p>
    <p>
      Open-source software (OSS) development has emerged as a critical pathway for engineering students. However, students often face significant barriers when attempting to contribute to OSS projects, including difficulty finding suitable projects, lack of mentorship, and insufficient institutional support.
    </p>
    <p>
      This paper presents <strong>Poornima Nexus</strong>, an innovative platform designed specifically for Poornima College of Engineering that addresses these challenges through a curated repository of college-relevant projects, structured mentorship, and integrated community support.
    </p>
    
    <div className="card-grid grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
      <div className="info-card">
        <h3>Engagement</h3>
        <p>75% monthly active participation achieved over a six-month period.</p>
      </div>
      <div className="info-card">
        <h3>Proficiency</h3>
        <p>30% average improvement in coding proficiency among active contributors.</p>
      </div>
    </div>
  </div>
);

export const Chapter1 = () => (
  <div className="prose">
    <div className="chapter-tag">Chapter 01</div>
    <h1>Introduction</h1>
    <p className="lead">
      The landscape of software engineering education has undergone dramatic transformation in recent years.
    </p>
    <h2>1.1 Background and Motivation</h2>
    <p>
      While traditional classroom instruction effectively delivers theoretical foundations, students increasingly require hands-on experience with real-world development practices to succeed in today's technology-driven job market.
    </p>
    <p>
      Despite these recognized benefits, our preliminary observations at Poornima College of Engineering revealed a troubling disconnect. Students expressed strong interest in contributing to open-source projects, yet few successfully transitioned from intention to sustained participation.
    </p>
    <h2>1.2 Problem Statement</h2>
    <p>
      Engineering students face fragmented open-source experiences with:
    </p>
    <ul>
      <li>Difficulty finding beginner-friendly projects</li>
      <li>Lack of mentorship and structured guidance</li>
      <li>No integration with institutional learning goals</li>
      <li>Limited visibility of contribution impact</li>
    </ul>
  </div>
);

export const Chapter2 = () => (
  <div className="prose">
    <div className="chapter-tag">Chapter 02</div>
    <h1>Literature Survey</h1>
    <p className="lead">
      Reviewing ten research papers from known publishers including IEEE, Springer, Elsevier, and ACM.
    </p>
    <div className="overflow-x-auto mt-8">
      <table>
        <thead>
          <tr>
            <th>Paper Title</th>
            <th>Author</th>
            <th>Results</th>
          </tr>
        </thead>
        <tbody>
          {LITERATURE_PAPERS.map((paper) => (
            <tr key={paper.id}>
              <td className="font-medium text-text-main">{paper.title}</td>
              <td>{paper.author}</td>
              <td>{paper.results}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export const Chapter3 = () => (
  <div className="prose">
    <div className="chapter-tag">Chapter 03</div>
    <h1>Theoretical Aspects</h1>
    <p className="lead">
      Foundational principles of open-source licensing, collaboration, and continuous integration.
    </p>
    <div className="card-grid grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
      <div className="info-card">
        <h3>OSS Principles</h3>
        <p>Based on openness and transparency using licenses like MIT, Apache 2.0, and GPL.</p>
      </div>
      <div className="info-card">
        <h3>Version Control</h3>
        <p>Utilizing Git and GitHub for industry-standard collaborative workflows.</p>
      </div>
    </div>
  </div>
);

export const Chapter4 = () => (
  <div className="prose">
    <div className="chapter-tag">Chapter 04</div>
    <h1>Proposed Methodology</h1>
    <p className="lead">
      A pragmatic, mixed-methods research design combining quantitative metrics with qualitative insights.
    </p>
    <div className="info-card mt-8">
      <h3>Data Collection Strategy</h3>
      <div className="flex flex-wrap gap-2 mt-4">
        <div className="tech-pill">Surveys</div>
        <div className="tech-pill">Interviews</div>
        <div className="tech-pill">GitHub API</div>
        <div className="tech-pill">Analytics</div>
      </div>
    </div>
  </div>
);

export const Chapter5 = () => (
  <div className="prose">
    <div className="chapter-tag">Chapter 05</div>
    <h1>Design and Implementation</h1>
    <p className="lead">
      A modern three-tier web architecture designed for scalability and maintainability.
    </p>
    
    <div className="card-grid grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
      <div className="info-card">
        <h3>Frontend Stack</h3>
        <div className="tech-pill">React 19</div>
        <div className="tech-pill">Vite</div>
        <div className="tech-pill">Tailwind CSS</div>
        <div className="tech-pill">TypeScript</div>
      </div>
      <div className="info-card">
        <h3>Backend & Data</h3>
        <div className="tech-pill">Node.js</div>
        <div className="tech-pill">Express.js</div>
        <div className="tech-pill">MongoDB</div>
      </div>
    </div>

    <h2 className="mt-12">5.2 Database Design</h2>
    <div className="overflow-x-auto">
      <table>
        <thead>
          <tr>
            <th>Collection</th>
            <th>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-mono text-xs text-accent">Users</td>
            <td>Profiles, activity tracking, and skill assessments.</td>
          </tr>
          <tr>
            <td className="font-mono text-xs text-accent">Projects</td>
            <td>Curated catalog for student engagement.</td>
          </tr>
          <tr>
            <td className="font-mono text-xs text-accent">Contributions</td>
            <td>Real-time tracking of commits and PRs.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

export const Chapter6 = () => (
  <div className="prose">
    <div className="chapter-tag">Chapter 06</div>
    <h1>Results and Analysis</h1>
    <p className="lead">
      Evaluating the impact of Poornima Nexus on student engagement and skill development.
    </p>
    <div className="overflow-x-auto mt-8">
      <table>
        <thead>
          <tr>
            <th>Skill Area</th>
            <th>Improvement</th>
          </tr>
        </thead>
        <tbody>
          {RESULTS_DATA.map((row, i) => (
            <tr key={i}>
              <td className="font-medium text-text-main">{row.skill}</td>
              <td className="text-accent font-bold">+{row.improvement}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="info-card mt-8 bg-bg-secondary border-none">
      <h3 className="text-text-muted">Overall Satisfaction</h3>
      <div className="flex items-baseline gap-2">
        <span className="text-4xl font-extrabold text-text-main tracking-tighter">8.5</span>
        <span className="text-text-muted font-medium">/ 10.0</span>
      </div>
    </div>
  </div>
);

export const Chapter7 = () => (
  <div className="prose">
    <div className="chapter-tag">Chapter 07</div>
    <h1>Conclusion</h1>
    <p className="lead">
      Poornima Nexus provides a scalable model for engineering colleges to bridge the academia-industry gap.
    </p>
    <div className="info-card border-l-4 border-l-accent">
      <h3>Future Scope</h3>
      <p>Expanding to 50+ projects, implementing advanced analytics dashboards, and introducing gamification elements like badges and leaderboards.</p>
    </div>
  </div>
);

export const Team = () => (
  <div className="prose max-w-none">
    <div className="chapter-tag">Contributors</div>
    <h1>Meet the Team</h1>
    <p className="lead">
      A dedicated team of professionals working together to create innovative solutions for Poornima College of Engineering.
    </p>
    
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12 not-prose">
      {TEAM_MEMBERS.map((member) => (
        <div key={member.id} className="bg-white border border-border rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300">
          <div className="aspect-square overflow-hidden">
            <img 
              src={member.image} 
              alt={member.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="p-6 space-y-6">
            <div>
              <h3 className="text-xl font-bold text-text-main mb-1">{member.name}</h3>
              <p className="text-accent font-bold text-[10px] uppercase tracking-widest">{member.role}</p>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Responsibilities</p>
              <ul className="space-y-2">
                {member.responsibilities?.map((resp, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-text-muted">
                    <CheckCircle2 className="w-3 h-3 text-accent mt-0.5 shrink-0" />
                    {resp}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-border flex gap-4">
              <a href={`mailto:${member.email}`} className="text-text-muted hover:text-accent transition-colors">
                <Mail className="w-4 h-4" />
              </a>
              <a href={`tel:${member.contact}`} className="text-text-muted hover:text-accent transition-colors">
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const Contributing = () => (
  <div className="prose">
    <div className="chapter-tag">Community</div>
    <h1>Contribution Guidelines</h1>
    <p className="lead">
      We're excited that you're interested in contributing to Poornima Nexus! Follow these guidelines to ensure a smooth contribution process.
    </p>

    <div className="card-grid grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 not-prose">
      <div className="info-card bg-brand-50 border-brand-100">
        <h3 className="text-accent">Getting Started</h3>
        <p className="text-sm text-text-muted">Before you begin, ensure you have a GitHub account and Git installed on your local machine.</p>
      </div>
      <div className="info-card bg-emerald-50 border-emerald-100">
        <h3 className="text-emerald-700">Code of Conduct</h3>
        <p className="text-sm text-text-muted">Be respectful, inclusive, and collaborative. We follow standard open-source community norms.</p>
      </div>
    </div>

    <h2 className="mt-12">1. Fork the Repository</h2>
    <p>
      The first step is to create your own copy of the project. Navigate to the <a href="https://github.com/aayushsharma4437/Poornima-Nexus" target="_blank" rel="noopener noreferrer" className="text-accent font-bold">Poornima Nexus GitHub repository</a> and click the <strong>"Fork"</strong> button in the top-right corner.
    </p>

    <h2>2. Clone and Setup</h2>
    <p>Clone your fork to your local machine and install dependencies:</p>
    <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl text-xs overflow-x-auto">
      <code>{`git clone https://github.com/YOUR_USERNAME/Poornima-Nexus.git
cd Poornima-Nexus
npm install`}</code>
    </pre>

    <h2>3. Create a Branch</h2>
    <p>Always create a new branch for your changes. This keeps your work organized and separate from the main codebase.</p>
    <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl text-xs overflow-x-auto">
      <code>{`git checkout -b feature/your-feature-name`}</code>
    </pre>

    <h2>4. Make Your Changes</h2>
    <p>
      Implement your feature or fix. Ensure your code follows the project's style and is well-documented. You can run the development server to test your changes:
    </p>
    <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl text-xs overflow-x-auto">
      <code>{`npm run dev`}</code>
    </pre>

    <h2>5. Commit and Push</h2>
    <p>Commit your changes with a descriptive message and push them to your fork:</p>
    <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl text-xs overflow-x-auto">
      <code>{`git add .
git commit -m "feat: add detailed contribution guidelines"
git push origin feature/your-feature-name`}</code>
    </pre>

    <h2>6. Submit a Pull Request (PR)</h2>
    <p>
      Go to the original Poornima Nexus repository on GitHub. You should see a prompt to <strong>"Compare & pull request"</strong>. Fill out the PR template with:
    </p>
    <ul>
      <li>A clear title and description of your changes.</li>
      <li>Any related issue numbers (e.g., "Closes #42").</li>
      <li>Screenshots if you've made UI changes.</li>
    </ul>

    <div className="info-card mt-12 bg-bg-secondary border-none">
      <h3 className="text-text-main">What happens next?</h3>
      <p className="text-sm text-text-muted">
        Our maintainers will review your PR. They might suggest changes or ask for clarifications. Once approved, your contribution will be merged into the main project!
      </p>
    </div>
  </div>
);
