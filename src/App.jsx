import React, { useState } from 'react';
import ComplaintPage from './pages/ComplaintPage';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DirectorLoginPage from './pages/DirectorLoginPage';
import DirectorDashboard from './pages/DirectorDashboard';
import Navbar from './components/Navbar';
import DonateModal from './components/DonateModal';
import MemberModal from './components/MemberModal';
import { isDirectorLoggedIn } from './utils/authStore';
import { useSeo } from './utils/useSeo';
import logoImg from './assets/images/logo.png';

// Department pages
import WomenEmpowermentDept from './pages/departments/WomenEmpowermentDept';
import SocialReformDept from './pages/departments/SocialReformDept';
import EnvironmentDept from './pages/departments/EnvironmentDept';
import EducationDept from './pages/departments/EducationDept';
import HealthDept from './pages/departments/HealthDept';
import AgricultureDept from './pages/departments/AgricultureDept';

import './index.css';
import './styles/departments/department.css';

function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    return isDirectorLoggedIn() ? 'director' : 'home';
  });
  const [directorAuth, setDirectorAuth] = useState(isDirectorLoggedIn());
  const [donateOpen, setDonateOpen] = useState(false);
  const [memberOpen, setMemberOpen] = useState(false);

  // Automatically update page title & SEO meta tags on navigation
  useSeo(currentPage);

  const handleLoginSuccess = (session) => {
    setDirectorAuth(true);
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Director portal — no main navbar
  if (currentPage === 'director') {
    if (!directorAuth) {
      return (
        <>
          <nav className="navbar" style={{ justifyContent: 'space-between' }}>
            <button className="navbar__brand" onClick={() => handleNavigate('home')} aria-label="Back to site">
              <div className="navbar__logo">
                <img src={logoImg} alt="Divyayatra Social Foundation Logo" className="navbar__logo-img" />
              </div>
              <div className="navbar__brand-text">
                <span className="navbar__name">Divyayatra</span>
                <span className="navbar__subtitle">Director Portal</span>
              </div>
            </button>
            <button className="navbar__link" onClick={() => handleNavigate('home')} style={{ fontSize: '0.875rem' }}>
              ← Back to Home
            </button>
          </nav>
          <DirectorLoginPage onLoginSuccess={handleLoginSuccess} />
        </>
      );
    }

    return (
      <>
        <nav className="navbar" style={{ justifyContent: 'space-between' }}>
          <button className="navbar__brand" onClick={() => handleNavigate('home')} aria-label="Back to site">
            <div className="navbar__logo">
              <img src={logoImg} alt="Divyayatra Social Foundation Logo" className="navbar__logo-img" />
            </div>
            <div className="navbar__brand-text">
              <span className="navbar__name">Divyayatra</span>
              <span className="navbar__subtitle">Director Portal</span>
            </div>
          </button>
          <button className="navbar__link" onClick={() => handleNavigate('home')} style={{ fontSize: '0.875rem' }}>
            ← Public Site
          </button>
        </nav>
        <DirectorDashboard
          onLogout={() => { setDirectorAuth(false); handleNavigate('home'); }}
        />
      </>
    );
  }

  // Public site pages
  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage onNavigate={handleNavigate} />;
      case 'about': return <AboutPage onNavigate={handleNavigate} />;
      case 'complaint': return <ComplaintPage onNavigate={handleNavigate} />;

      // Department pages
      case 'dept-education': return <EducationDept onNavigate={handleNavigate} onDonate={() => setDonateOpen(true)} onMember={() => setMemberOpen(true)} />;
      case 'dept-health': return <HealthDept onNavigate={handleNavigate} onDonate={() => setDonateOpen(true)} onMember={() => setMemberOpen(true)} />;
      case 'dept-environment': return <EnvironmentDept onNavigate={handleNavigate} onDonate={() => setDonateOpen(true)} onMember={() => setMemberOpen(true)} />;
      case 'dept-agriculture-development': return <AgricultureDept onNavigate={handleNavigate} onDonate={() => setDonateOpen(true)} onMember={() => setMemberOpen(true)} />;
      case 'dept-social-reform': return <SocialReformDept onNavigate={handleNavigate} onDonate={() => setDonateOpen(true)} onMember={() => setMemberOpen(true)} />;
      case 'dept-women-empowerment': return <WomenEmpowermentDept onNavigate={handleNavigate} onDonate={() => setDonateOpen(true)} onMember={() => setMemberOpen(true)} />;

      default: return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="app">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onDonate={() => setDonateOpen(true)}
        onMember={() => setMemberOpen(true)}
      />
      {renderPage()}

      {/* Global Modals */}
      <DonateModal isOpen={donateOpen} onClose={() => setDonateOpen(false)} />
      <MemberModal isOpen={memberOpen} onClose={() => setMemberOpen(false)} />
    </div>
  );
}

export default App;
