import { useState } from 'react'
import { pricingTiers } from '../data/services'

export default function Pricing() {
  const [activeTab, setActiveTab] = useState(0)
  const active = pricingTiers[activeTab]

  return (
    <section id="pricing" className="section-padding bg-salon-cream">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-salon-gold font-medium tracking-widest uppercase text-sm mb-3">
            Pricing
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-salon-charcoal mb-4">
            Transparent rates
          </h2>
          <p className="text-salon-muted leading-relaxed">
            No surprises — all prices listed before you book. Consultations for color
            services are complimentary.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {pricingTiers.map((tier, index) => (
            <button
              key={tier.category}
              type="button"
              onClick={() => setActiveTab(index)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === index
                  ? 'bg-salon-charcoal text-salon-cream shadow-md'
                  : 'bg-white text-salon-muted hover:text-salon-charcoal border border-salon-sand'
              }`}
            >
              {tier.category}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-3xl border border-salon-sand/80 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-salon-sand/30 border-b border-salon-sand/60">
            <h3 className="font-display text-2xl font-semibold text-salon-charcoal">
              {active.category}
            </h3>
          </div>
          <ul className="divide-y divide-salon-sand/60">
            {active.items.map((item) => (
              <li
                key={item.name}
                className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-salon-cream/50 transition-colors"
              >
                <div>
                  <p className="font-medium text-salon-charcoal">{item.name}</p>
                  <p className="text-sm text-salon-muted">{item.duration}</p>
                </div>
                <p className="font-display text-2xl font-semibold text-salon-gold shrink-0">
                  ${item.price}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-center text-sm text-salon-muted mt-6">
          Prices may vary for long or thick hair. Gratuity appreciated but never required.
        </p>
      </div>
    </section>
  )
}
