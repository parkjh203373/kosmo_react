import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Wheat, User, LogIn, LogOut, Menu, X, ShieldAlert } from 'lucide-react';
import './Header.css';

function Header({ user, onLogout }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="logo-container" onClick={() => setIsMobileMenuOpen(false)}>
          <Wheat className="logo-icon" size={28} />
          <div className="logo-text">
            <span className="brand-name">Pain de Mie</span>
            <span className="brand-sub">팡드미 식빵전문점</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            상품 소개
          </NavLink>
          <NavLink to="/notice" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            공지사항
          </NavLink>
          <NavLink to="/qna" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            질문답변
          </NavLink>
        </nav>

        {/* Desktop User Menu */}
        <div className="desktop-user-menu">
          {user ? (
            <>
              <Link to="/member/mypage" className="user-profile-link">
                <User size={18} />
                <span className="user-name">{user.name}님</span>
                <span className="user-grade-badge">{user.grade}</span>
              </Link>
              <button onClick={handleLogoutClick} className="btn-logout" title="로그아웃">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <Link to="/member/login" className="btn btn-primary btn-sm login-btn">
              <LogIn size={16} />
              로그인
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={toggleMobileMenu} aria-label="메뉴 열기">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav">
          <NavLink 
            to="/products" 
            className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
            onClick={toggleMobileMenu}
          >
            상품 소개
          </NavLink>
          <NavLink 
            to="/notice" 
            className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
            onClick={toggleMobileMenu}
          >
            공지사항
          </NavLink>
          <NavLink 
            to="/qna" 
            className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
            onClick={toggleMobileMenu}
          >
            질문답변
          </NavLink>
          
          <hr className="mobile-divider" />
          
          {user ? (
            <div className="mobile-user-section">
              <Link to="/member/mypage" className="mobile-user-profile" onClick={toggleMobileMenu}>
                <User size={20} />
                <div>
                  <div className="user-info-row">
                    <span className="user-name">{user.name}님</span>
                    <span className="user-grade-badge">{user.grade}</span>
                  </div>
                  <span className="user-email">{user.email}</span>
                </div>
              </Link>
              <button onClick={() => { handleLogoutClick(); toggleMobileMenu(); }} className="btn btn-outline mobile-logout-btn">
                <LogOut size={16} />
                로그아웃
              </button>
            </div>
          ) : (
            <div className="mobile-user-section">
              <Link to="/member/login" className="btn btn-primary mobile-login-btn" onClick={toggleMobileMenu}>
                <LogIn size={16} />
                로그인 / 회원가입
              </Link>
            </div>
          )}
        </nav>
      </div>
      
      {/* Background Overlay for Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-overlay" onClick={toggleMobileMenu}></div>
      )}
    </header>
  );
}

export default Header;
