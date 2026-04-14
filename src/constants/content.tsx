import React from 'react';
import { 
  BookOpen, 
  Code2, 
  Database, 
  FileText, 
  Home, 
  Layers, 
  LineChart, 
  Users, 
  Zap,
  CheckCircle2,
  ExternalLink,
  Info,
  GitPullRequest
} from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home, path: '/' },
  { id: 'about', label: 'About Us', icon: Info, path: '/about' },
  { id: 'contributing', label: 'Contributing', icon: GitPullRequest, path: '/contributing' },
  { id: 'abstract', label: 'Abstract', icon: FileText, path: '/abstract' },
  { id: 'chapter1', label: '1. Introduction', icon: Zap, path: '/chapter1' },
  { id: 'chapter2', label: '2. Literature Survey', icon: BookOpen, path: '/chapter2' },
  { id: 'chapter3', label: '3. Theoretical Aspects', icon: Layers, path: '/chapter3' },
  { id: 'chapter4', label: '4. Methodology', icon: Code2, path: '/chapter4' },
  { id: 'chapter5', label: '5. Design & Implementation', icon: Database, path: '/chapter5' },
  { id: 'chapter6', label: '6. Results & Analysis', icon: LineChart, path: '/chapter6' },
  { id: 'chapter7', label: '7. Conclusion', icon: CheckCircle2, path: '/chapter7' },
  { id: 'team', label: 'Team', icon: Users, path: '/team' },
];

export const FULL_DOCS = [
  { id: 'research-paper', label: 'Research Paper', path: '/viewer/research-paper', color: 'blue' },
  { id: 'synopsis', label: 'Project Synopsis', path: '/viewer/synopsis', color: 'purple' },
  { id: 'literature-review', label: 'Literature Review', path: '/viewer/literature-review', color: 'amber' },
  { id: 'presentation', label: 'Project Presentation', path: '/viewer/presentation', color: 'rose' },
  { id: 'project-report', label: 'Project Report', path: '/viewer/project-report', color: 'emerald' },
  { id: 'proposal', label: 'Project Proposal', path: '/viewer/proposal', color: 'orange' },
];

export const TEAM_MEMBERS = [
  {
    name: 'Aayush Sharma',
    id: 'PCE22CA001',
    role: 'Main Developer and Technical Lead',
    email: '2022pcecaaayush001@poornima.org',
    contact: '9928987230',
    image: 'https://poornima-nexus-poornima-college-of-engineering.vercel.app/team/b.jpg',
    responsibilities: [
      'Lead Development',
      'Architecture and Design',
      'Feature Implementation',
      'Code Review and Quality Assurance'
    ]
  },
  {
    name: 'Divyam Upadhyay',
    id: 'PCE22CA015',
    role: 'Community Engagement Coordinator, Marketing Specialist',
    email: '2022pcecadivyam015@poornima.org',
    contact: '9460000088',
    image: 'https://poornima-nexus-poornima-college-of-engineering.vercel.app/team/Divyam.jpeg',
    responsibilities: [
      'Community Building',
      'Event Organization',
      'Outreach Efforts',
      'Support and Resources',
      'Marketing Strategy',
      'Content Creation',
      'Social Media Management',
      'Analytics Tracking'
    ]
  },
  {
    name: 'Utkarsh Batham',
    id: 'PCE22CA058',
    role: 'Project Manager',
    email: '2022pcecautkarsh058@poornima.org',
    contact: '8979930995',
    image: 'https://poornima-nexus-poornima-college-of-engineering.vercel.app/team/Utkarsh.jpg',
    responsibilities: [
      'Project Planning',
      'Team Coordination',
      'Risk Management',
      'Stakeholder Communication'
    ]
  }
];

export const PROJECT_DETAILS = {
  title: 'Poornima Nexus | RTU',
  subtitle: 'RTU Final Year Project: Empowering Students Through Open-Source Projects',
  guide: 'Dr. Keshav Dev Gupta (Associate Professor)',
  department: 'Department of Advance Computing',
  college: 'Poornima College of Engineering',
  session: '2025-26',
  focusArea: 'Application Development with Business Intelligence (Mobile & Web)',
  techStack: ['ReactJS', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Bootstrap', 'GitHub']
};

export const LITERATURE_PAPERS = [
  {
    id: 1,
    title: 'Improving Student Coding Skills through Open-Source Contributions',
    author: 'Smith et al.',
    journal: 'IEEE',
    year: 2022,
    contribution: 'Demonstrates that active participation in OSS directly correlates with improved coding proficiency.',
    results: '30%+ coding proficiency improvement.'
  },
  {
    id: 2,
    title: 'The Impact of Open-Source Projects on Student Motivation and Learning Outcomes',
    author: 'Johnson and Lee',
    journal: 'Springer',
    year: 2021,
    contribution: 'Establishes clear correlation between OSS engagement and enhanced student motivation.',
    results: 'Higher intrinsic motivation and retention.'
  },
  {
    id: 3,
    title: 'Barriers to Entry in Open-Source Communities',
    author: 'Brown et al.',
    journal: 'Elsevier',
    year: 2021,
    contribution: 'Identifies technical complexity and poor documentation as top barriers.',
    results: 'Comprehensive barrier analysis.'
  }
];

export const RESULTS_DATA = [
  { skill: 'Coding Proficiency', pre: 65, post: 85, improvement: '30%' },
  { skill: 'Teamwork Skills', pre: 70, post: 85, improvement: '21.4%' },
  { skill: 'Problem-Solving', pre: 60, post: 78, improvement: '30%' },
  { skill: 'Communication', pre: 75, post: 90, improvement: '20%' },
];
