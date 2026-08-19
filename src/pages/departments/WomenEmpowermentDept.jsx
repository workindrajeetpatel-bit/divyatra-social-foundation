import React from 'react';
import '../../styles/departments/department.css';
import heroImg from '../../assets/images/departments/women/hero.jpg';
import logoImg from '../../assets/images/logo.png';

const DEPT = {
  id: 'women',
  name: 'Women Empowerment',
  nameFull: 'Women Empowerment Department',
  tag: '🌸 Nari Shakti',
  desc: 'We are dedicated to empowering women and helping them become confident, independent and equal contributors in building a strong and progressive society.',
  about: 'The Women Empowerment Department of Divyayatra Social Foundation is dedicated to empowering women by promoting education, leadership, equal opportunities, and self-reliance. We believe that when women are empowered, families become stronger, communities become more resilient, and the nation progresses.Our department works to support women through education, skill development, career guidance, entrepreneurship, digital literacy, financial awareness, legal rights awareness, health education, and leadership development programs. We encourage women and girls to pursue their dreams, build confidence, develop professional skills, and actively participate in social, economic, and public life. Our initiatives aim to create opportunities where women can excel in every field, including education, technology, business, civil services, politics, healthcare, science, law, sports, and public administration.Our vision is to build an inclusive society where every woman has the freedom, confidence, and opportunity to achieve her full potential and contribute to the development of the nation. Through awareness, education, mentorship, and community support, we strive to create a future where women lead with dignity, equality, and excellence.',
  ctaBanner: 'Empowered women build empowered communities.',
  ctaSub: 'Join our mission or support our women empowerment initiatives.',


  //initial will be used in later when the position will be decided
  head: { name: '', role: '', initials: '', bio: 'With a vision to empower women and create equal opportunities, Mrs. Geeta Devi leads our women empowerment initiatives with dedication and compassion.' },
  mission: [
    'To empower women through education and skill development.',
    'To promote health awareness and mental well-being.',
    'To support women\'s rights and provide legal awareness.',
    'To encourage financial independence and entrepreneurship.',
    'To build women leadership and confidence for a better tomorrow.',
  ],
  stats: [
    { icon: '👩‍🤝‍👩', number: '0', label: 'Women Trained' },
    { icon: '🎓', number: '0', label: 'Women Educated' },
    { icon: '💼', number: '0', label: 'Entrepreneurs Supported' },
    { icon: '🏛️', number: '0', label: 'Women in Govt Services' },
    { icon: '🗳️', number: '0', label: 'Women Elected' },
  ],
  team: [
    { name: 'Pooja Yadav', role: 'Counselor', initials: 'PY' },
    { name: 'Neha Maurya', role: 'Training Coordinator', initials: 'NM' },
    { name: 'Amit Kumar', role: 'Field Supervisor', initials: 'AK' },
    { name: 'Rahul Singh', role: 'Program Officer', initials: 'RS' },
    { name: 'Sunita Patel', role: 'Community Mobilizer', initials: 'SP' },
    { name: 'Vikash Patel', role: 'Data & Support', initials: 'VP' },
  ],
  focus: [
    { icon: '📚', text: 'Education & Scholarships' },
    { icon: '🛠️', text: 'Skill Development & Training' },
    { icon: '🏥', text: 'Health & Hygiene Awareness' },
    { icon: '⚖️', text: 'Legal Rights & Safety Awareness' },
    { icon: '💰', text: 'Financial Literacy & Independence' },
    { icon: '🌟', text: 'Leadership & Personality Development' },
  ],
  initiatives: [
    { icon: '✂️', name: 'Skill Training Workshops', desc: 'Tailoring, computer, beauty & other vocational trainings.' },
    { icon: '🏥', name: 'Women Health Awareness Camp', desc: 'Health check-ups, nutrition and hygiene awareness.' },
    { icon: '⚖️', name: 'Legal Awareness Drive', desc: 'Women rights, safety laws and legal support sessions.' },
    { icon: '💼', name: 'Entrepreneurship Support Program', desc: 'Helping women start and grow their own businesses.' },
    { icon: '🌟', name: 'Leadership Development Program', desc: 'Building confident and strong women leaders.' },
  ],
  gallery: [
    { icon: '🧵', label: 'Skill Training' },
    { icon: '📖', label: 'Education Camp' },
    { icon: '🏛️', label: 'Legal Session' },
    { icon: '🌸', label: 'Women\'s Meet' },
    { icon: '🏆', label: 'Award Ceremony' },
  ],
};

const avatarColors = ['#F07420', '#e91e8c', '#7c3aed', '#16a34a', '#2563eb', '#d97706'];

export default function WomenEmpowermentDept({ onNavigate }) {
  return (
    <main className="dept-page dept--women" role="main">

      {/* Breadcrumb */}
      <nav className="dept-breadcrumb" aria-label="Breadcrumb">
        <button className="dept-breadcrumb__link" onClick={() => onNavigate('home')}>Home</button>
        <span className="dept-breadcrumb__sep">›</span>
        <button className="dept-breadcrumb__link" onClick={() => onNavigate('departments')}>Our Departments</button>
        <span className="dept-breadcrumb__sep">›</span>
        <span className="dept-breadcrumb__current">{DEPT.name}</span>
      </nav>

      {/* Hero */}
      <section className="dept-hero" aria-label={DEPT.nameFull}>
        <div className="dept-hero__left">
          <span className="dept-hero__tag">{DEPT.tag}</span>
          <h1 className="dept-hero__title">
            {DEPT.name}<span>Department</span>
          </h1>
          <div className="dept-hero__underline" />
          <p className="dept-hero__desc">{DEPT.desc}</p>
          <div className="dept-hero__actions">
            <button id="women-join-btn" className="dept-hero__btn dept-hero__btn--primary" disabled title="Coming soon">
              👤 Join This Department
            </button>
            <button id="women-support-btn" className="dept-hero__btn dept-hero__btn--secondary">
              🤝 Support This Department
            </button>
          </div>
        </div>
        <div className="dept-hero__right">
          <img src={heroImg} alt="Women Empowerment — diverse Indian professional women" className="dept-hero__img" />
        </div>
      </section>

      {/* Content */}
      <div className="dept-content">

        {/* About + Mission */}
        <div className="dept-row">
          <div className="dept-card">
            <h2 className="dept-card__title">
              <span className="dept-card__icon">📖</span> About the Department
            </h2>
            <p className="dept-card__text">{DEPT.about}</p>
          </div>
          <div className="dept-card">
            <h2 className="dept-card__title">
              <span className="dept-card__icon">🎯</span> Mission & Objectives
            </h2>
            <ul className="dept-mission-list">
              {DEPT.mission.map((m, i) => <li key={i}>{m}</li>)}
            </ul>
          </div>
        </div>

        {/* Dept Head + Stats */}
        <div className="dept-row">
          <div className="dept-card">
            <h2 className="dept-card__title">
              <span className="dept-card__icon">👩‍💼</span> Department Head
            </h2>
            <div className="dept-head">
              <div className="dept-head__avatar" style={{ background: '#F07420' }}>
                {DEPT.head.initials}
              </div>
              <div className="dept-head__info">
                <div className="dept-head__name">{DEPT.head.name}</div>
                <div className="dept-head__role">{DEPT.head.role}</div>
                <p className="dept-head__bio">{DEPT.head.bio}</p>
              </div>
            </div>
          </div>
          <div className="dept-card">
            <h2 className="dept-card__title">
              <span className="dept-card__icon">📊</span> Key Impact (2024-25)
            </h2>
            <div className="dept-stats">
              {DEPT.stats.map((s, i) => (
                <div key={i} className="dept-stat">
                  <div className="dept-stat__icon">{s.icon}</div>
                  <span className="dept-stat__number">{s.number}</span>
                  <span className="dept-stat__label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Members 
        <div className="dept-card">
          <h2 className="dept-card__title">
            <span className="dept-card__icon">👥</span> Team Members
          </h2>
          <div className="dept-team">
            {DEPT.team.map((m, i) => (
              <div key={i} className="dept-member">
                <div className="dept-member__avatar" style={{ background: avatarColors[i % avatarColors.length] }}>
                  {m.initials}
                </div>
                <div className="dept-member__name">{m.name}</div>
                <div className="dept-member__role">{m.role}</div>
              </div>
            ))}
          </div>
        </div>  */}

        {/* Focus Areas + Initiatives */}
        <div className="dept-row">
          <div className="dept-card">
            <h2 className="dept-card__title">
              <span className="dept-card__icon">🔍</span> Our Focus Areas
            </h2>
            <ul className="dept-focus-list">
              {DEPT.focus.map((f, i) => (
                <li key={i}><span className="fi">{f.icon}</span>{f.text}</li>
              ))}
            </ul>
          </div>
          <div className="dept-card">
            <h2 className="dept-card__title">
              <span className="dept-card__icon">🚀</span> Upcoming Initiatives
            </h2>
            <ul className="dept-initiatives-list">
              {DEPT.initiatives.map((ini, i) => (
                <li key={i} className="dept-initiative">
                  <div className="dept-initiative__icon">{ini.icon}</div>
                  <div className="dept-initiative__body">
                    <div className="dept-initiative__name">{ini.name}</div>
                    <div className="dept-initiative__desc">{ini.desc}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Gallery */}
        <div className="dept-card dept-gallery-section">
          <div className="dept-gallery-header">
            <h2><span>📷</span> Recent Activities & Glimpses</h2>
            <button className="dept-gallery-link">View All Photos →</button>
          </div>
          <div className="dept-gallery">
            {DEPT.gallery.map((g, i) => (
              <div key={i} className="dept-gallery__item">
                <div className="dept-gallery__placeholder">
                  <span>{g.icon}</span>
                  <span>{g.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* CTA Banner */}
      <div className="dept-cta-banner">
        <div className="dept-cta-banner__left">
          <div className="dept-cta-banner__icon">🌸</div>
          <div className="dept-cta-banner__text">
            <h3>{DEPT.ctaBanner}</h3>
            <p>{DEPT.ctaSub}</p>
          </div>
        </div>
        <div className="dept-cta-banner__actions">
          <button id="women-cta-join" className="dept-hero__btn dept-hero__btn--primary" disabled title="Coming soon">
            👤 Join This Department
          </button>
          <button id="women-cta-support" className="dept-hero__btn dept-hero__btn--secondary" disabled title="Coming soon">
            🤝 Support This Department
          </button>
        </div>
      </div>

      {/* Footer */}
      <DeptFooter onNavigate={onNavigate} />
    </main>
  );
}

function DeptFooter({ onNavigate }) {
  return (
    <footer className="dept-footer" aria-label="Footer">
      <div className="dept-footer__grid">
        <div className="dept-footer__brand">
          <h3>Divyayatra<br />Social Foundation</h3>
          <p>Working for the upliftment of society through education, health, environment, agriculture, social reform and women empowerment.</p>
          <div className="dept-footer__socials">
            {['f', 'in', '▶', '🐦'].map((s, i) => (
              <button key={i} className="dept-footer__social" aria-label="Social link">{s}</button>
            ))}
          </div>
        </div>
        <div className="dept-footer__col">
          <h4>Our Departments</h4>
          <ul className="dept-footer__links">
            {['Education', 'Health', 'Environment', 'Agriculture Development', 'Social Reform', 'Women Empowerment'].map((d, i) => (
              <li key={i}><button onClick={() => onNavigate(`dept-${d.toLowerCase().replace(/ /g, '-')}`)}>{d}</button></li>
            ))}
          </ul>
        </div>
        <div className="dept-footer__col">
          <h4>Contact Us</h4>
          <div className="dept-footer__contact-item"><span>📞</span><span>+91 9026491229</span></div>
          <div className="dept-footer__contact-item"><span>✉️</span><span>divyayatrasocial@gmail.com</span></div>
          <div className="dept-footer__contact-item"><span>📍</span><span>Daniyalpur - Bhawanipur Rd, Shivpur,Varanasi,Uttar Pradesh 221003,India</span></div>
          <div className="dept-footer__contact-item"><span>🕐</span><span>Mon - sun: open 24 hours</span></div>
        </div>
      </div>
      <div className="dept-footer__bottom">
        <span>© 2026 Divyayatra Social Foundation. All Rights Reserved.</span>
        <div className="dept-footer__bottom-links">
          <button>Privacy Policy</button>
          <button>Terms & Conditions</button>
        </div>
      </div>
    </footer>
  );
}
