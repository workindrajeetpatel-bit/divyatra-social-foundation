import React from 'react';
import { FaFacebookF, FaInstagram, FaTelegram, FaWhatsapp, FaXTwitter } from 'react-icons/fa6';
import logoImg from '../assets/images/logo.png';
import '../styles/footer.css';

const DEPT_LINKS = [
  { label: 'Education', id: 'dept-education' },
  { label: 'Health', id: 'dept-health' },
  { label: 'Environment', id: 'dept-environment' },
  { label: 'Agriculture Development', id: 'dept-agriculture-development' },
  { label: 'Social Reform', id: 'dept-social-reform' },
  { label: 'Women Empowerment', id: 'dept-women-empowerment' },
];



export default function SiteFooter({ onNavigate }) {
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="site-footer__top">
        <div className="site-footer__grid">

          {/* Brand */}
          <div className="site-footer__brand">
            <div className="site-footer__logo-row">
              <img src={logoImg} alt="Divyayatra Social Foundation" className="site-footer__logo" />
              <div>
                <h3 className="site-footer__org-name">DIVYAYATRA</h3>
                <p className="site-footer__org-sub">SOCIAL FOUNDATION</p>
              </div>
            </div>
            <p className="site-footer__brand-desc">
              Working for the upliftment of society through education, health,
              environment, agriculture, social reform and women empowerment.
            </p>
            <div className="site-footer__socials">
              {[
                { label: 'Facebook', icon: <FaFacebookF />, href: 'https://www.facebook.com/divyayatrasocialfoundation'  /* TODO: update with real URL */ },
                { label: 'Instagram', icon: <FaInstagram />, href: 'https://www.instagram.com/divyayatrasocialfoundation' /* TODO: update with real URL */ },
                { label: 'Telegram', icon: <FaTelegram />, href: 'https://t.me/divyayatrasocialfoundation1'                    /* TODO: replace 'divyayatrafoundation' with your Telegram channel username */ },
                { label: 'WhatsApp', icon: <FaWhatsapp />, href: 'https://whatsapp.com/channel/0029VbDSJhd7T8bQf5WI2v14'        /* TODO: replace 'CHANNEL_ID_HERE' with your WhatsApp channel ID */ },
                { label: 'Twitter', icon: <FaXTwitter />, href: 'https://x.com/divyayatrasf'            /* TODO: update with real URL */ },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__social"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>


          {/* Departments */}
          <div className="site-footer__col">
            <h4 className="site-footer__col-heading">Our Departments</h4>
            <ul className="site-footer__links">
              {DEPT_LINKS.map((d) => (
                <li key={d.id}>
                  <button onClick={() => onNavigate(d.id)}>{d.label}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="site-footer__col">
            <h4 className="site-footer__col-heading">Contact Us</h4>
            <ul className="site-footer__contact">
              <li>
                <span className="site-footer__contact-icon">📞</span>
                <span>+91 9026491229</span>
              </li>
              <li>
                <span className="site-footer__contact-icon">✉️</span>
                <span>divyayatrasocial@gmail.com</span>
              </li>
              <li>
                <span className="site-footer__contact-icon">📍</span>
                <span>Daniyalpur - Bhawanipur Rd, Shivpur,Varanasi,Uttar Pradesh 221003,India</span>
              </li>
              <li>
                <span className="site-footer__contact-icon">🕐</span>
                <span>Mon - sun: open 24 hours</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Divyayatra Social Foundation. All Rights Reserved.</span>
        <div className="site-footer__bottom-links">
          <button>Privacy Policy</button>
          <button>Terms &amp; Conditions</button>
        </div>
      </div>
    </footer>
  );
}
