import React from 'react';
import { Wheat, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Brand Column */}
        <div className="footer-brand-col">
          <div className="footer-logo">
            <Wheat className="footer-logo-icon" size={24} />
            <span className="footer-logo-text">Pain de Mie</span>
          </div>
          <p className="footer-desc">
            매일 아침 유기농 밀가루와 24시간 천연 발효종으로 건강하고 쫄깃한 식빵을 구워내는 프리미엄 식빵 전문점 팡드미입니다.
          </p>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="인스타그램">
              <InstagramIcon />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="페이스북">
              <FacebookIcon />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="유튜브">
              <YoutubeIcon />
            </a>
          </div>
        </div>

        {/* Info Column */}
        <div className="footer-info-col">
          <h4 className="footer-title">고객센터</h4>
          <ul className="info-list">
            <li>
              <Phone size={16} className="info-icon" />
              <span>02-1234-5678</span>
            </li>
            <li>
              <Mail size={16} className="info-icon" />
              <span>contact@paindemie.com</span>
            </li>
            <li>
              <MapPin size={16} className="info-icon-top" />
              <span>서울특별시 강남구 테헤란로 123, 팡드미 빌딩 1층</span>
            </li>
          </ul>
        </div>

        {/* Hours Column */}
        <div className="footer-hours-col">
          <h4 className="footer-title">영업 시간</h4>
          <ul className="hours-list">
            <li>
              <span className="day">매일</span>
              <span className="time">09:00 - 21:00</span>
            </li>
            <li>
              <span className="day-highlight">갓 구운 식빵 나오는 시간</span>
              <span className="time">매일 08:30 / 13:00</span>
            </li>
            <li>
              <span className="day-closed">휴무일</span>
              <span className="time">매주 월요일 정기 휴무</span>
            </li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="copyright">
            &copy; {new Date().getFullYear()} Pain de Mie. All Rights Reserved. Designed for Bakery Perfection.
          </p>
          <div className="footer-bottom-links">
            <a href="#privacy">개인정보처리방침</a>
            <a href="#terms">이용약관</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
