import React from 'react';
import '../../styles/departments/department.css';
import heroImg from '../../assets/images/departments/social-reform/hero.jpg';

const DEPT = {
  name: 'Social Reform',
  nameFull: 'Social Reform Department',
  tag: '⚖️ Samajik Sudhar',
  desc: 'We work towards building an equitable, just and inclusive society free from caste discrimination, dowry, child marriage, addiction and other social evils.',
  about: 'The Social Reform Department of Divyayatra Social Foundation is dedicated to building an inclusive, just, and progressive society by promoting equality, dignity, and social responsibility. We believe that lasting social development begins with awareness, compassion, and active community participation.Our department works to address social challenges through awareness campaigns, community outreach, educational programs, youth engagement, and initiatives that promote equality, harmony, and respect for all. We encourage people to stand against discrimination, child marriage, dowry, addiction, domestic violence, and other social issues that hinder the progress of individuals and communities. We also promote constitutional values, human rights, gender equality, and responsible citizenship.Our vision is to create a society where every individual is treated with dignity, enjoys equal opportunities, and contributes to a peaceful, united, and empowered nation. Through education, awareness, and collective action, we strive to inspire positive social change and strengthen the values of justice, equality, and humanity.',
  ctaBanner: "Let's build a just, equal and compassionate society together.",
  ctaSub: 'Join our mission or support our social reform initiatives.',

  //initial will be used in later when the position will be decided
  head: { name: '', role: '', initials: '', bio: 'With a vision to build an equal and inclusive society, Mr. Sandeep Patel leads our social reform initiatives with dedication and commitment.' },
  mission: [
    'To promote equality, justice and human rights for all.',
    'To end caste discrimination, dowry, child marriage and gender inequality.',
    'To create awareness against addiction and promote a healthy lifestyle.',
    'To empower communities through education and legal awareness.',
    'To build a compassionate, responsible and progressive society.',
  ],
  stats: [
    { icon: '📢', number: '0', label: 'Awareness Programs' },
    { icon: '👥', number: '0', label: 'People Reached' },
    { icon: '⚖️', number: '0', label: 'Legal Aid Provided' },
    { icon: '🏘️', number: '0', label: 'Communities Engaged' },
    { icon: '🚫', number: '0', label: 'Addiction Awareness Camps' },
  ],
  team: [
    { name: 'Geeta Devi', role: 'Coordinator', initials: 'GD' },
    { name: 'Amit Kumar', role: 'Field Supervisor', initials: 'AK' },
    { name: 'Pooja Yadav', role: 'Counselor', initials: 'PY' },
    { name: 'Rahul Singh', role: 'Legal Advisor', initials: 'RS' },
    { name: 'Neha Maurya', role: 'Awareness Lead', initials: 'NM' },
    { name: 'Vikash Patel', role: 'Community Mobilizer', initials: 'VP' },
  ],
  focus: [
    { icon: '🚫', text: 'Campaigns against caste discrimination and untouchability' },
    { icon: '💍', text: 'Awareness against dowry and child marriage' },
    { icon: '🍷', text: 'Addiction prevention and de-addiction awareness' },
    { icon: '♀️', text: 'Women rights and gender equality programs' },
    { icon: '⚖️', text: 'Legal aid and counseling for social issues' },
    { icon: '🌱', text: 'Youth engagement and value education' },
    { icon: '🤝', text: 'Community dialogue and peace building' },
  ],
  initiatives: [
    { icon: '🤝', name: 'Caste Discrimination Eradication Campaign', desc: 'Promoting equality and brotherhood in every community.' },
    { icon: '💍', name: 'Dowry Free India Abhiyan', desc: 'Creating awareness and encouraging dowry-free marriages.' },
    { icon: '🚫', name: 'Nasha Mukt Bharat Program', desc: 'Awareness, counseling and support for addiction-free life.' },
    { icon: '📜', name: 'Samvidhan Jagrukta Abhiyan', desc: 'Spreading awareness about rights, duties and Constitution.' },
    { icon: '🌟', name: 'Youth Leadership Development Program', desc: 'Building responsible and socially aware youth leaders.' },
  ],
  gallery: [
    { icon: '📢', label: 'Awareness Rally' },
    { icon: '⚖️', label: 'Legal Camp' },
    { icon: '🤝', label: 'Community Meet' },
    { icon: '📖', label: 'Youth Session' },
    { icon: '🌟', label: 'Award Ceremony' },
  ],
};

const avatarColors = ['#2563eb', '#F07420', '#e91e8c', '#16a34a', '#7c3aed', '#d97706'];

function DeptFooter({ onNavigate }) {
  return (
    <footer className="dept-footer" aria-label="Footer">
      <div className="dept-footer__grid">
        <div className="dept-footer__brand">
          <h3>Divyayatra<br />Social Foundation</h3>
          <p>Working for the upliftment of society through education, health, environment, agriculture, social reform and women empowerment.</p>
          <div className="dept-footer__socials">
            {['f', 'in', '▶', '🐦'].map((s, i) => <button key={i} className="dept-footer__social" aria-label="Social link">{s}</button>)}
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
          <div className="dept-footer__contact-item"><span>🕐</span><span>
            Mon - sun: open 24 hours</span></div>
        </div>
      </div>
      <div className="dept-footer__bottom">
        <span>© 2026 Divyayatra Social Foundation. All Rights Reserved.</span>
        <div className="dept-footer__bottom-links">
          <button>Privacy Policy</button>
          <button>Terms &amp; Conditions</button>
        </div>
      </div>
    </footer>
  );
}

export default function SocialReformDept({ onNavigate }) {
  return (
    <main className="dept-page dept--social-reform" role="main">

      <nav className="dept-breadcrumb" aria-label="Breadcrumb">
        <button className="dept-breadcrumb__link" onClick={() => onNavigate('home')}>Home</button>
        <span className="dept-breadcrumb__sep">›</span>
        <button className="dept-breadcrumb__link" onClick={() => onNavigate('departments')}>Our Departments</button>
        <span className="dept-breadcrumb__sep">›</span>
        <span className="dept-breadcrumb__current">{DEPT.name}</span>
      </nav>

      <section className="dept-hero" aria-label={DEPT.nameFull}>
        <div className="dept-hero__left">
          <span className="dept-hero__tag">{DEPT.tag}</span>
          <h1 className="dept-hero__title">
            {DEPT.name}<span>Department</span>
          </h1>
          <div className="dept-hero__underline" />
          <p className="dept-hero__desc">{DEPT.desc}</p>
          <div className="dept-hero__actions">
            <button id="social-join-btn" className="dept-hero__btn dept-hero__btn--primary" disabled title="Coming soon">
              👤 Join This Department
            </button>
            <button id="social-support-btn" className="dept-hero__btn dept-hero__btn--secondary">
              🤝 Support This Department
            </button>
          </div>
        </div>
        <div className="dept-hero__right">
          <img src={heroImg} alt="Social Reform awareness campaign" className="dept-hero__img" />
        </div>
      </section>

      <div className="dept-content">
        <div className="dept-row">
          <div className="dept-card">
            <h2 className="dept-card__title"><span className="dept-card__icon">📖</span> About the Department</h2>
            <p className="dept-card__text">{DEPT.about}</p>
          </div>
          <div className="dept-card">
            <h2 className="dept-card__title"><span className="dept-card__icon">🎯</span> Mission & Objectives</h2>
            <ul className="dept-mission-list">
              {DEPT.mission.map((m, i) => <li key={i}>{m}</li>)}
            </ul>
          </div>
        </div>

        <div className="dept-row">
          <div className="dept-card">
            <h2 className="dept-card__title"><span className="dept-card__icon">👨‍💼</span> Department Head</h2>
            <div className="dept-head">
              <div className="dept-head__avatar" style={{ background: '#2563eb' }}>{DEPT.head.initials}</div>
              <div className="dept-head__info">
                <div className="dept-head__name">{DEPT.head.name}</div>
                <div className="dept-head__role">{DEPT.head.role}</div>
                <p className="dept-head__bio">{DEPT.head.bio}</p>
              </div>
            </div>
          </div>
          <div className="dept-card">
            <h2 className="dept-card__title"><span className="dept-card__icon">📊</span> Key Impact (2024-25)</h2>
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

        {/* <div className="dept-card">
          <h2 className="dept-card__title"><span className="dept-card__icon">👥</span> Team Members</h2>
          <div className="dept-team">
            {DEPT.team.map((m, i) => (
              <div key={i} className="dept-member">
                <div className="dept-member__avatar" style={{ background: avatarColors[i % avatarColors.length] }}>{m.initials}</div>
                <div className="dept-member__name">{m.name}</div>
                <div className="dept-member__role">{m.role}</div>
              </div>
            ))}
          </div>
        </div>  */}

        <div className="dept-row">
          <div className="dept-card">
            <h2 className="dept-card__title"><span className="dept-card__icon">🔍</span> What We Do</h2>
            <ul className="dept-focus-list">
              {DEPT.focus.map((f, i) => <li key={i}><span className="fi">{f.icon}</span>{f.text}</li>)}
            </ul>
          </div>
          <div className="dept-card">
            <h2 className="dept-card__title"><span className="dept-card__icon">🚀</span> Upcoming Initiatives</h2>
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

        <div className="dept-card dept-gallery-section">
          <div className="dept-gallery-header">
            <h2><span>📷</span> Recent Activities & Glimpses</h2>
            <button className="dept-gallery-link">View All Photos →</button>
          </div>
          <div className="dept-gallery">
            {DEPT.gallery.map((g, i) => (
              <div key={i} className="dept-gallery__item">
                <div className="dept-gallery__placeholder"><span>{g.icon}</span><span>{g.label}</span></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="dept-cta-banner">
        <div className="dept-cta-banner__left">
          <div className="dept-cta-banner__icon">⚖️</div>
          <div className="dept-cta-banner__text">
            <h3>{DEPT.ctaBanner}</h3>
            <p>{DEPT.ctaSub}</p>
          </div>
        </div>
        <div className="dept-cta-banner__actions">
          <button id="social-cta-join" className="dept-hero__btn dept-hero__btn--primary" disabled title="Coming soon">👤 Join This Department</button>
          <button id="social-cta-support" className="dept-hero__btn dept-hero__btn--secondary" disabled title="Coming soon">🤝 Support This Department</button>
        </div>
      </div>

      <DeptFooter onNavigate={onNavigate} />
    </main>
  );
}
