import { useState } from 'react'
import { bookingServices, timeSlots } from '../data/services'
import { submitBooking, isSheetsConfigured } from '../utils/googleSheets'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  service: '',
  date: '',
  time: '',
  notes: '',
}

function getMinDate() {
  const d = new Date()
  return d.toISOString().split('T')[0]
}

export default function BookingForm() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setMessage('')

    const result = await submitBooking(form)

    if (result.ok) {
      setStatus('success')
      setMessage(
        result.demo
          ? 'Thank you! Your request was saved locally (demo). Add VITE_GOOGLE_SCRIPT_URL in .env to send bookings to Google Sheets.'
          : 'Your appointment request has been sent! We will confirm by email or phone shortly.'
      )
      setForm(initialForm)
    } else {
      setStatus('error')
      setMessage(result.error)
    }
  }

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-salon-sand bg-white text-salon-charcoal placeholder:text-salon-muted/60 focus:outline-none focus:ring-2 focus:ring-salon-gold/40 focus:border-salon-gold transition-shadow'

  return (
    <section id="booking" className="section-padding bg-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-salon-gold font-medium tracking-widest uppercase text-sm mb-3">
            Book Online
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-salon-charcoal mb-4">
            Reserve your spot
          </h2>
          <p className="text-salon-muted leading-relaxed">
            Fill out the form below and we&apos;ll get back to you within 24 hours to confirm
            your appointment.
          </p>
          {!isSheetsConfigured() && (
            <p className="mt-4 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
              Demo mode: add your Google Apps Script URL to <code className="text-xs">.env</code> to
              save bookings to Google Sheets.
            </p>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 bg-salon-cream/40 rounded-3xl border border-salon-sand/80 p-6 sm:p-8 shadow-sm"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label htmlFor="name" className="block text-sm font-medium text-salon-charcoal mb-1.5">
                Full name *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
                placeholder="Jane Smith"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-salon-charcoal mb-1.5">
                Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                className={inputClass}
                placeholder="you@email.com"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-salon-charcoal mb-1.5">
                Phone *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                value={form.phone}
                onChange={handleChange}
                className={inputClass}
                placeholder="(555) 123-4567"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="service" className="block text-sm font-medium text-salon-charcoal mb-1.5">
                Service *
              </label>
              <select
                id="service"
                name="service"
                required
                value={form.service}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select a service</option>
                {bookingServices.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="date" className="block text-sm font-medium text-salon-charcoal mb-1.5">
                Preferred date *
              </label>
              <input
                id="date"
                name="date"
                type="date"
                required
                min={getMinDate()}
                value={form.date}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="time" className="block text-sm font-medium text-salon-charcoal mb-1.5">
                Preferred time *
              </label>
              <select
                id="time"
                name="time"
                required
                value={form.time}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select a time</option>
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="notes" className="block text-sm font-medium text-salon-charcoal mb-1.5">
                Notes (optional)
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                value={form.notes}
                onChange={handleChange}
                className={`${inputClass} resize-none`}
                placeholder="Allergies, stylist preference, special requests..."
              />
            </div>
          </div>

          {message && (
            <div
              role="alert"
              className={`rounded-xl px-4 py-3 text-sm ${
                status === 'success'
                  ? 'bg-green-50 text-green-800 border border-green-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full py-4 rounded-full bg-salon-charcoal text-salon-cream font-medium hover:bg-salon-gold transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === 'loading' ? 'Sending…' : 'Request Appointment'}
          </button>
        </form>
      </div>
    </section>
  )
}
