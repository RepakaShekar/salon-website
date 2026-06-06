/**
 * Submit booking data to Google Sheets via Apps Script Web App.
 *
 * Set VITE_GOOGLE_SCRIPT_URL in .env to your deployed script URL.
 * See README.md for setup steps.
 */
const SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || ''

function saveBookingLocally(formData) {
  const key = 'lumiere_bookings'
  const existing = JSON.parse(localStorage.getItem(key) || '[]')
  existing.push({
    ...formData,
    submittedAt: new Date().toISOString(),
  })
  localStorage.setItem(key, JSON.stringify(existing))
}

export async function submitBooking(formData) {
  if (!SCRIPT_URL) {
    saveBookingLocally(formData)
    return { ok: true, demo: true }
  }

  const payload = {
    name: formData.name,
    email: formData.email,
    phone: formData.phone,
    service: formData.service,
    date: formData.date,
    time: formData.time,
    notes: formData.notes || '',
    submittedAt: new Date().toISOString(),
  }

  try {
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    // no-cors returns opaque response; treat as success if no network error
    if (response.type === 'opaque' || response.ok) {
      return { ok: true }
    }

    return { ok: false, error: 'Could not save your booking. Please try again or call us.' }
  } catch {
    return {
      ok: false,
      error: 'Network error. Check your connection and try again.',
    }
  }
}

export function isSheetsConfigured() {
  return Boolean(SCRIPT_URL)
}
