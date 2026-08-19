import React from 'react';
import '../../styles/departments/department.css';
import heroImg from '../../assets/images/departments/health/hero.jpg';

const DEPT = {
  name: 'Health',
  nameFull: 'Health Department',
  tag: '🏥 Swasthya Vibhag',
  desc: 'Our Health Department is committed to providing free and quality healthcare to rural communities through medical camps, awareness drives and preventive health programs.',
  about: 'The Health Department of Divyayatra Social Foundation is committed to promoting accessible, affordable, and quality healthcare for every individual. We believe that good health is the foundation of a strong, productive, and prosperous society.Our department works to improve public health through health awareness campaigns, free medical camps, preventive healthcare programs, blood donation drives, nutrition awareness, maternal and child health initiatives, mental health awareness, and community wellness activities. We collaborate with healthcare professionals, volunteers, and local communities to encourage healthy lifestyles and ensure that essential health information and services reach those who need them most.Our vision is to build a healthier society where every person has the opportunity to live a safe, healthy, and dignified life. Through education, awareness, and community participation, we strive to create lasting improvements in public health and well-being',
  ctaBanner: 'A healthy community is a strong community.',
  ctaSub: 'Join our mission or support our health initiatives.',

  //initial will be used in later when the position will be decided
  head: { name: '', role: '', initials: '', bio: 'Dr. Sunita Sharma leads our health department with over 15 years of medical experience, dedicated to bringing quality healthcare to every doorstep in rural Varanasi.' },
  mission: [
    'To provide free healthcare access to underprivileged rural communities.',
    'To promote preventive health and hygiene awareness.',
    'To improve mother and child health outcomes in rural areas.',
    'To spread awareness about nutrition, sanitation and mental health.',
    'To build a network of community health volunteers across villages.',
  ],
  stats: [
    { icon: '🏥', number: '0', label: 'People Treated' },
    { icon: '⛺', number: '0', label: 'Health Camps Held' },
    { icon: '🏘️', number: '0', label: 'Villages Covered' },
    { icon: '💊', number: '0', label: 'Medicines Distributed' },
    { icon: '🩸', number: '0', label: 'Blood Donation Drives' },
  ],
  team: [
    { name: 'Dr. Anita Singh', role: 'Medical Officer', initials: 'AS' },
    { name: 'Rahul Gupta', role: 'Health Coordinator', initials: 'RG' },
    { name: 'Pooja Yadav', role: 'Nurse & Counselor', initials: 'PY' },
    { name: 'Amit Kumar', role: 'Field Supervisor', initials: 'AK' },
    { name: 'Neha Maurya', role: 'Nutrition Educator', initials: 'NM' },
    { name: 'Vikash Patel', role: 'Data & Support', initials: 'VP' },
  ],
  focus: [
    { icon: '⛺', text: 'Free medical camps and check-up drives' },
    { icon: '👶', text: 'Mother and child health programs' },
    { icon: '🥗', text: 'Nutrition and diet awareness' },
    { icon: '🧼', text: 'Sanitation and hygiene promotion' },
    { icon: '🩸', text: 'Blood donation and eye donation camps' },
    { icon: '🧠', text: 'Mental health awareness and counseling' },
  ],
  initiatives: [
    { icon: '⛺', name: 'Nishulk Swasthya Shivir', desc: 'Free medical check-up camps across rural Varanasi villages.' },
    { icon: '🩸', name: 'Blood Donation Drive', desc: 'Regular blood donation camps to support blood banks.' },
    { icon: '👶', name: 'Mata-Shishu Swasthya Abhiyan', desc: 'Mother and child health monitoring and nutrition programs.' },
    { icon: '🧠', name: 'Mental Health Awareness Camp', desc: 'Counseling and awareness sessions on mental wellness.' },
    { icon: '💊', name: 'Free Medicine Distribution', desc: 'Providing essential medicines to families below poverty line.' },
  ],
  gallery: [
    { icon: '⛺', label: 'Health Camp' },
    { icon: '🩸', label: 'Blood Donation' },
    { icon: '💊', label: 'Medicine Camp' },
    { icon: '👶', label: 'Child Health' },
    { icon: '🧠', label: 'Mental Health' },
  ],
};

const avatarColors = ['#dc2626', '#F07420', '#16a34a', '#7c3aed', '#2563eb', '#d97706'];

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

export default function HealthDept({ onNavigate }) {
  return (
    <main className="dept-page dept--health" role="main">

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
            <button id="health-join-btn" className="dept-hero__btn dept-hero__btn--primary" disabled title="Coming soon">👤 Join This Department</button>
            <button id="health-support-btn" className="dept-hero__btn dept-hero__btn--secondary">🤝 Support This Department</button>
          </div>
        </div>
        <div className="dept-hero__right">
          <img src={heroImg} alt="Health — free medical camp in rural India" className="dept-hero__img" />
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
            <h2 className="dept-card__title"><span className="dept-card__icon">👩‍⚕️</span> Department Head</h2>
            <div className="dept-head">
              <div className="dept-head__avatar" style={{ background: '#dc2626' }}>{DEPT.head.initials}</div>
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
          <div className="dept-cta-banner__icon">🏥</div>
          <div className="dept-cta-banner__text">
            <h3>{DEPT.ctaBanner}</h3>
            <p>{DEPT.ctaSub}</p>
          </div>
        </div>
        <div className="dept-cta-banner__actions">
          <button id="health-cta-join" className="dept-hero__btn dept-hero__btn--primary" disabled title="Coming soon">👤 Join This Department</button>
          <button id="health-cta-support" className="dept-hero__btn dept-hero__btn--secondary" disabled title="Coming soon">🤝 Support This Department</button>
        </div>
      </div>

      <DeptFooter onNavigate={onNavigate} />
    </main>
  );
}
