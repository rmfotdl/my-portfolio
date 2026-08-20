// src/App.js
import React from 'react';
import './App.scss';

// Data
import { projectsData, skillsData, careerData } from './data/portfolioData';

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import SkillsExperience from './components/SkillsExperience';
import Footer from './components/Footer';

function App() {
  // 스무스 스크롤 핸들러
  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="portfolio-wrap">
      <Header onScroll={handleScroll} />
      <main>
        <Hero />
        <Projects projects={projectsData} />
        <SkillsExperience skills={skillsData} careers={careerData} />
      </main>
      <Footer />
    </div>
  );
}

export default App;