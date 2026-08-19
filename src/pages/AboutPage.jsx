import React from 'react';
import SiteFooter from '../components/SiteFooter';
import directorimg from '../assets/images/director&president.jpeg';
import technicalhead from '../assets/images/technicalhead.jpeg';
import director from '../assets/images/director.jpeg';

const team = [
  { name: 'Sandeep patel', role: 'Director & President', image: directorimg },
  { name: 'Geeta Devi', role: 'Director', initial: 'GD', image: director },
  { name: 'Indrajeet Patel', role: 'General secretary & Technical Head', image: technicalhead },
  /* { name: 'Smt. Kavita Mishra', role: 'Head – Education Wing', initial: 'KM' },*/
];

const values = [
  { icon: '🤝', title: 'Integrity', desc: 'We operate with full transparency and ethical accountability.' },
  { icon: '❤️', title: 'Compassion', desc: 'Every decision is driven by empathy for the communities we serve.' },
  { icon: '⚡', title: 'Impact', desc: 'We focus on measurable outcomes that create lasting change.' },
  { icon: '🛡️', title: 'Privacy', desc: 'Grievances are held in strict confidence — visible only to Directors.' },
];

export default function AboutPage({ onNavigate }) {
  return (
    <main className="about-page" role="main">
      {/* ── Hero ── */}
      <section className="about-hero" aria-label="About Divyayatra">
        <div className="about-hero__content">
          <div className="about-hero__badge">🌿 Our Story</div>
          <h1 className="about-hero__title">About Divyayatra<br />Social Foundation</h1>
          <p className="about-hero__desc">
            Founded in 2026, Divyayatra Social Foundation is a non-profit organisation
            committed to empowering rural communities across Varanasi district through
            education, healthcare, farmer welfare, and transparent governance.
          </p>
        </div>
        <div className="about-hero__shapes" aria-hidden="true">
          <div className="shape shape-a" />
          <div className="shape shape-b" />
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section className="about-mission" aria-label="Mission and vision">
        <div className="about-mission__card about-mission__card--mission">
          <div className="about-mission__icon" aria-hidden="true">🎯</div>
          <h2 className="about-mission__heading">Our Mission</h2>
          <p className="about-mission__text">
            To build self-reliant, informed and healthy communities by delivering
            targeted welfare programmes that address root causes of poverty and
            social inequity in rural Uttar Pradesh.
          </p>
        </div>
        <div className="about-mission__card about-mission__card--vision">
          <div className="about-mission__icon" aria-hidden="true">🔭</div>
          <h2 className="about-mission__heading">Our Vision</h2>
          <p className="about-mission__text">
            A society where every citizen — regardless of background — has equal access
            to education, healthcare, justice, and economic opportunity.
          </p>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="about-values" aria-label="Our values">
        <h2 className="section-title">Our Core Values</h2>
        <div className="about-values__grid">
          {values.map((v) => (
            <div key={v.title} className="value-card">
              <span className="value-card__icon" aria-hidden="true">{v.icon}</span>
              <h3 className="value-card__title">{v.title}</h3>
              <p className="value-card__desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Team ── */}
      <section className="about-team" aria-label="Leadership team">
        <h2 className="section-title">Our Leadership</h2>
        <p className="section-subtitle">
          Grievances submitted through our portal are reviewed exclusively by these directors
        </p>
        <div className="about-team__grid">
          {team.map((m) => (
            <div key={m.name} className="team-card">
              <div className="team-card__avatar" aria-hidden="true">
                {m.image
                  ? <img src={m.image} alt={m.name} className="team-card__photo" />
                  : <span>{m.initial}</span>
                }
              </div>
              <h3 className="team-card__name">{m.name}</h3>
              <p className="team-card__role">{m.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about-cta" aria-label="Get in touch">
        <div className="about-cta__box">
          <h2 className="about-cta__title">Ready to submit a grievance?</h2>
          <p className="about-cta__desc">
            Your concerns are safe with us. Only our directors can view what you share.
          </p>
          <button
            id="about-cta-btn"
            className="home-hero__btn home-hero__btn--primary"
            onClick={() => onNavigate('complaint')}
          >
            Submit Grievance
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </section>

      <SiteFooter onNavigate={onNavigate} />
    </main>
  );
}
