import { useState } from 'react'

const highlights = [
  { label: 'Expert stylists', value: '12+' },
  { label: 'Services', value: '40+' },
  { label: 'Client rating', value: '4.9★' },
]

const HERO_SOURCES = [
  '/hero.jpg',
  '/hero.svg',
  'https://images.unsplash.com/photo-1633681926022-84c23edc8fde?w=1200&q=85&auto=format&fit=crop',
]

export default function Hero() {
  const [sourceIndex, setSourceIndex] = useState(0)
  const imgSrc = HERO_SOURCES[sourceIndex]

  const handleImageError = () => {
    setSourceIndex((i) => (i < HERO_SOURCES.length - 1 ? i + 1 : i))
  }

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-salon-cream" aria-hidden />
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #E8DFD4 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden
      />
      <div
        className="absolute top-0 right-0 w-[min(100%,520px)] h-[min(80vh,640px)] bg-gradient-to-bl from-salon-rose/25 via-salon-sand/20 to-transparent rounded-bl-[4rem] pointer-events-none"
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-32 md:pt-32 md:pb-36 lg:pt-36 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-salon-sand text-salon-muted text-xs sm:text-sm font-medium mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden />
              Now booking — Tue through Sun
            </span>

            <h1 className="font-display text-[2.75rem] leading-[1.1] sm:text-6xl lg:text-[4.25rem] font-semibold text-salon-charcoal mb-5">
              Where beauty
              <span className="block italic text-salon-gold mt-1">meets calm</span>
            </h1>

            <p className="text-base sm:text-lg text-salon-muted max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
              Hair, nails, skincare, and spa in one welcoming studio. Book online in
              minutes — we&apos;ll confirm your visit within 24 hours.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start mb-10">
              <a
                href="#booking"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-salon-charcoal text-salon-cream font-medium hover:bg-salon-gold transition-colors shadow-lg shadow-salon-charcoal/15"
              >
                Book Your Visit
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-white border border-salon-sand text-salon-charcoal font-medium hover:border-salon-gold hover:text-salon-gold transition-colors shadow-sm"
              >
                View Services
              </a>
            </div>

            <ul className="grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0">
              {highlights.map((item) => (
                <li
                  key={item.label}
                  className="rounded-2xl bg-white/90 border border-salon-sand/80 px-3 py-4 shadow-sm"
                >
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-salon-gold leading-none">
                    {item.value}
                  </p>
                  <p className="text-[11px] sm:text-xs text-salon-muted mt-1.5 leading-tight">
                    {item.label}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 relative mt-2 lg:mt-0">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none pb-20 sm:pb-16 lg:pb-20">
              {/* Image frame — min-height ensures visible area even before load */}
              <div className="relative w-full min-h-[320px] sm:min-h-[380px] lg:min-h-[480px] rounded-[2rem] overflow-hidden shadow-2xl shadow-salon-charcoal/20 border border-salon-sand/80 bg-salon-sand">
                <img
                  src={imgSrc}
                  alt="Modern salon interior with styling stations"
                  className="block w-full h-full min-h-[320px] sm:min-h-[380px] lg:min-h-[480px] object-cover object-center"
                  loading="eager"
                  decoding="async"
                  onError={handleImageError}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-salon-charcoal/75 via-salon-charcoal/15 to-transparent pointer-events-none"
                  aria-hidden
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-left z-10">
                  <p className="font-display text-2xl sm:text-3xl text-white italic">
                    Open Tue – Sun
                  </p>
                  <p className="text-white/90 text-sm mt-1">9:00 AM – 7:00 PM · Downtown</p>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 flex gap-3 justify-center sm:justify-end sm:pr-2 z-20">
                <div className="flex-1 sm:flex-none max-w-[160px] bg-white rounded-2xl px-5 py-4 shadow-xl border border-salon-sand/60">
                  <p className="font-display text-3xl font-semibold text-salon-gold">500+</p>
                  <p className="text-xs text-salon-muted mt-0.5">Happy clients</p>
                </div>
                <div className="flex-1 sm:flex-none max-w-[160px] bg-salon-charcoal text-salon-cream rounded-2xl px-5 py-4 shadow-xl">
                  <p className="text-xs uppercase tracking-wider text-salon-gold mb-1">New guest</p>
                  <p className="text-sm font-medium leading-snug">15% off first visit</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
