export const BUSINESS_INFO = {
  name: 'J&J Septic Services',
  city: 'Raleigh, NC',
  region: 'Wake County',
  phoneDisplay: '(919) 607-0150',
  phoneHref: 'tel:+19196070150',
  email: 'dispatch@jjsepticwake.com',
  facebookUrl: 'https://www.facebook.com',
  hours: '24/7 Emergency Dispatch • Mon–Sat Routine Service',
  serviceAreas: [
    'Raleigh',
    'Wake Forest',
    'Cary',
    'Apex',
    'Garner',
    'Knightdale',
    'Rolesville',
    'Holly Springs',
    'Fuquay-Varina',
    'Wendell',
    'Zebulon',
    'Morrisville',
  ],
}

export const PRICING_TIERS = [
  {
    id: '1000-gal',
    tankSize: '1,000 Gallon Tank',
    frequency: 'Every 3 Years',
    priceRange: '$350 - $450',
    idealFor: 'Typical 2–3 bedroom Wake County homes',
    included: [
      'Complete sludge, scum & effluent pump-out',
      'Inlet & outlet baffle integrity check',
      'Effluent filter rinse & inspection',
      'Drain field backflow verification',
    ],
    badge: 'Most Common Home Size',
  },
  {
    id: '1500-gal',
    tankSize: '1,500 Gallon Tank',
    frequency: 'Every 3 - 5 Years',
    priceRange: '$450 - $570',
    idealFor: '4+ bedroom residences & larger households',
    included: [
      'High-capacity vacuum pump-out (up to 1,500 gal)',
      'Dual-compartment wall & baffle inspection',
      'Effluent screen & distribution box check',
      'Digital service record for future home resale',
    ],
    badge: 'Large Family / Estate',
  },
]

export const SERVICES_LIST = [
  {
    slug: 'emergency',
    title: '24/7 Emergency Septic Pumping',
    tag: 'Priority Dispatch',
    summary:
      'Yard flooding, gurgling drains, or sudden sewage backups? Our vacuum trucks roll day and night across Wake County.',
    points: [
      'Rapid 90-minute average emergency response',
      'Immediate backup relief & tank evacuation',
      'Blockage & effluent filter clearing on site',
    ],
  },
  {
    slug: 'inspections',
    title: 'Real Estate Transfer Inspections',
    tag: 'Realtor Favorite',
    summary:
      'Fast web verification and thorough septic evaluations for Wake County buyers, sellers, and closing attorneys.',
    points: [
      'Same-week turnaround aligned with closing dates',
      'Baffle, tank wall & drain field stress check',
      'Clear digital report delivered to all closing parties',
    ],
  },
  {
    slug: 'routine',
    title: 'Routine Tank Pumping & Cleanouts',
    tag: 'Upfront Pricing',
    summary:
      'Scheduled 1,000 and 1,500 gallon cleanouts every 3–5 years to prevent costly drain field failure.',
    points: [
      'Transparent flat-range pricing with zero hidden fees',
      'Full tank drain-down — never just "skimming"',
      'Automatic 3-year maintenance reminder enrollment',
    ],
  },
  {
    slug: 'access',
    title: 'Tank Locating & Riser Installation',
    tag: 'Zero Mess',
    summary:
      'Unsure where your tank lid is buried? We locate buried lids cleanly and can install ground-level access risers.',
    points: [
      'Electronic tank & pipe locating with minimal turf impact',
      'Heavy-duty green ground-level safety risers',
      'Makes every future pumping fast and affordable',
    ],
  },
]

export const REVIEWS = [
  {
    id: 'rev-1',
    author: 'Wake Forest Homeowner',
    location: 'Wake Forest, NC',
    rating: 5,
    date: '2 weeks ago',
    service: '24/7 Emergency Pumping',
    featured: true,
    quote:
      'J&J came out within 90 minutes when our yard started flooding. Absolute lifesavers!',
  },
  {
    id: 'rev-2',
    author: 'Melissa T., Coldwell Banker Realtor',
    location: 'North Raleigh, NC',
    rating: 5,
    date: '1 month ago',
    service: 'Real Estate Inspection',
    featured: false,
    quote:
      'Booked a closing inspection online on Tuesday and had the complete report in hand before our Friday due-diligence deadline. Saved the closing!',
  },
  {
    id: 'rev-3',
    author: 'Marcus & Elena D.',
    location: 'Apex, NC',
    rating: 5,
    date: '1 month ago',
    service: '1,500 Gal Tank Pumping',
    featured: false,
    quote:
      'Upfront pricing matched the exact range on their website ($450-$570). Driver was respectful of our lawn and signed us up for the 3-year reminder.',
  },
  {
    id: 'rev-4',
    author: 'David K.',
    location: 'Knightdale, NC',
    rating: 5,
    date: '2 months ago',
    service: 'Backup Resolution',
    featured: false,
    quote:
      'Called at 10:30 PM when drains backed up after heavy rain. J&J answered immediately, cleared the clogged outlet filter, and pumped the tank clean.',
  },
]
