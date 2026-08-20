
import React from 'react';

function Header({ onScroll }) {
  return (
    <header className="header">
      <div className="nav-container">
        <a href="#hero" className="logo" onClick={(e) => onScroll(e, 'hero')}>
          PORTFOLIO<span>.</span>
        </a>
        <nav className="nav-links">
          <a href="#hero" onClick={(e) => onScroll(e, 'hero')}>About</a>
          <a href="#projects" onClick={(e) => onScroll(e, 'projects')}>Work</a>
          <a href="#skills" onClick={(e) => onScroll(e, 'skills')}>Skills &amp; Career</a>
          <a href="#contact" className="nav-btn" onClick={(e) => onScroll(e, 'contact')}>Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;