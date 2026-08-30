import React, { forwardRef } from 'react';
import QRCode from 'react-qr-code';
import logoImg from '../assets/images/logo.png';
import { toWords } from '../utils/amountToWords';
import '../styles/receipt.css';

/**
 * MemberCard — Executive Official Membership Card & Receipt.
 * High resolution design captured by html2canvas for PDF download.
 */
const MemberCard = forwardRef(function MemberCard({ data }, ref) {
  if (!data) return null;
  const {
    membershipId   = 'DYSF-2026-000001',
    receiptNumber  = 'DYSF-MEM-2026-000001',
    receiptDate,
    name,
    fatherName,
    dob,
    mobile,
    address,
    vidhanSabha,
    state,
    district,
    department,
    photo,           // base64 image or null
    amount           = 49,
    transactionId,
    membershipStart,
    membershipEnd,
    position         = 'Active Member',
  } = data;

  const verifyUrl = `https://divyayatrasocialfoundation.in/verify/${receiptNumber}`;

  return (
    <div className="receipt-wrapper" ref={ref}>

      {/* ── Top Header ── */}
      <div className="receipt-header">
        {/* Left: Foundation Logo */}
        <div className="receipt-header__brand">
          <img src={logoImg} alt="Divyayatra Foundation Logo" className="receipt-logo-img" />
          <div className="receipt-brand-text">
            <div className="receipt-brand-name">DIVYAYATRA</div>
            <div className="receipt-brand-sub">— SOCIAL FOUNDATION —</div>
          </div>
        </div>

        {/* Center: Org Title & Registration details */}
        <div className="receipt-header__org">
          <h1 className="receipt-org-name">DIVYAYATRA SOCIAL FOUNDATION</h1>
          <div className="receipt-org-sub">REGISTERED UNDER SECTION 8 OF THE COMPANIES ACT, 2013</div>
          <div className="receipt-org-tagline">CIN: U88900UP2024NPL210123 • VARANASI, UTTAR PRADESH • GOVT. REGISTERED NGO</div>
        </div>

        {/* Right: Receipt Meta */}
        <div className="receipt-header__meta">
          <div className="receipt-meta-block">
            <div className="receipt-meta-item">
              <span className="receipt-meta-label">Receipt No.</span>
              <span className="receipt-meta-value">{receiptNumber}</span>
            </div>
            <div className="receipt-meta-item">
              <span className="receipt-meta-label">Receipt Date</span>
              <span className="receipt-meta-value receipt-meta-value--date">{receiptDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Banner Ribbon ── */}
      <div className="receipt-banner">
        <div className="receipt-banner-title">OFFICIAL MEMBERSHIP CARD & RECEIPT</div>
        <div className="receipt-banner-validity">
          VALIDITY: {membershipStart}  TO  {membershipEnd}
        </div>
      </div>

      {/* ── Body Sections ── */}
      <div className="receipt-body">

        {/* Left Column: Member Profile */}
        <div className="receipt-body__left">
          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">👤</div>
            <span className="receipt-field__label">Member Name</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value"><strong>{name}</strong></span>
          </div>

          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">🪪</div>
            <span className="receipt-field__label">Membership ID</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value">
              <span className="pill-badge pill-badge--navy">{membershipId}</span>
            </span>
          </div>

          {fatherName && (
            <div className="receipt-field">
              <div className="receipt-field__icon-wrap">👨</div>
              <span className="receipt-field__label">Father's Name</span>
              <span className="receipt-field__sep">:</span>
              <span className="receipt-field__value">{fatherName}</span>
            </div>
          )}

          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">📍</div>
            <span className="receipt-field__label">District / State</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value">{district}, {state}</span>
          </div>

          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">🏠</div>
            <span className="receipt-field__label">Address</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value" style={{ fontSize: 10.5 }}>{address}</span>
          </div>

          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">📞</div>
            <span className="receipt-field__label">Mobile Number</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value">{mobile}</span>
          </div>

          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">🏛️</div>
            <span className="receipt-field__label">Department</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value">
              <span className="pill-badge pill-badge--saffron">{department}</span>
            </span>
          </div>
        </div>

        {/* Right Column: Payment & Membership Details */}
        <div className="receipt-body__right">
          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">₹</div>
            <span className="receipt-field__label">Membership Fee</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value">
              <strong style={{ fontSize: 12, color: '#c2410c' }}>₹ {Number(amount).toLocaleString('en-IN')}/-</strong>
              <small>({toWords(amount)})</small>
            </span>
          </div>

          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">💳</div>
            <span className="receipt-field__label">Payment Mode</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value">Online (Razorpay)</span>
          </div>

          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">🔢</div>
            <span className="receipt-field__label">Transaction ID</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value" style={{ fontFamily: 'monospace', fontSize: 10 }}>{transactionId}</span>
          </div>

          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">📅</div>
            <span className="receipt-field__label">Membership Start</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value">{membershipStart}</span>
          </div>

          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">📅</div>
            <span className="receipt-field__label">Membership End</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value">{membershipEnd}</span>
          </div>

          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">👑</div>
            <span className="receipt-field__label">Position Status</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value">
              <span className="pill-badge pill-badge--green">✓ {position}</span>
            </span>
          </div>
        </div>

        {/* Photo, Digital Seal & Signature Panel */}
        <div className="receipt-body__panel">
          {/* Member Photo Frame */}
          <div className="member-photo-frame">
            {photo ? (
              <img src={photo} alt={name} />
            ) : (
              <div className="member-photo-empty">
                <svg viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
                <span>MEMBER PHOTO</span>
              </div>
            )}
          </div>

          {/* Certification Text Box */}
          <div className="member-cert-box">
            This is to certify that the above mentioned person is registered as an <strong>Active Member</strong> of <strong>Divyayatra Social Foundation.</strong>
          </div>

          {/* Official Verification Seal Stamp */}
          <div className="official-seal-graphic">
            <div className="official-seal-inner">
              <span>DIVYAYATRA</span>
              <strong>SEAL</strong>
              <span>VERIFIED</span>
            </div>
          </div>

          {/* Signature Block */}
          <div className="receipt-signature">
            <div className="receipt-signature-script">Sandeep Patel</div>
            <div className="receipt-signatory-name">Sandeep Patel</div>
            <div className="receipt-signatory-role">Director & Founder</div>
            <div className="receipt-signatory-org">Divyayatra Social Foundation</div>
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <div className="receipt-footer">
        <div className="receipt-footer__section">
          <div className="receipt-footer__title">📍 Registered Office Address</div>
          Daniyalpur, Shivpur, Varanasi,<br />
          Uttar Pradesh - 221104, India
        </div>

        <div className="receipt-footer__section">
          <div className="receipt-footer__title">📞 Contact & Website</div>
          <span>Phone: +91 9026491229</span><br />
          <span>Email: divyayatrasocial@gmail.com</span><br />
          <span>Web: www.divyayatrasocialfoundation.in</span>
        </div>

        <div className="receipt-footer__section">
          <div className="receipt-footer__title">🏛️ Statutory Governance</div>
          Section 8 of Companies Act, 2013<br />
          CIN: U88900UP2024NPL210123
        </div>

        <div className="receipt-footer__badges">
          <div className="receipt-badge-circle"><span>✓</span>12A<br />Registered</div>
          <div className="receipt-badge-circle"><span>✓</span>80G<br />Registered</div>
          <div className="receipt-badge-circle"><span>✓</span>NGO<br />DARPAN</div>
        </div>
      </div>

      <div className="receipt-note-strip">
        This is an official computer-generated membership card and receipt. Valid for 1 year from date of issue.
      </div>
      <div className="receipt-tagline-strip">
        EMPOWERING LIVES • UPLIFTING COMMUNITIES • BUILDING A BETTER TOMORROW
      </div>
    </div>
  );
});

export default MemberCard;
