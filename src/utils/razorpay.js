/**
 * Razorpay checkout helpers.
 */

const KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID || '';

/**
 * Open Razorpay payment modal.
 * @param {object} opts - Razorpay options
 * @param {function} onSuccess - Called with Razorpay response on success
 * @param {function} onDismiss - Called when user closes the modal without paying
 * @param {function} onFailure - Called on payment failure with error info
 * @returns The Razorpay instance (call .open() on it to retry)
 */
export function openRazorpay({ orderId, amount, name, mobile, description, receiptNumber, onSuccess, onDismiss, onFailure }) {
  if (!window.Razorpay) {
    alert('Payment system is loading. Please wait a moment and try again.');
    return null;
  }

  const rzp = new window.Razorpay({
    key: KEY_ID,
    amount,                         // in paise
    currency: 'INR',
    name: 'Divyayatra Social Foundation',
    description,
    order_id: orderId,
    image: '/logo.png',
    prefill: { name, contact: mobile },
    theme: { color: '#F07420' },
    handler: (response) => onSuccess(response),
    modal: { ondismiss: () => onDismiss && onDismiss() },
  });

  rzp.on('payment.failed', (res) => onFailure && onFailure(res.error));
  rzp.open();
  return rzp;
}

/** Save pending payment order to sessionStorage so it survives a tab close */
export function savePendingOrder(key, data) {
  sessionStorage.setItem(key, JSON.stringify(data));
}

/** Retrieve a pending order from sessionStorage */
export function getPendingOrder(key) {
  const raw = sessionStorage.getItem(key);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

/** Clear a pending order from sessionStorage */
export function clearPendingOrder(key) {
  sessionStorage.removeItem(key);
}
