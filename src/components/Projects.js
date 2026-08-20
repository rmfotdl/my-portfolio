
import React, { useState } from 'react';
import ProjectCard from './ProjectCard';

function Projects({ projects }) {
  const [filter, setFilter] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);

  const SHOW_COUNT = 3;
  const maxIndex = Math.max(0, projects.length - SHOW_COUNT);

  const handleFilterChange = (cat) => {
    setFilter(cat);
    setCurrentIndex(0);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">FEATURED WORK</span>
          <h2 className="section-title">주요 프로젝트</h2>
        </div>

        {/* 필터 탭 */}
        <div className="filter-tab">
          {['all', 'REACT', 'VUE', 'HTML'].map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => handleFilterChange(cat)}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* ALL: 슬라이더 / 카테고리별: 그리드 */}
        {filter === 'all' ? (
          <div className="slider-wrapper">
            <button
              className={`slide-arrow prev ${currentIndex === 0 ? 'disabled' : ''}`}
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="Previous Slide"
            >
              &#10094;
            </button>

            <div className="slider-track-container">
              <div
                className="slider-track"
                style={{
                  transform: `translate3d(-${currentIndex * (100 / SHOW_COUNT)}%, 0, 0)`,
                  transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
                }}
              >
                {projects.map((proj) => (
                  <div className="slide-item" key={proj.id}>
                    <ProjectCard project={proj} />
                  </div>
                ))}
              </div>
            </div>

            <button
              className={`slide-arrow next ${currentIndex >= maxIndex ? 'disabled' : ''}`}
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              aria-label="Next Slide"
            >
              &#10095;
            </button>

            {/* 인디케이터 점 */}
            <div className="slider-dots">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`dot-indicator ${currentIndex === idx ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map((proj) => (
              <ProjectCard key={proj.id} project={proj} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;