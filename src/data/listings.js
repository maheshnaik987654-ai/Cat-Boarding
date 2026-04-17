const img = {
  hostel1:
    'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1400&q=80',
  hostel2:
    'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1400&q=80',
  hostel3:
    'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=1400&q=80',
  lounge:
    'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=1400&q=80',
  room:
    'https://images.unsplash.com/photo-1511275539165-cc46b51ee89a?auto=format&fit=crop&w=1400&q=80',
  carrier:
    'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=1400&q=80',
  interior1:
    'https://images.unsplash.com/photo-1546554137-f86b9593a222?auto=format&fit=crop&w=1400&q=80',
  interior2:
    'https://images.unsplash.com/photo-1525253013412-55c1a69a5738?auto=format&fit=crop&w=1400&q=80',
  interior3:
    'https://images.unsplash.com/photo-1558944351-cf9dcb9b6a66?auto=format&fit=crop&w=1400&q=80',
}

function breakdown(total, weights) {
  const keys = [5, 4, 3, 2, 1]
  const raw = keys.map((k, idx) => Math.round(total * (weights[idx] || 0)))
  const diff = total - raw.reduce((a, b) => a + b, 0)
  raw[0] += diff
  return { 5: raw[0], 4: raw[1], 3: raw[2], 2: raw[3], 1: raw[4] }
}

export const listings = [
  {
    id: 'cat-boarding-blr-1',
    name: 'Cat Boarding',
    category: 'Cat Boarding',
    city: 'Bangalore',
    area: 'Bangalore',
    address: 'Bangalore, Karnataka',
    rating: 4.8,
    reviewsCount: 128,
    distanceKm: 3.2,
    priceLevel: 2,
    priceLabel: '₹₹',
    pricePerDayMin: 400,
    pricePerDayMax: 500,
    tags: [
      'Cat Only',
      'Clean Rooms',
      'Daily Updates',
      'CCTV',
      'Quiet Rooms',
      'Fresh Water',
      'Litter Included',
      'Medication Support',
    ],
    phone: '8520977320',
    whatsapp: '8520977320',
    description:
      'Cat-only boarding in Bangalore with clean, calm rooms and a routine designed to reduce stress. We provide daily updates, consistent feeding schedules, and careful handling focused on comfort and hygiene.',
    highlights: [
      'Cat-only environment (no dogs)',
      'Clean rooms with daily sanitation',
      'CCTV monitoring in common areas',
      'Daily photo/video updates on request',
      'Fresh water and litter included',
      'Medication support as per schedule',
      'Quiet hours to help anxious cats settle',
      'Flexible feeding as per your instructions',
    ],
    images: [
      img.interior1,
      img.interior2,
      img.interior3,
      img.room,
      img.lounge,
      img.hostel1,
      img.hostel2,
    ],
    ratingBreakdown: breakdown(128, [0.78, 0.14, 0.05, 0.02, 0.01]),
  },
]

export const cityOptions = ['Bangalore']

export const categoryOptions = ['Cat Boarding']

