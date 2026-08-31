import React, { useState, useRef, useEffect } from 'react';
import DonationReceipt from './DonationReceipt';
import { createDonationOrder, verifyAndRecord } from '../utils/scriptApi';
import { openRazorpay, savePendingOrder, getPendingOrder, clearPendingOrder } from '../utils/razorpay';
import { downloadPdf } from '../utils/receiptPdf';
import { toWords } from '../utils/amountToWords';
import '../styles/modal.css';

const PURPOSES = [
  'Education Support',
  'Health & Medical Aid',
  'Environment Conservation',
  'Agriculture Development',
  'Social Reform',
  'Women Empowerment',
  'General / All Departments',
];

const SESSION_KEY = 'dysf_donation_pending';
const isSetupDone = Boolean(
  import.meta.env.VITE_RAZORPAY_KEY_ID &&
  !import.meta.env.VITE_RAZORPAY_KEY_ID.includes('your_key') &&
  import.meta.env.VITE_APPS_SCRIPT_URL &&
  !import.meta.env.VITE_APPS_SCRIPT_URL.includes('YOUR_SCRIPT')
);

export default function DonateModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [pendingOrder, setPendingOrder] = useState(null);
  const [receiptData, setReceiptData] = useState(null);
  const receiptRef = useRef(null);

  const emptyForm = { name: '', mobile: '', address: '', pan: '', purpose: PURPOSES[0], amount: '' };
  const [form, setForm] = useState(emptyForm);

  /* ── Resume pending order on open ── */
  useEffect(() => {
    if (!isOpen) return;
    const pending = getPendingOrder(SESSION_KEY);
    if (pending) {
      setForm(pending.form);
      setPendingOrder(pending);
      setStep(2);
    }
  }, [isOpen]);

  const change = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const setAmount = (a) => setForm(f => ({ ...f, amount: String(a) }));

  /* ── Validation ── */
  const validate = () => {
    if (!form.name.trim()) return 'Please enter your full name.';
    if (!/^[6-9]\d{9}$/.test(form.mobile)) return 'Please enter a valid 10-digit mobile number.';
    if (!form.address.trim()) return 'Please enter your address.';
    const amt = Number(form.amount);
    if (!form.amount || isNaN(amt) || amt < 9) return 'Minimum donation amount is ₹9.';
    if (form.pan && !/^[A-Za-z]{5}[0-9]{4}[A-Za-z]{1}$/.test(form.pan))
      return 'Please enter a valid PAN (e.g. ABCDE1234F).';
    return null;
  };

  /* ── Step 1 → 2: Create order & open Razorpay ── */
  const handlePay = async () => {
    const err = validate();
    if (err) { setError(err); return; }
    setError('');
    setLoading(true);

    try {
      const amtPaise = Math.round(Number(form.amount) * 100);
      const order = await createDonationOrder(amtPaise, form);
      const pending = { orderId: order.orderId, receiptNumber: order.receiptNumber, form };
      savePendingOrder(SESSION_KEY, pending);
      setPendingOrder(pending);
      setStep(2);
      triggerPayment(pending);
    } catch (e) {
      if (e.message === 'SETUP_REQUIRED') {
        setError('Payment gateway is not configured yet. Please contact us directly at divyayatrasocial@gmail.com or call 9026491229.');
      } else {
        setError('Failed to initiate payment. Please try again.');
      }
    }
    setLoading(false);
  };

  /* ── Open Razorpay modal ── */
  const triggerPayment = (pending) => {
    openRazorpay({
      orderId: pending.orderId,
      amount: Math.round(Number(pending.form.amount) * 100),
      name: pending.form.name,
      mobile: pending.form.mobile,
      description: `Donation – ${pending.form.purpose}`,
      receiptNumber: pending.receiptNumber,
      onSuccess: async (response) => {
        setLoading(true);
        try {
          const receipt = await verifyAndRecord('donation', response, pending.receiptNumber, pending.form);
          clearPendingOrder(SESSION_KEY);
          setReceiptData(receipt);
          setStep(3);
        } catch {
          setError(`Payment succeeded (ID: ${response.razorpay_payment_id}) but receipt generation failed. Please contact us with this ID.`);
        }
        setLoading(false);
      },
      onDismiss: () => { /* order stored — user can resume */ },
      onFailure: (err) => { setError(`Payment failed: ${err.description}. Please try again.`); },
    });
  };

  /* ── Download PDF ── */
  const handleDownload = async () => {
    if (!receiptRef.current) return;
    await downloadPdf(receiptRef.current, `DYSF-Donation-${receiptData?.receiptNumber || 'Receipt'}.pdf`);
  };

  /* ── Reset & Close ── */
  const handleClose = () => {
    if (step === 3) {
      clearPendingOrder(SESSION_KEY);
      setStep(1);
      setForm(emptyForm);
      setReceiptData(null);
      setPendingOrder(null);
      setError('');
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Donation form">
      <div className={`modal-box${step === 3 ? ' modal-box--wide' : ''}`}>

        {/* Header */}
        <div className="modal-header">
          <div className="modal-header__title">
            {step === 1 && '🧡 Make a Donation'}
            {step === 2 && '💳 Complete Payment'}
            {step === 3 && '🎉 Donation Confirmed!'}
          </div>
          {step !== 2 && (
            <button className="modal-close" onClick={handleClose} aria-label="Close modal">✕</button>
          )}
        </div>

        {/* Step dots */}
        <div className="modal-steps" aria-hidden="true">
          {[1, 2, 3].map(s => (
            <div key={s} className={`modal-step-dot${step === s ? ' modal-step-dot--active' : step > s ? ' modal-step-dot--done' : ''}`} />
          ))}
        </div>

        {/* ── Step 1: Form ── */}
        {step === 1 && (
          <div className="modal-body">
            <p className="modal-desc">
              Your donation empowers communities across Varanasi. Every rupee counts! 💛
            </p>

            {!isSetupDone && (
              <div className="modal-setup-warn">
                <strong>⚙️ Setup required</strong>
                Payment gateway keys not yet configured. Fill in your details below to test the form. 

              {/* See <code>.env</code> and <code>apps-script/SETUP.md</code> to enable live payments. */}


              </div>
            )}

            {error && <div className="modal-error">{error}</div>}

            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="don-name">Full Name *</label>
                <input id="don-name" name="name" value={form.name} onChange={change} placeholder="Mr./Mrs. Your Name" autoComplete="name" />
              </div>
              <div className="form-field">
                <label htmlFor="don-mobile">Mobile Number *</label>
                <input id="don-mobile" name="mobile" value={form.mobile} onChange={change} placeholder="10-digit mobile" maxLength={10} inputMode="numeric" />
              </div>
              <div className="form-field form-field--full">
                <label htmlFor="don-address">Address *</label>
                <textarea id="don-address" name="address" value={form.address} onChange={change} placeholder="House/Plot, Street, City, State, PIN" rows={2} />
              </div>
              <div className="form-field">
                <label htmlFor="don-purpose">Purpose of Donation *</label>
                <select id="don-purpose" name="purpose" value={form.purpose} onChange={change}>
                  {PURPOSES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="don-pan">PAN Number <span className="form-optional">(Optional, for 80G)</span></label>
                <input id="don-pan" name="pan" value={form.pan} onChange={change} placeholder="ABCDE1234F" maxLength={10} style={{ textTransform: 'uppercase' }} />
              </div>
              <div className="form-field form-field--full">
                <label htmlFor="don-amount">Donation Amount (₹) * <span className="form-optional">min ₹9</span></label>
                <div className="amount-quick">
                  {[10, 50, 100, 500, 1000].map(a => (
                    <button key={a} type="button"
                      className={`amount-chip${Number(form.amount) === a ? ' active' : ''}`}
                      onClick={() => setAmount(a)}>
                      ₹{a.toLocaleString('en-IN')}
                    </button>
                  ))}
                </div>
                <input id="don-amount" name="amount" type="number" value={form.amount} onChange={change} placeholder="Or type any amount" min="9" />
              </div>
            </div>

            <div className="modal-actions">
              <button className="modal-btn modal-btn--secondary" onClick={handleClose}>Cancel</button>
              <button className="modal-btn modal-btn--primary" onClick={handlePay} disabled={loading} id="donate-pay-btn">
                {loading ? 'Processing…' : `Pay${form.amount && Number(form.amount) > 0 ? ' ₹' + Number(form.amount).toLocaleString('en-IN') : ''} →`}
              </button>
            </div>
          </div>
        )}

        {/* ── Step 2: Payment Pending ── */}
        {step === 2 && (
          <div className="modal-body modal-body--center">
            {loading ? (
              <>
                <div className="modal-spinner" />
                <p>Verifying payment…</p>
              </>
            ) : (
              <>
                <div className="modal-pending-icon">⏳</div>
                <h3 style={{ color: '#0a1931', margin: 0 }}>Payment Window Closed</h3>
                <p style={{ color: '#555', maxWidth: 340, lineHeight: 1.6 }}>
                  Your order has been created. You can safely resume the payment — no new order will be created.
                </p>
                {error && <div className="modal-error" style={{ maxWidth: 400 }}>{error}</div>}
                <div className="modal-actions" style={{ marginTop: 16 }}>
                  <button className="modal-btn modal-btn--secondary" onClick={() => { clearPendingOrder(SESSION_KEY); setStep(1); setPendingOrder(null); setError(''); }}>
                    Start Over
                  </button>
                  <button className="modal-btn modal-btn--primary" id="donate-resume-btn" onClick={() => triggerPayment(pendingOrder)}>
                    Resume Payment →
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* ── Step 3: Receipt ── */}
        {step === 3 && receiptData && (
          <div className="modal-body">
            <div className="modal-success-banner">
              ✅ Payment Successful! Your donation receipt is ready.
            </div>
            <div className="receipt-preview-container">
              <DonationReceipt ref={receiptRef} data={receiptData} />
            </div>
            <div className="modal-actions">
              <button className="modal-btn modal-btn--secondary" onClick={handleClose}>Close</button>
              <button className="modal-btn modal-btn--download" id="donate-download-btn" onClick={handleDownload}>
                ⬇ Download Receipt PDF
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
