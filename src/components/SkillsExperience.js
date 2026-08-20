
import React, { useState, useEffect, useRef } from 'react';

function SkillsExperience({ skills, careers }) {
  const [isSkillsVisible, setIsSkillsVisible] = useState(false);
  const skillsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSkillsVisible(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    const currentRef = skillsRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <section id="skills" className="skills-section" ref={skillsRef}>
      <div className="container grid-2col">
        {/* Skills Column */}
        <div className="skills-col">
          <span className="section-label">TECHNICAL EXPERTISE</span>
          <h2 className="section-title">전문 역량 &amp; 스택</h2>
          <div className="skill-bars">
            {skills.map((skill, index) => (
              <div className="skill-item" key={index}>
                <div className="skill-info">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="bar-bg">
                  <div
                    className="bar-fill"
                    style={{
                      width: isSkillsVisible ? `${skill.level}%` : '0%',
                      transitionDelay: isSkillsVisible ? `${index * 0.12}s` : '0s'
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Career Experience Column */}
        <div className="career-col">
          <span className="section-label">CAREER ROADMAP</span>
          <h2 className="section-title">10년의 여정</h2>
          <div className="timeline">
            {careers.map((career, idx) => (
              <div className="timeline-item" key={idx}>
                <span className="timeline-year">{career.year}</span>
                <h4>{career.role}</h4>
                <p>{career.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SkillsExperience;