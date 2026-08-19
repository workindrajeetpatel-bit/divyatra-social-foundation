import React from 'react';
import '../../styles/departments/department.css';
import heroImg from '../../assets/images/departments/education/hero.jpg';

const DEPT = {
  name: 'Education',
  nameFull: 'Education Department',
  tag: '🎓 Shiksha Vibhag',
  desc: 'Our Education Department works tirelessly to ensure every child gets access to quality education, regardless of their economic background, through scholarships, coaching, and digital learning.',
  about: 'The Education Department of Divyayatra Social Foundation is committed to ensuring that every child, youth, and adult has access to quality education and equal opportunities for learning. We believe that education is the foundation of personal growth, social progress, and national development.Our department focuses on educational support, career guidance, scholarships, digital literacy, skill development, personality development, competitive exam preparation, and awareness programs. We work to empower students with knowledge, confidence, and practical skills so they can build a brighter future and contribute positively to society. Through community participation and innovative learning initiatives, we strive to create an educated, skilled, and responsible generation that can lead India towards sustainable development.',
  ctaBanner: 'Education is the most powerful weapon to change the world.',
  ctaSub: 'Join our mission or support our education initiatives.',

  //initial will be used in later when the position will be decided
  head: { name: '', role: '', initials: '', bio: 'With a passion for creating equal educational opportunities for all, Mr. Rajesh Kumar spearheads our education department with vision and dedication.' },
  mission: [
    'To provide quality education to underprivileged children and youth.',
    'To offer scholarships and financial support for deserving students.',
    'To promote digital literacy and modern learning methods.',
    'To build community libraries and reading centers in villages.',
    'To bridge the educational gap between urban and rural communities.',
  ],
  stats: [
    { icon: '👦', number: '0', label: 'Students Educated' },
    { icon: '🏆', number: '0', label: 'Scholarships Given' },
    { icon: '🏫', number: '0', label: 'Schools Covered' },
    { icon: '👩‍🏫', number: '0', label: 'Teachers Trained' },
    { icon: '💻', number: '0', label: 'Digital Centers' },
  ],
  team: [
    { name: 'Priya Sharma', role: 'Education Coordinator', initials: 'PS' },
    { name: 'Amit Kumar', role: 'Field Officer', initials: 'AK' },
    { name: 'Pooja Yadav', role: 'Teacher Trainer', initials: 'PY' },
    { name: 'Rahul Singh', role: 'Digital Educator', initials: 'RS' },
    { name: 'Neha Maurya', role: 'Scholarship Lead', initials: 'NM' },
    { name: 'Vikash Patel', role: 'Library Manager', initials: 'VP' },
  ],
  focus: [
    { icon: '📚', text: 'Free coaching and tutoring for rural students' },
    { icon: '🏆', text: 'Merit-based scholarships for higher education' },
    { icon: '💻', text: 'Digital literacy and computer education programs' },
    { icon: '📖', text: 'Community library and reading room setup' },
    { icon: '🌐', text: 'E-learning and online education support' },
    { icon: '🎓', text: 'Career counseling and higher education guidance' },
  ],
  initiatives: [
    { icon: '📚', name: 'Free Coaching Center', desc: 'Daily coaching for competitive exams and school subjects.' },
    { icon: '💻', name: 'Digital Literacy Program', desc: 'Teaching basic computer skills to rural youth and women.' },
    { icon: '📖', name: 'Gram Pustakalaya (Village Library)', desc: 'Setting up libraries in villages with books and study material.' },
    { icon: '🏆', name: 'Medhavi Chatra Scholarship Drive', desc: 'Annual scholarships for bright students from poor families.' },
    { icon: '🎓', name: 'Career Guidance Camp', desc: 'Expert sessions on career options, exams and higher education.' },
  ],
  gallery: [
    { icon: '📚', label: 'Coaching Class' },
    { icon: '💻', label: 'Digital Camp' },
    { icon: '📖', label: 'Library' },
    { icon: '🏆', label: 'Scholarship Day' },
    { icon: '🎓', label: 'Career Camp' },
  ],
};

const avatarColors = ['#7c3aed', '#F07420', '#16a34a', '#2563eb', '#e91e8c', '#d97706'];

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

export default function EducationDept({ onNavigate }) {
  return (
    <main className="dept-page dept--education" role="main">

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
            <button id="edu-join-btn" className="dept-hero__btn dept-hero__btn--primary" disabled title="Coming soon">👤 Join This Department</button>
            <button id="edu-support-btn" className="dept-hero__btn dept-hero__btn--secondary">🤝 Support This Department</button>
          </div>
        </div>
        <div className="dept-hero__right">
          <img src={heroImg} alt="Education — students learning in classroom" className="dept-hero__img" />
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
              <div className="dept-head__avatar" style={{ background: '#7c3aed' }}>{DEPT.head.initials}</div>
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
          <div className="dept-cta-banner__icon">🎓</div>
          <div className="dept-cta-banner__text">
            <h3>{DEPT.ctaBanner}</h3>
            <p>{DEPT.ctaSub}</p>
          </div>
        </div>
        <div className="dept-cta-banner__actions">
          <button id="edu-cta-join" className="dept-hero__btn dept-hero__btn--primary" disabled title="Coming soon">👤 Join This Department</button>
          <button id="edu-cta-support" className="dept-hero__btn dept-hero__btn--secondary" disabled title="Coming soon">🤝 Support This Department</button>
        </div>
      </div>

      <DeptFooter onNavigate={onNavigate} />
    </main>
  );
}
