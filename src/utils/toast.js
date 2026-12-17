import Toastify from 'toastify-js';

export function showSuccessToast(text) {
  Toastify({
    text,
    duration: 3200,
    gravity: 'top',
    position: 'right',
    close: true,
    stopOnFocus: true,
    style: {
      background: 'linear-gradient(135deg, #3A6B5C, #2C5448)',
      borderRadius: '10px',
      fontFamily: 'Inter, sans-serif',
      fontSize: '0.92rem',
      fontWeight: '600',
      boxShadow: '0 8px 24px rgba(34, 40, 38, 0.16)',
    },
  }).showToast();
}

export function showErrorToast(text) {
  Toastify({
    text,
    duration: 3600,
    gravity: 'top',
    position: 'right',
    close: true,
    stopOnFocus: true,
    style: {
      background: 'linear-gradient(135deg, #C62828, #9E1F1F)',
      borderRadius: '10px',
      fontFamily: 'Inter, sans-serif',
      fontSize: '0.92rem',
      fontWeight: '600',
      boxShadow: '0 8px 24px rgba(34, 40, 38, 0.16)',
    },
  }).showToast();
}

export function showInfoToast(text) {
  Toastify({
    text,
    duration: 2800,
    gravity: 'top',
    position: 'right',
    close: true,
    stopOnFocus: true,
    style: {
      background: 'linear-gradient(135deg, #D49A79, #BA7E5C)',
      borderRadius: '10px',
      fontFamily: 'Inter, sans-serif',
      fontSize: '0.92rem',
      fontWeight: '600',
      boxShadow: '0 8px 24px rgba(34, 40, 38, 0.16)',
    },
  }).showToast();
}
