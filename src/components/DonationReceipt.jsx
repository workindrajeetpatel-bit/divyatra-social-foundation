import React, { forwardRef } from 'react';
import QRCode from 'react-qr-code';
import logoImg from '../assets/images/logo.png';
import '../styles/receipt.css';

/**
 * DonationReceipt — Executive Official Donation Receipt.
 * High resolution design captured by html2canvas for PDF download.
 */
const DonationReceipt = forwardRef(function DonationReceipt({ data }, ref) {
  if (!data) return null;
  const {
    receiptNumber = 'DYSF-DON-2026-000001',
    receiptDate,
    donorName,
    amount,
    amountWords,
    purpose,
    transactionId,
    donationDate,
    pan,
    address,
    mobile,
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

        {/* Center: Org Title & Statutory Details */}
        <div className="receipt-header__org">
          <h1 className="receipt-org-name">DIVYAYATRA SOCIAL FOUNDATION</h1>
          <div className="receipt-org-sub">REGISTERED UNDER SECTION 8 OF THE COMPANIES ACT, 2013</div>
          <div className="receipt-org-tagline">CIN: U88900UP2024NPL210123 • VARANASI, UTTAR PRADESH • GOVT. REGISTERED NGO</div>
        </div>

        {/* Right: Receipt Meta + QR Code */}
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
          <div className="receipt-qr-block">
            <QRCode value={verifyUrl} size={64} />
            <span className="receipt-qr-label">SCAN TO VERIFY</span>
          </div>
        </div>
      </div>

      {/* ── Main Banner Ribbon ── */}
      <div className="receipt-banner">
        <div className="receipt-banner-title">OFFICIAL DONATION RECEIPT</div>
      </div>

      {/* ── Body Sections ── */}
      <div className="receipt-body">

        {/* Left Column: Donor & Amount Details */}
        <div className="receipt-body__left">
          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">👤</div>
            <span className="receipt-field__label">Donor Name</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value"><strong>{donorName}</strong></span>
          </div>

          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">₹</div>
            <span className="receipt-field__label">Donation Amount</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value">
              <strong style={{ fontSize: 13, color: '#c2410c' }}>₹ {Number(amount).toLocaleString('en-IN')}/-</strong>
              <small>({amountWords})</small>
            </span>
          </div>

          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">❤️</div>
            <span className="receipt-field__label">Purpose of Donation</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value">
              <span className="pill-badge pill-badge--saffron">{purpose}</span>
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
        </div>

        {/* Right Column: Date, PAN & Address */}
        <div className="receipt-body__right">
          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">📅</div>
            <span className="receipt-field__label">Donation Date</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value">{donationDate}</span>
          </div>

          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">🪪</div>
            <span className="receipt-field__label">PAN (If Applicable)</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value">{pan ? pan.toUpperCase() : 'N/A'}</span>
          </div>

          {mobile && (
            <div className="receipt-field">
              <div className="receipt-field__icon-wrap">📞</div>
              <span className="receipt-field__label">Mobile Number</span>
              <span className="receipt-field__sep">:</span>
              <span className="receipt-field__value">{mobile}</span>
            </div>
          )}

          <div className="receipt-field">
            <div className="receipt-field__icon-wrap">🏠</div>
            <span className="receipt-field__label">Address</span>
            <span className="receipt-field__sep">:</span>
            <span className="receipt-field__value" style={{ fontSize: 10.5 }}>{address}</span>
          </div>

          <div className="receipt-appreciation">
            <p>Your donation to</p>
            <strong>Divyayatra Social Foundation</strong>
            <p>is highly appreciated and supports vital social welfare programs.</p>
            <div className="receipt-heart">❤</div>
          </div>
        </div>

        {/* Thank You & Signature Panel */}
        <div className="receipt-body__panel">
          <div className="receipt-thankyou-title">Thank You!</div>
          <div className="receipt-thankyou-heart">❤</div>
          <p className="receipt-thankyou-desc">
            Thank you for your generous contribution towards building a better society.
          </p>

          {/* Official Verification Seal Stamp */}
          <div className="official-seal-graphic">
            <div className="official-seal-inner">
              <span>DIVYAYATRA</span>
              <strong>SEAL</strong>
              <span>OFFICIAL</span>
            </div>
          </div>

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
        This is an official computer-generated receipt and does not require any signature. Scan QR code to verify.
      </div>
      <div className="receipt-tagline-strip">
        THANK YOU FOR SUPPORTING OUR MISSION TO EMPOWER LIVES AND BUILD A BETTER TOMORROW.
      </div>
    </div>
  );
});

export default DonationReceipt;
