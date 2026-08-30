import React, { useState, useRef, useEffect } from 'react';
import logoImg from '../assets/images/logo.png';

const DEPARTMENTS = [
  { id: 'dept-education', label: 'Education', icon: '🎓', color: '#7c3aed' },
  { id: 'dept-health', label: 'Health', icon: '🏥', color: '#dc2626' },
  { id: 'dept-environment', label: 'Environment', icon: '🌿', color: '#16a34a' },
  { id: 'dept-agriculture-development', label: 'Agriculture Development', icon: '🌾', color: '#d97706' },
  { id: 'dept-social-reform', label: 'Social Reform', icon: '⚖️', color: '#2563eb' },
  { id: 'dept-women-empowerment', label: 'Women Empowerment', icon: '🌸', color: '#F07420' },
];

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'about', label: 'About', icon: 'ℹ️' },
  { id: 'complaint', label: 'Submit Grievance', icon: '📋' },
  { id: 'director', label: 'Director Login', icon: '🔒' },
];

export default function Navbar({ currentPage, onNavigate, onDonate, onMember }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [deptOpen, setDeptOpen] = useState(false);
  const dropdownRef = useRef(null);

  /* Close everything when clicking outside */
  useEffect(() => {
    const close = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
        setDeptOpen(false);
      }
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('touchstart', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('touchstart', close);
    };
  }, []);

  const handleNav = (id) => {
    onNavigate(id);
    setMenuOpen(false);
    setDeptOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isDeptActive = DEPARTMENTS.some(d => d.id === currentPage);

  return (
    <nav className="navbar" ref={dropdownRef}>

      {/* ── Brand ── */}
      <button className="navbar__brand" onClick={() => handleNav('home')} aria-label="Go to Home">
        <div className="navbar__logo" aria-hidden="true">
          <img src={logoImg} alt="Divyayatra Social Foundation Logo" className="navbar__logo-img" />
        </div>
        <div className="navbar__brand-text">
          <span className="navbar__name">Divyayatra</span>
          <span className="navbar__subtitle">Social Foundation</span>
        </div>
      </button>

      {/* ── Desktop Links ── */}
      <div className="navbar__desktop-links" role="navigation" aria-label="Main navigation">

        <button
          id="desktop-nav-home"
          className={`navbar__link${currentPage === 'home' ? ' navbar__link--active' : ''}`}
          onClick={() => handleNav('home')}
          aria-current={currentPage === 'home' ? 'page' : undefined}
        >
          Home
          {currentPage === 'home' && <span className="navbar__link-indicator" aria-hidden="true" />}
        </button>

        {/* Our Departments dropdown */}
        <div className="navbar__dept-wrapper">
          <button
            id="desktop-nav-departments"
            className={`navbar__link navbar__link--dept${isDeptActive ? ' navbar__link--active' : ''}`}
            onClick={() => setDeptOpen(v => !v)}
            aria-expanded={deptOpen}
            aria-haspopup="true"
          >
            Our Departments
            <svg
              className={`navbar__chevron${deptOpen ? ' open' : ''}`}
              width="12" height="12" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
            {isDeptActive && <span className="navbar__link-indicator" aria-hidden="true" />}
          </button>

          {deptOpen && (
            <div className="navbar__dept-dropdown" role="menu" aria-label="Department pages">
              {DEPARTMENTS.map(dept => (
                <button
                  key={dept.id}
                  id={`desktop-nav-${dept.id}`}
                  className={`navbar__dept-item${currentPage === dept.id ? ' active' : ''}`}
                  role="menuitem"
                  onClick={() => handleNav(dept.id)}
                >
                  <span className="navbar__dept-icon" style={{ background: `${dept.color}18`, color: dept.color }}>
                    {dept.icon}
                  </span>
                  {dept.label}
                  {currentPage === dept.id && <span className="navbar__dept-active-dot" aria-hidden="true" />}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          id="desktop-nav-about"
          className={`navbar__link${currentPage === 'about' ? ' navbar__link--active' : ''}`}
          onClick={() => handleNav('about')}
          aria-current={currentPage === 'about' ? 'page' : undefined}
        >
          About Us
          {currentPage === 'about' && <span className="navbar__link-indicator" aria-hidden="true" />}
        </button>

        {/* Director lock icon */}
        <button
          id="desktop-nav-director"
          className="navbar__link navbar__link--director"
          onClick={() => handleNav('director')}
          aria-label="Director login"
          title="Director access only"
        >
          🔒
        </button>

        {/* CTA */}
        <button
          id="desktop-nav-cta"
          className="navbar__cta"
          onClick={() => handleNav('complaint')}
          aria-label="Submit a grievance"
        >
          Submit Grievance
        </button>

        {/* Become a Member */}
        <button
          id="desktop-nav-member"
          className="navbar__member"
          onClick={onMember}
          aria-label="Become a member"
        >
          Become a Member
        </button>

        {/* Donate Now */}
        <button
          id="desktop-nav-donate"
          className="navbar__donate"
          onClick={onDonate}
          aria-label="Donate now"
        >
          Donate Now
        </button>
      </div>

      {/* ── Mobile Hamburger ── */}
      <button
        id="navbar-menu-btn"
        className={`navbar__menu-btn${menuOpen ? ' open' : ''}`}
        onClick={() => { setMenuOpen(v => !v); setDeptOpen(false); }}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        aria-controls="mobile-nav-menu"
      >
        <span /><span /><span />
      </button>

      {/* ── Mobile Dropdown ── */}
      {menuOpen && (
        <div id="mobile-nav-menu" className="nav-dropdown" role="menu" aria-label="Navigation Menu">

          {NAV_ITEMS.filter(i => i.id !== 'complaint' && i.id !== 'director').map(item => (
            <button
              key={item.id}
              id={`mobile-nav-${item.id}`}
              className={`nav-dropdown__item${currentPage === item.id ? ' active' : ''}`}
              role="menuitem"
              onClick={() => handleNav(item.id)}
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.label}
              {currentPage === item.id && <span className="nav-dropdown__active-dot" aria-hidden="true" />}
            </button>
          ))}

          {/* Departments sub-group */}
          <div className="nav-dropdown__divider" aria-hidden="true" />
          <div className="nav-dropdown__section-label">Our Departments</div>
          {DEPARTMENTS.map(dept => (
            <button
              key={dept.id}
              id={`mobile-nav-${dept.id}`}
              className={`nav-dropdown__item nav-dropdown__item--dept${currentPage === dept.id ? ' active' : ''}`}
              role="menuitem"
              onClick={() => handleNav(dept.id)}
            >
              <span aria-hidden="true">{dept.icon}</span>
              {dept.label}
              {currentPage === dept.id && <span className="nav-dropdown__active-dot" aria-hidden="true" />}
            </button>
          ))}

          <div className="nav-dropdown__divider" aria-hidden="true" />

          <button
            id="mobile-nav-complaint"
            className="nav-dropdown__item nav-dropdown__item--cta"
            role="menuitem"
            onClick={() => handleNav('complaint')}
          >
            <span aria-hidden="true">📋</span>
            Submit Grievance
          </button>

          <button
            id="mobile-nav-donate"
            className="nav-dropdown__item nav-dropdown__item--donate"
            role="menuitem"
            onClick={() => { setMenuOpen(false); onDonate && onDonate(); }}
          >
            <span aria-hidden="true">🧡</span>
            Donate Now
          </button>

          <button
            id="mobile-nav-member"
            className="nav-dropdown__item nav-dropdown__item--member"
            role="menuitem"
            onClick={() => { setMenuOpen(false); onMember && onMember(); }}
          >
            <span aria-hidden="true">🌟</span>
            Become a Member
          </button>
        </div>
      )}
    </nav>
  );
}
