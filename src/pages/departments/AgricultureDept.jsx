import React from 'react';
import '../../styles/departments/department.css';
import heroImg from '../../assets/images/departments/agriculture/hero.jpg';

const DEPT = {
  name: 'Agriculture Development',
  nameFull: 'Agriculture Development Department',
  tag: '🌾 Krishi Vikas',
  desc: 'Our Agriculture Development Department empowers farmers with modern techniques, training, market access and financial support to increase their income and ensure food security.',
  about: 'The Agriculture Development Department of Divyayatra Social Foundation is committed to empowering farmers through knowledge, innovation, and sustainable agricultural practices. We believe that agriculture is the backbone of our nation, and the prosperity of farmers is essential for the country overall development.Our department works to promote modern farming techniques, sustainable agriculture, water conservation, organic farming, soil health awareness, crop management, agricultural education, and farmer capacity-building programs. We also encourage the adoption of new technologies, government welfare schemes, and climate-resilient farming practices to improve productivity and strengthen rural livelihoods.Our vision is to build a self-reliant, prosperous, and sustainable agricultural community where every farmer has access to knowledge, resources, and opportunities for growth. Through awareness, training, and community participation, we aim to contribute to a stronger agricultural sector and a better future for rural India.',
  ctaBanner: 'A prosperous farmer means a prosperous nation.',
  ctaSub: 'Join our mission or support our agriculture development initiatives.',
  //initial will be used in later when the position will be decided
  head: { name: '', role: '', initials: '', bio: 'With deep roots in rural farming communities, Mr. Ram Prasad Yadav leads our agriculture department with a passion for farmer welfare and sustainable development.' },

  mission: [
    'To improve the income and livelihood of small and marginal farmers.',
    'To promote modern and sustainable farming techniques.',
    'To provide training on organic farming and soil health management.',
    'To help farmers access markets and get fair prices for their produce.',
    'To support farmers with seeds, tools and financial guidance.',
  ],
  stats: [
    { icon: '👨‍🌾', number: '0', label: 'Farmers Helped' },
    { icon: '🏘️', number: '0', label: 'Villages Covered' },
    { icon: '📚', number: '0', label: 'Training Programs' },
    { icon: '🌱', number: '0', label: 'Crop Varieties Promoted' },
    { icon: '💰', number: '0', label: 'Avg Income Increase' },
  ],
  team: [
    { name: 'Geeta Devi', role: 'Agriculture Coordinator', initials: 'GD' },
    { name: 'Amit Kumar', role: 'Field Officer', initials: 'AK' },
    { name: 'Pooja Yadav', role: 'Soil Health Expert', initials: 'PY' },
    { name: 'Rahul Singh', role: 'Irrigation Specialist', initials: 'RS' },
    { name: 'Neha Maurya', role: 'Market Linkage Officer', initials: 'NM' },
    { name: 'Vikash Patel', role: 'Data & Support', initials: 'VP' },
  ],
  focus: [
    { icon: '🌱', text: 'Modern and organic farming technique training' },
    { icon: '💧', text: 'Drip irrigation and water-efficient farming' },
    { icon: '🌾', text: 'Crop diversification and variety improvement' },
    { icon: '🏪', text: 'Market linkage and fair price access for farmers' },
    { icon: '🌿', text: 'Soil health management and composting' },
    { icon: '💰', text: 'Financial literacy and government scheme awareness' },
  ],
  initiatives: [
    { icon: '🌱', name: 'Organic Farming Training', desc: 'Teaching chemical-free farming for healthier crops and soil.' },
    { icon: '💧', name: 'Drip Irrigation Program', desc: 'Installing water-saving irrigation systems for small farms.' },
    { icon: '🏪', name: 'Kisan Mela (Farmer Fair)', desc: 'Annual fair connecting farmers with buyers and experts.' },
    { icon: '🌾', name: 'Market Linkage Program', desc: 'Helping farmers sell directly to markets at better prices.' },
    { icon: '📚', name: 'Soil Health Awareness Camp', desc: 'Testing and improving soil quality for better crop yields.' },
  ],
  gallery: [
    { icon: '🌾', label: 'Kisan Training' },
    { icon: '💧', label: 'Irrigation Camp' },
    { icon: '🏪', label: 'Kisan Mela' },
    { icon: '🌱', label: 'Organic Farm' },
    { icon: '👨‍🌾', label: 'Farmer Meet' },
  ],
};

const avatarColors = ['#d97706', '#F07420', '#16a34a', '#2563eb', '#7c3aed', '#e91e8c'];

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
          <div className="dept-footer__contact-item"><span>✉️</span><span>
            divyayatrasocial@gmail.com</span></div>
          <div className="dept-footer__contact-item"><span>📍</span><span>Daniyalpur - Bhawanipur Rd, Shivpur,Varanasi,Uttar Pradesh 221003,India</span></div>
          <div className="dept-footer__contact-item"><span>🕐</span><span>Mon - sun: open 24 hours</span></div>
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

export default function AgricultureDept({ onNavigate }) {
  return (
    <main className="dept-page dept--agriculture" role="main">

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
          <h1 className="dept-hero__title">{DEPT.name}<span>Department</span></h1>
          <div className="dept-hero__underline" />
          <p className="dept-hero__desc">{DEPT.desc}</p>
          <div className="dept-hero__actions">
            <button id="agri-join-btn" className="dept-hero__btn dept-hero__btn--primary" disabled title="Coming soon">👤 Join This Department</button>
            <button id="agri-support-btn" className="dept-hero__btn dept-hero__btn--secondary">🤝 Support This Department</button>
          </div>
        </div>
        <div className="dept-hero__right">
          <img src={heroImg} alt="Agriculture — farmers receiving training in fields" className="dept-hero__img" />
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
            <h2 className="dept-card__title"><span className="dept-card__icon">👨‍🌾</span> Department Head</h2>
            <div className="dept-head">
              <div className="dept-head__avatar" style={{ background: '#d97706' }}>{DEPT.head.initials}</div>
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
        </div> */}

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
          <div className="dept-cta-banner__icon">🌾</div>
          <div className="dept-cta-banner__text">
            <h3>{DEPT.ctaBanner}</h3>
            <p>{DEPT.ctaSub}</p>
          </div>
        </div>
        <div className="dept-cta-banner__actions">
          <button id="agri-cta-join" className="dept-hero__btn dept-hero__btn--primary" disabled title="Coming soon">👤 Join This Department</button>
          <button id="agri-cta-support" className="dept-hero__btn dept-hero__btn--secondary" disabled title="Coming soon">🤝 Support This Department</button>
        </div>
      </div>

      <DeptFooter onNavigate={onNavigate} />
    </main>
  );
}
