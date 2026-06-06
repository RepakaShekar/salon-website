import { serviceCategories } from '../data/services'

export default function Services() {
  return (
    <section id="services" className="section-padding bg-white border-t border-salon-sand/40">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-salon-gold font-medium tracking-widest uppercase text-sm mb-3">
            Our Services
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-salon-charcoal mb-4">
            Crafted for you
          </h2>
          <p className="text-salon-muted leading-relaxed">
            From everyday refresh to special occasions, our stylists and therapists deliver
            personalized care using premium products.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCategories.map((category) => (
            <article
              key={category.id}
              className="group rounded-2xl border border-salon-sand/80 bg-salon-cream/50 p-6 hover:shadow-lg hover:border-salon-rose/40 transition-all duration-300"
            >
              <span className="text-4xl mb-4 block" role="img" aria-hidden>
                {category.icon}
              </span>
              <h3 className="font-display text-2xl font-semibold text-salon-charcoal mb-2">
                {category.title}
              </h3>
              <p className="text-sm text-salon-muted mb-5 leading-relaxed">
                {category.description}
              </p>
              <ul className="space-y-2">
                {category.services.map((service) => (
                  <li
                    key={service}
                    className="text-sm text-salon-charcoal/80 flex items-start gap-2"
                  >
                    <span className="text-salon-gold mt-0.5">•</span>
                    {service}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
