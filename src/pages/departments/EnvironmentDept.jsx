import React from 'react';
import '../../styles/departments/department.css';
import heroImg from '../../assets/images/departments/environment/hero.jpg';

const DEPT = {
  name: 'Environment ',
  nameFull: 'Environment  Department',
  tag: '🌿 Paryavaran Raksha',
  desc: 'Our Environment Protection Department is committed to creating a clean, green and sustainable environment for present and future generations through awareness, action and collaboration.',
  about: 'The Environment Department of Divyayatra Social Foundation is dedicated to protecting nature, conserving natural resources, and promoting sustainable development. We believe that a clean and healthy environment is essential for the well-being of present and future generations.Our department works to raise awareness about environmental conservation through tree plantation drives, cleanliness campaigns, water conservation, waste management, biodiversity protection, climate awareness programs, and community participation. We encourage individuals, schools, institutions, and local communities to take collective responsibility for preserving the environment.Our vision is to build a greener, cleaner, and more sustainable future where people live in harmony with nature. Through education, public participation, and innovative environmental initiatives, we aim to inspire positive action and create lasting environmental impact.',
  ctaBanner: "Let's work together for a cleaner, greener and better tomorrow.",
  ctaSub: 'Join our mission or support our environment initiatives.',

  //initial will be used in later when the position will be decided
  head: { name: '', role: '', initials: '', bio: "With a vision to make our environment clean, green and sustainable, Mr. Sandeep Patel leads our environment initiatives with dedication and commitment." },
  mission: [
    'To protect and conserve the environment and natural resources.',
    'To promote tree plantation and increase green cover.',
    'To spread awareness about pollution control and waste management.',
    'To conserve water and promote sustainable living.',
    'To create a cleaner, greener and healthier environment for all.',
  ],
  stats: [
    { icon: '🌳', number: '0', label: 'Trees Planted' },
    { icon: '🧹', number: '0', label: 'Cleanliness Drives' },
    { icon: '♻️', number: '0', label: 'Waste Management Programs' },
    { icon: '💧', number: '0', label: 'Water Conservation Activities' },
  ],
  team: [
    { name: 'Geeta Devi', role: 'Coordinator', initials: 'GD' },
    { name: 'Amit Kumar', role: 'Field Supervisor', initials: 'AK' },
    { name: 'Pooja Yadav', role: 'Environment Educator', initials: 'PY' },
    { name: 'Rahul Singh', role: 'Program Officer', initials: 'RS' },
    { name: 'Neha Maurya', role: 'Volunteer Lead', initials: 'NM' },
    { name: 'Vikash Patel', role: 'Data & Support', initials: 'VP' },
  ],
  focus: [
    { icon: '🌳', text: 'Tree plantation and green cover promotion' },
    { icon: '🧹', text: 'Cleanliness drives and pollution awareness' },
    { icon: '♻️', text: 'Waste segregation and recycling awareness' },
    { icon: '💧', text: 'Water conservation and rainwater harvesting' },
    { icon: '🛍️', text: 'Plastic reduction and eco-friendly campaigns' },
    { icon: '📚', text: 'Environmental education and awareness programs' },
  ],
  initiatives: [
    { icon: '🌳', name: 'Mega Plantation Drive', desc: 'Planting thousands of trees across villages and urban areas.' },
    { icon: '🧹', name: 'Clean & Green Campaign', desc: 'Organising cleanliness drives in public places and streets.' },
    { icon: '🛍️', name: 'Plastic Free Awareness Program', desc: 'Promoting alternatives to plastic and reducing plastic use.' },
    { icon: '💧', name: 'Water Conservation Program', desc: 'Workshops and activities on saving every drop of water.' },
  ],
  gallery: [
    { icon: '🌳', label: 'Plantation Drive' },
    { icon: '🧹', label: 'Clean Drive' },
    { icon: '♻️', label: 'Recycling Camp' },
    { icon: '💧', label: 'Water Save' },
    { icon: '🌍', label: 'Earth Day' },
  ],
};

const avatarColors = ['#16a34a', '#F07420', '#2563eb', '#7c3aed', '#d97706', '#e91e8c'];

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
          <div className="dept-footer__contact-item"><span>📍</span><span>
            Daniyalpur - Bhawanipur Rd, Shivpur,Varanasi,Uttar Pradesh 221003,India</span></div>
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

export default function EnvironmentDept({ onNavigate }) {
  return (
    <main className="dept-page dept--environment" role="main">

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
            <button id="env-join-btn" className="dept-hero__btn dept-hero__btn--primary" disabled title="Coming soon">👤 Join This Department</button>
            <button id="env-support-btn" className="dept-hero__btn dept-hero__btn--secondary">🤝 Support This Department</button>
          </div>
        </div>
        <div className="dept-hero__right">
          <img src={heroImg} alt="Environment protection — tree planting volunteers" className="dept-hero__img" />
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
              <div className="dept-head__avatar" style={{ background: '#16a34a' }}>{DEPT.head.initials}</div>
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

        {/*}  <div className="dept-card">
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
          <div className="dept-cta-banner__icon">🌍</div>
          <div className="dept-cta-banner__text">
            <h3>{DEPT.ctaBanner}</h3>
            <p>{DEPT.ctaSub}</p>
          </div>
        </div>
        <div className="dept-cta-banner__actions">
          <button id="env-cta-join" className="dept-hero__btn dept-hero__btn--primary" disabled title="Coming soon">👤 Join This Department</button>
          <button id="env-cta-support" className="dept-hero__btn dept-hero__btn--secondary" disabled title="Coming soon">🤝 Support This Department</button>
        </div>
      </div>

      <DeptFooter onNavigate={onNavigate} />
    </main>
  );
}
