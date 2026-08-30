import React, { useState, useRef, useEffect } from 'react';
import MemberCard from './MemberCard';
import { createMemberOrder, verifyAndRecord } from '../utils/scriptApi';
import { openRazorpay, savePendingOrder, getPendingOrder, clearPendingOrder } from '../utils/razorpay';
import { downloadPdf } from '../utils/receiptPdf';
import '../styles/modal.css';

const DEPARTMENTS = [
  'Education',
  'Health',
  'Environment',
  'Agriculture Development',
  'Social Reform',
  'Women Empowerment',
];

const STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab',
  'Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh',
  'Uttarakhand','West Bengal','Delhi','Jammu & Kashmir','Ladakh',
];

const MEMBERSHIP_FEE = 49; // ₹ 49 fixed
const SESSION_KEY    = 'dysf_member_pending';
const isSetupDone = Boolean(
  import.meta.env.VITE_RAZORPAY_KEY_ID &&
  !import.meta.env.VITE_RAZORPAY_KEY_ID.includes('your_key') &&
  import.meta.env.VITE_APPS_SCRIPT_URL &&
  !import.meta.env.VITE_APPS_SCRIPT_URL.includes('YOUR_SCRIPT')
);

export default function MemberModal({ isOpen, onClose }) {
  const [step, setStep]               = useState(1);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState('');
  const [pendingOrder, setPendingOrder] = useState(null);
  const [cardData, setCardData]       = useState(null);
  const cardRef = useRef(null);

  const emptyForm = {
    salutation: 'Mr.', name:'', fatherName:'', dob:'',
    mobile:'', address:'', vidhanSabha:'',
    state:'Uttar Pradesh', district:'Varanasi',
    department: DEPARTMENTS[0], photo: null,
    amount: '49',
  };
  const [form, setForm] = useState(emptyForm);

  /* ── Resume pending on open ── */
  useEffect(() => {
    if (!isOpen) return;
    const pending = getPendingOrder(SESSION_KEY);
    if (pending) {
      setForm(pending.form);
      setPendingOrder(pending);
      setStep(3);
    }
  }, [isOpen]);

  const change = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const setAmount = (a) => setForm(f => ({ ...f, amount: String(a) }));

  /* ── Photo upload handler ── */
  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { setError('Photo must be smaller than 2 MB.'); return; }
    const reader = new FileReader();
    reader.onload = (ev) => setForm(f => ({ ...f, photo: ev.target.result }));
    reader.readAsDataURL(file);
  };

  /* ── Validation ── */
  const validateStep1 = () => {
    if (!form.name.trim())                  return 'Please enter your full name.';
    if (!form.fatherName.trim())            return "Please enter your father's name.";
    if (!form.dob)                          return 'Please enter your date of birth.';
    if (!/^[6-9]\d{9}$/.test(form.mobile)) return 'Please enter a valid 10-digit mobile number.';
    return null;
  };

  const validateStep2 = () => {
    if (!form.address.trim())               return 'Please enter your address.';
    if (!form.vidhanSabha.trim())           return 'Please enter your Vidhan Sabha / Constituency.';
    if (!form.state)                        return 'Please select your state.';
    if (!form.district.trim())              return 'Please enter your district.';
    if (!form.department)                   return 'Please select a department.';
    const amt = Number(form.amount);
    if (!form.amount || isNaN(amt) || amt < 49) return 'Minimum membership fee is ₹49.';
    return null;
  };

  const goToStep2 = () => {
    const err = validateStep1();
    if (err) { setError(err); return; }
    setError('');
    setStep(2);
  };

  /* ── Step 2 → 3: Create order ── */
  const handlePay = async () => {
    const err = validateStep2();
    if (err) { setError(err); return; }
    setError('');
    setLoading(true);
    try {
      const amtPaise = Math.round(Number(form.amount || 49) * 100);
      const order = await createMemberOrder(amtPaise, form);
      const pending = { orderId: order.orderId, receiptNumber: order.receiptNumber, membershipId: order.membershipId, form };
      savePendingOrder(SESSION_KEY, pending);
      setPendingOrder(pending);
      setStep(3);
      triggerPayment(pending);
    } catch (e) {
      if (e.message === 'SETUP_REQUIRED') {
        setError('Payment gateway is not configured yet. Please contact us at divyayatrasocial@gmail.com or call 9026491229.');
      } else {
        setError('Failed to initiate payment. Please try again.');
      }
    }
    setLoading(false);
  };

  /* ── Open Razorpay ── */
  const triggerPayment = (pending) => {
    const payAmtPaise = Math.round(Number(pending.form.amount || 49) * 100);
    openRazorpay({
      orderId: pending.orderId,
      amount: payAmtPaise,
      name: `${pending.form.salutation} ${pending.form.name}`,
      mobile: pending.form.mobile,
      description: `Membership – ${pending.form.department} Department`,
      receiptNumber: pending.receiptNumber,
      onSuccess: async (response) => {
        setLoading(true);
        try {
          const card = await verifyAndRecord('member', response, pending.receiptNumber, { ...pending.form, membershipId: pending.membershipId });
          clearPendingOrder(SESSION_KEY);
          setCardData(card);
          setStep(4);
        } catch {
          setError(`Payment succeeded (ID: ${response.razorpay_payment_id}) but card generation failed. Please contact us with this ID.`);
        }
        setLoading(false);
      },
      onDismiss: () => { /* user can resume */ },
      onFailure: (err) => { setError(`Payment failed: ${err.description}. Please try again.`); },
    });
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;
    await downloadPdf(cardRef.current, `DYSF-Member-${cardData?.membershipId || 'Card'}.pdf`);
  };

  const handleClose = () => {
    if (step === 4) {
      clearPendingOrder(SESSION_KEY);
      setStep(1);
      setForm(emptyForm);
      setCardData(null);
      setPendingOrder(null);
      setError('');
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Membership form">
      <div className={`modal-box${step === 4 ? ' modal-box--wide' : ''}`}>

        {/* Header */}
        <div className="modal-header">
          <div className="modal-header__title">
            {step === 1 && '🌟 Become a Member'}
            {step === 2 && '📍 Location & Department'}
            {step === 3 && '💳 Complete Payment'}
            {step === 4 && '🎉 Welcome to Divyayatra!'}
          </div>
          {step !== 3 && (
            <button className="modal-close" onClick={handleClose} aria-label="Close modal">✕</button>
          )}
        </div>

        {/* Step dots */}
        <div className="modal-steps" aria-hidden="true">
          {[1,2,3,4].map(s => (
            <div key={s} className={`modal-step-dot${step===s?' modal-step-dot--active':step>s?' modal-step-dot--done':''}`} />
          ))}
        </div>

        {/* ── Step 1: Personal Info ── */}
        {step === 1 && (
          <div className="modal-body">
            <p className="modal-desc">
              Join Divyayatra Social Foundation as an active member and help build a better tomorrow! Membership fee: <strong>₹49/year</strong> 🌟
            </p>
            {!isSetupDone && (
              <div className="modal-setup-warn">
                <strong>⚙️ Setup required</strong>
                Payment keys not configured. Fill in details to test the form. 
              { /* See <code>apps-script/SETUP.md</code> to enable live payments. */ }
              </div>
            )}
            {error && <div className="modal-error">{error}</div>}

            <div className="form-grid">
              {/* Line 1: Salutation (left) + Full Name (same line, remaining width) */}
              <div className="form-field form-field--full">
                <div className="salutation-name-row">
                  <div className="salutation-col">
                    <label htmlFor="mem-salutation">Salutation</label>
                    <select id="mem-salutation" name="salutation" value={form.salutation} onChange={change}>
                      <option>Mr.</option>
                      <option>Mrs.</option>
                      <option>Ms.</option>
                      <option>Dr.</option>
                    </select>
                  </div>
                  <div className="name-col">
                    <label htmlFor="mem-name">Full Name *</label>
                    <input id="mem-name" name="name" value={form.name} onChange={change} placeholder="As on official document" />
                  </div>
                </div>
              </div>

              {/* Line 2: Father's Name (below line 1, full width) */}
              <div className="form-field form-field--full">
                <label htmlFor="mem-father">Father's Name *</label>
                <input id="mem-father" name="fatherName" value={form.fatherName} onChange={change} placeholder="Father's full name" />
              </div>

              {/* Line 3: Date of Birth & Mobile Number */}
              <div className="form-field">
                <label htmlFor="mem-dob">Date of Birth *</label>
                <input id="mem-dob" name="dob" type="date" value={form.dob} onChange={change} max={new Date().toISOString().split('T')[0]} />
              </div>
              <div className="form-field">
                <label htmlFor="mem-mobile">Mobile Number *</label>
                <input id="mem-mobile" name="mobile" value={form.mobile} onChange={change} placeholder="10-digit mobile" maxLength={10} inputMode="numeric" />
              </div>

              {/* Photo upload */}
              <div className="form-field form-field--full">
                <label>Passport Photo</label>
                <label className="photo-upload-area" htmlFor="mem-photo">
                  {form.photo
                    ? <img src={form.photo} alt="Preview" className="photo-preview" />
                    : <>
                        <div className="photo-upload-icon">📷</div>
                        <div className="photo-upload-text">Click to upload your photo</div>
                        <div className="photo-upload-hint">JPEG/PNG, max 2 MB — will appear on your member card</div>
                      </>
                  }
                  <input id="mem-photo" type="file" accept="image/*" onChange={handlePhoto} />
                </label>
                {form.photo && (
                  <button type="button" style={{ alignSelf:'flex-start', fontSize:'0.78rem', color:'#e05a00', background:'none', border:'none', cursor:'pointer', padding:0 }}
                    onClick={() => setForm(f=>({...f, photo:null}))}>
                    ✕ Remove photo
                  </button>
                )}
              </div>
            </div>

            <div className="modal-actions">
              <button className="modal-btn modal-btn--secondary" onClick={handleClose}>Cancel</button>
              <button className="modal-btn modal-btn--primary" id="mem-next-1" onClick={goToStep2}>
                Next: Location →
              </button>
            </div>
          </div>
        )}

        {/* ── Step 2: Location & Department ── */}
        {step === 2 && (
          <div className="modal-body">
            {error && <div className="modal-error">{error}</div>}
            <div className="form-grid">
              <div className="form-field form-field--full">
                <label htmlFor="mem-address">Full Address *</label>
                <textarea id="mem-address" name="address" value={form.address} onChange={change} placeholder="House/Plot, Street, Village/City, District, State, PIN" rows={2} />
              </div>
              <div className="form-field">
                <label htmlFor="mem-vidhan">Vidhan Sabha / Constituency *</label>
                <input id="mem-vidhan" name="vidhanSabha" value={form.vidhanSabha} onChange={change} placeholder="Your constituency name" />
              </div>
              <div className="form-field">
                <label htmlFor="mem-district">District *</label>
                <input id="mem-district" name="district" value={form.district} onChange={change} placeholder="e.g. Varanasi" />
              </div>
              <div className="form-field">
                <label htmlFor="mem-state">State *</label>
                <select id="mem-state" name="state" value={form.state} onChange={change}>
                  {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="mem-dept">Department *</label>
                <select id="mem-dept" name="department" value={form.department} onChange={change}>
                  {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>

              {/* Membership Fee Amount Selection */}
              <div className="form-field form-field--full">
                <label htmlFor="mem-amount">Membership Fee (₹) * <span className="form-optional">min ₹49</span></label>
                <div className="amount-quick">
                  {[49, 100, 500, 1000, 2000].map(a => (
                    <button key={a} type="button"
                      className={`amount-chip${Number(form.amount) === a ? ' active' : ''}`}
                      onClick={() => setAmount(a)}>
                      ₹{a.toLocaleString('en-IN')}
                    </button>
                  ))}
                </div>
                <input id="mem-amount" name="amount" type="number" value={form.amount} onChange={change} placeholder="Or enter higher fee amount (min ₹49)" min="49" />
              </div>
            </div>

            {/* Fee summary */}
            <div style={{ background:'#fffbeb', border:'1.5px solid #f59e0b', borderRadius:12, padding:'12px 16px', marginTop:16, fontSize:'0.88rem', color:'#92400e' }}>
              💛 <strong>Membership Fee: ₹{form.amount && Number(form.amount) >= 49 ? Number(form.amount).toLocaleString('en-IN') : '49'}</strong> — Valid for 1 year from today. Payment will be processed securely via Razorpay.
            </div>

            <div className="modal-actions">
              <button className="modal-btn modal-btn--secondary" onClick={() => { setStep(1); setError(''); }}>← Back</button>
              <button className="modal-btn modal-btn--primary" id="mem-pay-btn" onClick={handlePay} disabled={loading}>
                {loading ? 'Processing…' : `Pay ${form.amount && Number(form.amount) >= 49 ? '₹' + Number(form.amount).toLocaleString('en-IN') : '₹49'} & Join →`}
              </button>
            </div>
          </div>
        )}

        {/* ── Step 3: Payment Pending ── */}
        {step === 3 && (
          <div className="modal-body modal-body--center">
            {loading ? (
              <>
                <div className="modal-spinner" />
                <p>Verifying payment…</p>
              </>
            ) : (
              <>
                <div className="modal-pending-icon">⏳</div>
                <h3 style={{ color:'#0a1931', margin:0 }}>Payment Window Closed</h3>
                <p style={{ color:'#555', maxWidth:340, lineHeight:1.6 }}>
                  Your order has been created. You can safely resume — no new order will be created.
                </p>
                {error && <div className="modal-error" style={{ maxWidth:400 }}>{error}</div>}
                <div className="modal-actions" style={{ marginTop:16 }}>
                  <button className="modal-btn modal-btn--secondary" onClick={() => { clearPendingOrder(SESSION_KEY); setStep(2); setPendingOrder(null); setError(''); }}>
                    Start Over
                  </button>
                  <button className="modal-btn modal-btn--primary" id="mem-resume-btn" onClick={() => triggerPayment(pendingOrder)}>
                    Resume Payment →
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* ── Step 4: Member Card ── */}
        {step === 4 && cardData && (
          <div className="modal-body">
            <div className="modal-success-banner">
              🎉 Welcome to Divyayatra Social Foundation! Your member card is ready.
            </div>
            <div className="receipt-preview-container">
              <MemberCard ref={cardRef} data={cardData} />
            </div>
            <div className="modal-actions">
              <button className="modal-btn modal-btn--secondary" onClick={handleClose}>Close</button>
              <button className="modal-btn modal-btn--download" id="mem-download-btn" onClick={handleDownload}>
                ⬇ Download Member Card PDF
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
