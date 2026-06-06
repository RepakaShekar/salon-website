export default function Footer() {
  return (
    <footer id="contact" className="bg-salon-charcoal text-salon-cream">
      <div className="max-w-6xl mx-auto section-padding pb-8">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <p className="font-display text-3xl font-semibold mb-3">
              Lumière<span className="text-salon-gold">.</span>
            </p>
            <p className="text-salon-sand/80 text-sm leading-relaxed">
              A boutique salon dedicated to helping you look and feel your best.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-salon-gold mb-3 uppercase tracking-wider text-xs">
              Visit us
            </h4>
            <address className="not-italic text-sm text-salon-sand/90 space-y-1">
              <p>124 Beauty Lane, Suite 200</p>
              <p>Downtown, Your City 10001</p>
              <p className="pt-2">
                <a href="tel:+15551234567" className="hover:text-white transition-colors">
                  (555) 123-4567
                </a>
              </p>
              <p>
                <a href="mailto:hello@lumiere-salon.com" className="hover:text-white transition-colors">
                  hello@lumiere-salon.com
                </a>
              </p>
            </address>
          </div>

          <div>
            <h4 className="font-medium text-salon-gold mb-3 uppercase tracking-wider text-xs">
              Hours
            </h4>
            <ul className="text-sm text-salon-sand/90 space-y-1">
              <li>Mon — Closed</li>
              <li>Tue – Fri — 9:00 AM – 7:00 PM</li>
              <li>Sat — 9:00 AM – 6:00 PM</li>
              <li>Sun — 10:00 AM – 4:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-salon-muted/30 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-salon-sand/60">
          <p>© {new Date().getFullYear()} Lumière Salon. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#pricing" className="hover:text-white transition-colors">
              Pricing
            </a>
            <a href="#booking" className="hover:text-white transition-colors">
              Book
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
