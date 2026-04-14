import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './components/LandingPage';
import About from './pages/About';
import ResearchPaper from './pages/ResearchPaper';
import Synopsis from './pages/Synopsis';
import ProjectReport from './pages/ProjectReport';
import LiteratureReview from './pages/LiteratureReview';
import ProjectProposal from './pages/ProjectProposal';
import Presentation from './pages/Presentation';
import { 
  Abstract, 
  Chapter1, 
  Chapter2, 
  Chapter3,
  Chapter4,
  Chapter5, 
  Chapter6, 
  Chapter7,
  Team,
  Contributing
} from './components/Chapters';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Document Viewers (No Sidebar Layout) */}
        <Route path="/viewer/research-paper" element={<ResearchPaper />} />
        <Route path="/viewer/synopsis" element={<Synopsis />} />
        <Route path="/viewer/literature-review" element={<LiteratureReview />} />
        <Route path="/viewer/presentation" element={<Presentation />} />
        <Route path="/viewer/project-report" element={<ProjectReport />} />
        <Route path="/viewer/proposal" element={<ProjectProposal />} />

        {/* Main Documentation Layout */}
        <Route path="*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/about" element={<About />} />
              <Route path="/abstract" element={<Abstract />} />
              <Route path="/chapter1" element={<Chapter1 />} />
              <Route path="/chapter2" element={<Chapter2 />} />
              <Route path="/chapter3" element={<Chapter3 />} />
              <Route path="/chapter4" element={<Chapter4 />} />
              <Route path="/chapter5" element={<Chapter5 />} />
              <Route path="/chapter6" element={<Chapter6 />} />
              <Route path="/chapter7" element={<Chapter7 />} />
              <Route path="/team" element={<Team />} />
              <Route path="/contributing" element={<Contributing />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}
