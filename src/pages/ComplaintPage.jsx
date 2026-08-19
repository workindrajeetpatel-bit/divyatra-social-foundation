import React, { useState, useRef, useEffect } from 'react';
import Toast from '../components/Toast';
import SiteFooter from '../components/SiteFooter';
import { saveGrievance } from '../utils/grievanceStore';

/* ─── Vidhan Sabha list (Varanasi district) ──────────────────────────────── */
const VIDHAN_SABHAS = [
  'Ajagara', 'Atala', 'Barauli', 'Bhagwanpur', 'Chakia', 'Cholapur',
  'Harahua', 'Jakhania', 'Kanthit', 'Kasiahwa', 'Kayamganj', 'Lalganj',
  'Machhlishahr', 'Mughal Sarai', 'Pindra', 'Rampur Kachhi', 'Rohaniya',
  'Sakaldiha', 'Salapur', 'Saraon', 'Sewapuri', 'Shivpur',
  'Varanasi Cantonment', 'Varanasi North', 'Varanasi South',
];

const MAX_DESCRIPTION_LENGTH = 1000;

/* ─── Validators ─────────────────────────────────────────────────────────── */
function validateForm(data) {
  const errors = {};
  if (!data.fullName.trim()) errors.fullName = 'Full name is required';
  else if (data.fullName.trim().length < 3) errors.fullName = 'Name must be at least 3 characters';
  if (!data.phone.trim()) errors.phone = 'Phone number is required';
  else if (!/^\d{10}$/.test(data.phone.trim())) errors.phone = 'Enter a valid 10-digit mobile number';
  if (!data.vidhanSabha) errors.vidhanSabha = 'Please select your Vidhan Sabha';
  if (!data.village.trim()) errors.village = 'Village / Ward is required';
  if (!data.description.trim()) errors.description = 'Please describe the issue';
  else if (data.description.trim().length < 10) errors.description = 'Description must be at least 10 characters';
  return errors;
}

/* ─── Privacy Icon ───────────────────────────────────────────────────────── */
function ShieldIcon() {
  return (
    <svg className="privacy-note__icon" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

/* ─── Main Page ──────────────────────────────────────────────────────────── */
export default function ComplaintPage({ onNavigate }) {
  const [form, setForm] = useState({
    fullName: '', phone: '', vidhanSabha: '', village: '', description: '',
  });
  const [errors, setErrors]       = useState({});
  const [touched, setTouched]     = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast]            = useState(null);

  const descriptionRef = useRef(null);

  /* Auto-dismiss toast */
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(t);
    }
  }, [toast]);

  /* Live validation on touched fields */
  useEffect(() => {
    if (Object.keys(touched).length === 0) return;
    const newErrors = validateForm(form);
    const touchedErrors = {};
    Object.keys(touched).forEach((k) => { if (newErrors[k]) touchedErrors[k] = newErrors[k]; });
    setErrors(touchedErrors);
  }, [form, touched]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'description' && value.length > MAX_DESCRIPTION_LENGTH) return;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ fullName: true, phone: true, vidhanSabha: true, village: true, description: true });

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorEl = document.querySelector('.error');
      if (firstErrorEl) firstErrorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setToast({ type: 'error', message: 'Please fix the highlighted errors.' });
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      await new Promise((resolve) => setTimeout(resolve, 1800));

      const id = `GRV-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

      const grievanceData = {
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        vidhanSabha: form.vidhanSabha,
        village: form.village.trim(),
        description: form.description.trim(),
      };

      saveGrievance({ grievanceId: id, ...grievanceData });

      setToast({ type: 'success', message: 'Grievance submitted successfully!' });

      // Navigate to admin panel after a brief delay so the toast is visible
      setTimeout(() => {
        if (onNavigate) onNavigate('admin');
      }, 1200);

    } catch (err) {
      setToast({ type: 'error', message: 'Failed to submit. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const descLen = form.description.length;
  const descCounterClass =
    descLen > MAX_DESCRIPTION_LENGTH * 0.9 ? 'chars-counter limit'
    : descLen > MAX_DESCRIPTION_LENGTH * 0.7 ? 'chars-counter warning'
    : 'chars-counter';

  return (
    <>
      {/* Hero Section */}
      <section className="complaint-hero" aria-label="Grievance portal header">
        <div className="complaint-hero__content">
          <div className="complaint-hero__badge" aria-hidden="true">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="white" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
            </svg>
            Safe &amp; Confidential
          </div>
          <h1 className="complaint-hero__title">Submit Your Grievance</h1>
          <p className="complaint-hero__desc">
            Share your concerns directly with the Divyayatra Foundation leadership.
            Your privacy is our top priority.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="complaint-container" role="main">
        <div className="complaint-card">
          <div className="complaint-card__header">
            <h2 className="complaint-card__title">Grievance Form</h2>
            <p className="complaint-card__subtitle">
              All fields marked with <span style={{ color: 'var(--brand-orange)', fontWeight: 700 }}>*</span> are required
            </p>
          </div>

          <form
            id="grievance-form"
            className="complaint-form"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Grievance submission form"
          >
            {/* Full Name */}
            <div className="form-group">
              <label htmlFor="fullName">
                Your Full Name <span className="required" aria-hidden="true">*</span>
              </label>
              <input
                id="fullName" type="text" name="fullName"
                value={form.fullName} onChange={handleChange} onBlur={handleBlur}
                placeholder="e.g. Anita Sharma"
                className={errors.fullName ? 'error' : ''}
                aria-required="true"
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                aria-invalid={!!errors.fullName}
                autoComplete="name" maxLength={100}
              />
              {errors.fullName && (
                <span id="fullName-error" className="error-msg" role="alert">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path fill="white" d="M12 7v6M12 17h.01" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
                  {errors.fullName}
                </span>
              )}
            </div>

            {/* Phone Number */}
            <div className="form-group">
              <label htmlFor="phone">
                Phone Number <span className="required" aria-hidden="true">*</span>
              </label>
              <div className={`phone-row${errors.phone ? ' error' : ''}`}>
                <div className="phone-prefix" aria-label="India country code">+91</div>
                <input
                  id="phone" type="tel" name="phone"
                  value={form.phone} onChange={handleChange} onBlur={handleBlur}
                  placeholder="10-digit mobile number"
                  aria-required="true"
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                  aria-invalid={!!errors.phone}
                  autoComplete="tel" maxLength={10} inputMode="numeric" pattern="\d{10}"
                />
              </div>
              {errors.phone && (
                <span id="phone-error" className="error-msg" role="alert">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path fill="white" d="M12 7v6M12 17h.01" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
                  {errors.phone}
                </span>
              )}
            </div>

            {/* Vidhan Sabha */}
            <div className="form-group">
              <label htmlFor="vidhanSabha">
                Vidhan Sabha <span className="required" aria-hidden="true">*</span>
              </label>
              <div className="select-wrapper">
                <select
                  id="vidhanSabha" name="vidhanSabha"
                  value={form.vidhanSabha} onChange={handleChange} onBlur={handleBlur}
                  className={errors.vidhanSabha ? 'error' : ''}
                  aria-required="true"
                  aria-describedby={errors.vidhanSabha ? 'vidhanSabha-error' : undefined}
                  aria-invalid={!!errors.vidhanSabha}
                >
                  <option value="">Select your Vidhan Sabha</option>
                  {VIDHAN_SABHAS.map((vs) => (
                    <option key={vs} value={vs}>{vs}</option>
                  ))}
                </select>
              </div>
              {errors.vidhanSabha && (
                <span id="vidhanSabha-error" className="error-msg" role="alert">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path fill="white" d="M12 7v6M12 17h.01" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
                  {errors.vidhanSabha}
                </span>
              )}
            </div>

            {/* Village / Ward */}
            <div className="form-group">
              <label htmlFor="village">
                Village / Ward <span className="required" aria-hidden="true">*</span>
              </label>
              <input
                id="village" type="text" name="village"
                value={form.village} onChange={handleChange} onBlur={handleBlur}
                placeholder="e.g. Sindhora / Ward 8"
                className={errors.village ? 'error' : ''}
                aria-required="true"
                aria-describedby={errors.village ? 'village-error' : undefined}
                aria-invalid={!!errors.village}
                maxLength={100}
              />
              {errors.village && (
                <span id="village-error" className="error-msg" role="alert">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path fill="white" d="M12 7v6M12 17h.01" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
                  {errors.village}
                </span>
              )}
            </div>

            {/* Describe the issue */}
            <div className="form-group">
              <label htmlFor="description">
                Describe the issue <span className="required" aria-hidden="true">*</span>
              </label>
              <textarea
                id="description" name="description" ref={descriptionRef}
                value={form.description} onChange={handleChange} onBlur={handleBlur}
                placeholder="Please share the issue in detail — location, duration, impact on community…"
                className={errors.description ? 'error' : ''}
                aria-required="true"
                aria-describedby={`description-counter${errors.description ? ' description-error' : ''}`}
                aria-invalid={!!errors.description}
                maxLength={MAX_DESCRIPTION_LENGTH}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {errors.description ? (
                  <span id="description-error" className="error-msg" role="alert">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path fill="white" d="M12 7v6M12 17h.01" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
                    {errors.description}
                  </span>
                ) : <span />}
                <span id="description-counter" className={descCounterClass} aria-live="polite">
                  {descLen}/{MAX_DESCRIPTION_LENGTH}
                </span>
              </div>
            </div>

            {/* Privacy note */}
            <div className="privacy-note" aria-label="Privacy assurance">
              <ShieldIcon />
              <p className="privacy-note__text">
                <strong>Privacy assured:</strong> Only the Directors can view submitted
                complaints. Village or Vidhan Sabha heads do not have access to this data.
              </p>
            </div>

            {/* Submit */}
            <button
              id="submit-grievance-btn"
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
              aria-label={isSubmitting ? 'Submitting grievance…' : 'Submit grievance'}
            >
              {isSubmitting ? (
                <>
                  <span className="submit-btn__spinner" aria-hidden="true" />
                  Submitting…
                </>
              ) : (
                <>
                  Submit Grievance
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>
      </main>

      {/* Full Site Footer */}
      <SiteFooter onNavigate={onNavigate} />

      {/* Toast */}
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </>
  );
}
