import React, { useRef, useState } from 'react';
import SiteFooter from '../components/SiteFooter';
import heroImg from '../assets/images/hero-india-unity.jpeg';

export default function HomePage({ onNavigate }) {
  const stats = [
    { number: 'Upto 100', label: 'Beneficiaries' },
    { number: 'Upto 10',     label: 'Villages Covered' },
    { number: 'Upto 500',    label: 'Volunteers' },
    { number: 'Upto 1 yrs',   label: 'Of Service' },
  ];

  const programs = [
    {
      icon: '📋',
      title: 'Grievance Redressal',
      desc: 'A confidential channel for citizens to submit complaints directly to Foundation Directors.',
      cta: 'Submit Grievance',
      page: 'complaint',
      accent: '#F07420',
      bg: 'rgba(240,116,32,0.08)',
    },
    {
      icon: '🎓',
      title: 'Education Support',
      desc: 'Scholarships, books and coaching for underprivileged students in rural Varanasi.',
      cta: 'Learn More',
      page: 'dept-education',
      accent: '#7c3aed',
      bg: 'rgba(124,58,237,0.08)',
    },
    {
      icon: '🏥',
      title: 'Health Camps',
      desc: 'Free medical check-ups, medicines and awareness drives for remote villages.',
      cta: 'Learn More',
      page: 'dept-health',
      accent: '#dc2626',
      bg: 'rgba(220,38,38,0.08)',
    },
    {
      icon: '🌾',
      title: 'Farmer Welfare',
      desc: 'Training, subsidised seeds and market linkage for small and marginal farmers.',
      cta: 'Learn More',
      page: 'dept-agriculture-development',
      accent: '#d97706',
      bg: 'rgba(217,119,6,0.08)',
    },
    {
      icon: '🌿',
      title: 'Environment Protection',
      desc: 'Tree plantation drives, cleanliness campaigns and water conservation programs for a greener future.',
      cta: 'Learn More',
      page: 'dept-environment',
      accent: '#16a34a',
      bg: 'rgba(22,163,74,0.08)',
    },
    {
      icon: '⚖️',
      title: 'Social Reform',
      desc: 'Campaigns against caste discrimination, dowry, child marriage and other social evils.',
      cta: 'Learn More',
      page: 'dept-social-reform',
      accent: '#2563eb',
      bg: 'rgba(37,99,235,0.08)',
    },
    {
      icon: '🌸',
      title: 'Women Empowerment',
      desc: 'Skill development, legal awareness and leadership training to make women self-reliant.',
      cta: 'Learn More',
      page: 'dept-women-empowerment',
      accent: '#e91e8c',
      bg: 'rgba(233,30,140,0.08)',
    },
  ];

  const carouselRef = useRef(null);
  const [canScrollLeft,  setCanScrollLeft]  = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateArrows = () => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  const CARD_GAP = 20;

  const scroll = (dir) => {
    const el = carouselRef.current;
    if (!el) return;
    // Card width = (visible width - 3 gaps) / 4
    const cardWidth = (el.clientWidth - 3 * CARD_GAP) / 4;
    el.scrollBy({ left: dir * (cardWidth + CARD_GAP), behavior: 'smooth' });
    setTimeout(updateArrows, 350);
  };

  return (
    <main className="home-page" role="main">
      {/* ── Hero ── */}
      <section
        className="home-hero"
        aria-label="Welcome to Divyayatra Social Foundation"
        style={{ backgroundImage: `linear-gradient(rgba(220, 95, 0, 0.78), rgba(200, 70, 0, 0.82)), url(${heroImg})` }}
      >
        <div className="home-hero__content">
          <div className="home-hero__badge">
            <span>⭐</span> Serving since 2026
          </div>
          <h1 className="home-hero__title">
            Empowering Communities,<br />
            <span className="home-hero__title-accent">Building Better Lives</span>
          </h1>
          <p className="home-hero__desc">
            Divyayatra Social Foundation works at the grassroots level to uplift
            underserved communities through education, health, and governance
            initiatives across Varanasi district.
          </p>
          <div className="home-hero__actions">
            <button
              id="home-cta-primary"
              className="home-hero__btn home-hero__btn--primary"
              onClick={() => onNavigate('complaint')}
            >
              Submit a Grievance
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
            <button
              id="home-cta-secondary"
              className="home-hero__btn home-hero__btn--secondary"
              onClick={() => onNavigate('about')}
            >
              About Us
            </button>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="home-stats" aria-label="Foundation statistics">
        {stats.map((s) => (
          <div key={s.label} className="home-stats__item">
            <span className="home-stats__number">{s.number}</span>
            <span className="home-stats__label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* ── Programs Carousel ── */}
      <section className="home-programs" aria-label="Our programs">
        <div className="home-programs__header">
          <h2 className="home-programs__title">What We Do</h2>
          <p className="home-programs__subtitle">
            Comprehensive welfare programs that touch every aspect of community life
          </p>
        </div>

        {/* Carousel wrapper */}
        <div className="home-carousel-wrapper">
          {/* Left arrow */}
          <button
            id="carousel-prev-btn"
            className={`home-carousel__arrow home-carousel__arrow--left${canScrollLeft ? '' : ' hidden'}`}
            onClick={() => scroll(-1)}
            aria-label="Scroll left"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Scrollable track */}
          <div
            className="home-programs__carousel"
            ref={carouselRef}
            onScroll={updateArrows}
            role="list"
          >
            {programs.map((p) => (
              <article
                key={p.title}
                className="program-card"
                role="listitem"
                style={{ '--card-accent': p.accent, '--card-bg': p.bg }}
              >
                <div className="program-card__icon-wrap" aria-hidden="true">
                  <span className="program-card__icon">{p.icon}</span>
                </div>
                <h3 className="program-card__title">{p.title}</h3>
                <p className="program-card__desc">{p.desc}</p>
                <button
                  id={`program-${p.title.toLowerCase().replace(/\s+/g, '-')}-btn`}
                  className="program-card__btn"
                  onClick={() => onNavigate(p.page)}
                >
                  {p.cta}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </article>
            ))}
          </div>

          {/* Right arrow */}
          <button
            id="carousel-next-btn"
            className={`home-carousel__arrow home-carousel__arrow--right${canScrollRight ? '' : ' hidden'}`}
            onClick={() => scroll(1)}
            aria-label="Scroll right"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Dot indicators */}
        <div className="home-carousel__dots" aria-hidden="true">
          {programs.map((p, i) => (
            <span key={i} className="home-carousel__dot" />
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="home-cta-banner" aria-label="Call to action">
        <div className="home-cta-banner__content">
          <h2 className="home-cta-banner__title">Have a Complaint or Grievance?</h2>
          <p className="home-cta-banner__desc">
            Your concern reaches only the Foundation Directors. Village or Vidhan Sabha
            heads cannot see your submission.
          </p>
          <button
            id="home-banner-cta"
            className="home-cta-banner__btn"
            onClick={() => onNavigate('complaint')}
          >
            Submit Grievance Safely
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <SiteFooter onNavigate={onNavigate} />
    </main>
  );
}
