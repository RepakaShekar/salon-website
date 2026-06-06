export const serviceCategories = [
  {
    id: 'hair',
    title: 'Hair',
    icon: '✂️',
    description: 'Cuts, color, styling, and treatments tailored to your hair type.',
    services: [
      'Women\'s Cut & Blowdry',
      'Men\'s Cut',
      'Full Color & Highlights',
      'Balayage',
      'Keratin Treatment',
      'Bridal Styling',
    ],
  },
  {
    id: 'nails',
    title: 'Nails',
    icon: '💅',
    description: 'Manicures, pedicures, and nail art with premium products.',
    services: [
      'Classic Manicure',
      'Gel Manicure',
      'Spa Pedicure',
      'Nail Art Add-on',
      'Acrylic Full Set',
      'Polish Change',
    ],
  },
  {
    id: 'skin',
    title: 'Skincare',
    icon: '✨',
    description: 'Facials and treatments for glowing, healthy skin.',
    services: [
      'Express Facial',
      'Deep Cleansing Facial',
      'Anti-Aging Treatment',
      'Hydrating Glow Facial',
      'Brow & Lash Tint',
      'Waxing (Face & Body)',
    ],
  },
  {
    id: 'spa',
    title: 'Spa & Wellness',
    icon: '🌿',
    description: 'Relaxation packages to restore body and mind.',
    services: [
      'Swedish Massage (60 min)',
      'Hot Stone Massage',
      'Aromatherapy Session',
      'Scalp Treatment',
      'Couples Package',
      'Express Head & Neck',
    ],
  },
]

export const pricingTiers = [
  {
    category: 'Hair',
    items: [
      { name: 'Women\'s Cut & Style', price: 65, duration: '60 min' },
      { name: 'Men\'s Cut', price: 35, duration: '30 min' },
      { name: 'Root Touch-Up', price: 85, duration: '90 min' },
      { name: 'Full Highlights', price: 145, duration: '2–3 hrs' },
      { name: 'Balayage', price: 175, duration: '3 hrs' },
      { name: 'Keratin Treatment', price: 220, duration: '2.5 hrs' },
    ],
  },
  {
    category: 'Nails',
    items: [
      { name: 'Classic Manicure', price: 28, duration: '30 min' },
      { name: 'Gel Manicure', price: 42, duration: '45 min' },
      { name: 'Spa Pedicure', price: 55, duration: '60 min' },
      { name: 'Gel Pedicure', price: 58, duration: '60 min' },
      { name: 'Acrylic Full Set', price: 65, duration: '75 min' },
      { name: 'Nail Art (per nail)', price: 5, duration: 'add-on' },
    ],
  },
  {
    category: 'Skincare',
    items: [
      { name: 'Express Facial', price: 55, duration: '30 min' },
      { name: 'Signature Facial', price: 85, duration: '60 min' },
      { name: 'Anti-Aging Facial', price: 110, duration: '75 min' },
      { name: 'Brow Shape & Tint', price: 35, duration: '25 min' },
      { name: 'Lash Lift & Tint', price: 75, duration: '45 min' },
      { name: 'Full Leg Wax', price: 48, duration: '40 min' },
    ],
  },
  {
    category: 'Spa',
    items: [
      { name: 'Swedish Massage', price: 90, duration: '60 min' },
      { name: 'Deep Tissue Massage', price: 105, duration: '60 min' },
      { name: 'Hot Stone Massage', price: 120, duration: '75 min' },
      { name: 'Couples Massage', price: 200, duration: '60 min' },
      { name: 'Scalp Treatment', price: 45, duration: '30 min' },
      { name: 'Day Spa Package', price: 249, duration: '3 hrs' },
    ],
  },
]

export const timeSlots = [
  '9:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '6:00 PM',
]

export const bookingServices = pricingTiers.flatMap((tier) =>
  tier.items.map((item) => ({
    value: `${tier.category} — ${item.name}`,
    label: `${item.name} (${tier.category}) — $${item.price}`,
  }))
)
