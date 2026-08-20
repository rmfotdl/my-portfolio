
import React from 'react';

function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-badge">11+ YEARS OF EXPERTISE</div>
        <h1 className="hero-title">PUBLISHER &amp; WEB ARCHITECT</h1>
        <p className="hero-subtitle">
          디자인의 감성과 엔지니어링의 정밀함을 잇는 11년 차 시니어 웹 퍼블리셔입니다.<br />
          유지보수성이 뛰어난 마크업 아키텍처와 완벽한 웹 표준·접근성, 정교한 인터랙션을 구현합니다.
        </p>
        <div className="hero-tags">
          <span>Semantic HTML5</span>
          <span>CSS Architecture / SCSS</span>
          <span>Web Accessibility (WA)</span>
          <span>React / Vue Interaction</span>
          <span>Performance Tuning</span>
        </div>
        <div className="hero-tags">
          <span>Figma</span>
          <span>Zeplin</span>
          <span>Photoshop</span>
          <span>Git / GitHub / GitLab</span>
          <span>Jira / Microsoft Teams</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;