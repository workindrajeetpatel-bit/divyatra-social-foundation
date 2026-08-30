/**
 * Google Apps Script API bridge.
 * All backend operations (order creation, payment verification, sheet writes) go through here.
 */

const SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL;

async function post(action, payload) {
  if (!SCRIPT_URL || SCRIPT_URL.includes('YOUR_SCRIPT_ID')) {
    throw new Error('SETUP_REQUIRED');
  }
  const res = await fetch(SCRIPT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' }, // Apps Script requires text/plain for CORS
    body: JSON.stringify({ action, ...payload }),
  });
  if (!res.ok) throw new Error(`Server error: ${res.status}`);
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data;
}

/**
 * Create a Razorpay order for a donation.
 * @param {number} amountPaise - Amount in paise (₹1 = 100 paise)
 * @param {object} formData - Donor form fields
 * @returns {{ orderId, receiptNumber }}
 */
export async function createDonationOrder(amountPaise, formData) {
  return post('createDonationOrder', { amountPaise, formData });
}

/**
 * Create a Razorpay order for membership.
 * @param {number} amountPaise - Amount in paise (e.g. ₹49 = 4900 paise)
 * @param {object} formData - Member form fields
 * @returns {{ orderId, receiptNumber, membershipId }}
 */
export async function createMemberOrder(amountPaise, formData) {
  return post('createMemberOrder', { amountPaise, formData });
}

/**
 * Verify payment, write to Google Sheet, return full receipt data.
 * @param {'donation'|'member'} type
 * @param {object} razorpayResponse - { razorpay_order_id, razorpay_payment_id, razorpay_signature }
 * @param {string} receiptNumber - Pre-generated receipt number
 * @param {object} formData - Original form data
 * @returns {object} Receipt data for display
 */
export async function verifyAndRecord(type, razorpayResponse, receiptNumber, formData) {
  return post('verifyAndRecord', { type, razorpayResponse, receiptNumber, formData });
}
