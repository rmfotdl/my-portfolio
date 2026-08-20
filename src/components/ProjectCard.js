
import React from 'react';

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="card-thumb">
        <div className="browser-bar">
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>
        <div className="thumb-placeholder">
          {project.image ? (
            <img 
              src={project.image} 
              alt={project.title} 
              loading="lazy" 
            />
          ) : (
            <span>{project.title}</span>
          )}
        </div>
      </div>
      <div className="card-body">
        <h3 className="card-title">{project.title}</h3>
        <p className="card-desc">{project.desc}</p>
        <div className="card-metrics">
          {project.metrics.map((metric, idx) => (
            <div key={idx} className="metric-box">
              <span className="metric-val">{metric.val}</span>
              <span className="metric-label">{metric.label}</span>
            </div>
          ))}
        </div>
        <div className="card-tags">
          {project.tags.map((tag, idx) => (
            <span key={idx} className="tag">{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;