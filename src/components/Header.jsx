import { useState, useEffect } from 'react'

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#booking', label: 'Book Now' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-salon-sand/50'
          : 'bg-salon-cream/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[4.5rem]">
          <a
            href="#"
            className="font-display text-2xl md:text-[1.75rem] font-semibold tracking-wide text-salon-charcoal"
          >
            Lumière<span className="text-salon-gold">.</span>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-salon-muted hover:text-salon-charcoal transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#booking"
              className="inline-flex items-center px-5 py-2.5 rounded-full bg-salon-charcoal text-salon-cream text-sm font-medium hover:bg-salon-gold transition-colors"
            >
              Book Appointment
            </a>
          </nav>

          <button
            type="button"
            className="md:hidden p-2.5 rounded-xl text-salon-charcoal hover:bg-salon-sand/60 border border-transparent hover:border-salon-sand"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-salon-sand bg-white px-4 py-5 space-y-1 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="block py-3 px-3 rounded-xl text-salon-charcoal font-medium hover:bg-salon-cream"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={closeMenu}
            className="block mt-2 py-3.5 text-center rounded-full bg-salon-charcoal text-salon-cream font-medium"
          >
            Book Appointment
          </a>
        </div>
      )}
    </header>
  )
}
