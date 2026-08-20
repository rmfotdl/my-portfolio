// src/components/Footer.js
import React from 'react';

function Footer() {
  const contactInfo = {
    name: '구소연',
    email: 'rmfotdl@naver.com',
    phone: '010-9125-9505'
  };

  return (
    <footer id="contact" className="footer">
      <div className="container footer-content">
        <p className="footer-title">Let’s build something exceptional together.</p>
        <p className="footer-sub">새로운 프로젝트 및 협업 제안은 언제든 편하게 연락주세요.</p>

        {/* 이름, 이메일, 전화번호 텍스트 정보 */}
        <div className="footer-contact-info">
          <div className="contact-item">
            <span className="contact-label">NAME</span>
            <span className="contact-val">{contactInfo.name}</span>
          </div>
          <span className="divider">|</span>
          <div className="contact-item">
            <span className="contact-label">EMAIL</span>
            <span className="contact-val">{contactInfo.email}</span>
          </div>
          <span className="divider">|</span>
          <div className="contact-item">
            <span className="contact-label">PHONE</span>
            <span className="contact-val">{contactInfo.phone}</span>
          </div>
        </div>

        <p className="copyright">© 2026 {contactInfo.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;