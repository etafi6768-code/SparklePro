export const servicesData = [
  {
    id: 'residential',
    title: 'Standard & Deep Residential',
    tagline: 'Immaculate homes, zero stress.',
    description: 'Our flagship service covering every inch of your living space. Dusting, vacuuming, kitchen degreasing, bathroom sanitization, and meticulous polishing.',
    price: 'From $149',
    duration: '2.5 - 5 hours',
    popular: true,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800&auto=format&fit=crop',
    features: [
      'All bedrooms & living areas dusted & polished',
      'Kitchen sink, counters, appliances exterior',
      'Bathrooms scrubbed, disinfected & shined',
      'Hard floors vacuumed & wet mopped',
      'Trash emptied & liners replaced',
      'Eco-friendly non-toxic supplies included'
    ]
  },
  {
    id: 'deep-clean',
    title: 'Comprehensive Deep Cleaning',
    tagline: 'The ultimate refresh for neglected spaces.',
    description: 'Recommended for first-time cleans or seasonal resets. We reach high corners, baseboards, window sills, inside cabinets, and hard-to-reach crevices.',
    price: 'From $249',
    duration: '4 - 7 hours',
    popular: false,
    image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=800&auto=format&fit=crop',
    features: [
      'Everything in Standard Cleaning',
      'Baseboards, doors & doorframes hand wiped',
      'Window sills & blinds dusting',
      'Interior window glass (reachable)',
      'Cabinet fronts & handles detailed',
      'Light switches & outlet covers sanitized'
    ]
  },
  {
    id: 'move-in-out',
    title: 'Move-In / Move-Out Clean',
    tagline: 'Guarantee your security deposit back.',
    description: 'An exhaustive top-to-bottom clean designed for empty homes. We ensure the property is immaculate for the next occupant or new homeowner.',
    price: 'From $329',
    duration: '5 - 8 hours',
    popular: false,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    features: [
      'Inside all empty closets & drawers',
      'Inside oven & refrigerator deep scrub',
      'All baseboards, moldings & vents wiped',
      'Bathroom tile grout scrubbing',
      'Complete wall spot check',
      'Deposit-back satisfaction guarantee'
    ]
  },
  {
    id: 'commercial',
    title: 'Commercial & Office Cleaning',
    tagline: 'Professional workspaces that inspire clients.',
    description: 'Customized janitorial and sanitation services for offices, medical practices, retail stores, and co-working spaces. Flexible daily or weekly schedules.',
    price: 'Custom Quote',
    duration: 'Scheduled',
    popular: false,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop',
    features: [
      'Desk sanitization & electronics dusting',
      'Conference rooms & reception polish',
      'Kitchenette & breakroom sterilization',
      'Restroom restocking & deep disinfection',
      'Carpet extraction & floor care',
      'Fully bonded, insured & background-checked'
    ]
  },
  {
    id: 'airbnb',
    title: 'Airbnb / Vacation Rental Turnover',
    tagline: '5-star cleanliness for superhost ratings.',
    description: 'Rapid turnaround service including linen laundering, staging, restocking guest amenities, and photographic quality checks.',
    price: 'From $120/turn',
    duration: '2 - 3 hours',
    popular: false,
    image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=800&auto=format&fit=crop',
    features: [
      'Same-day rapid turnaround available',
      'Linen washing, drying & hospital-grade folding',
      'Staging to exact property photos',
      'Consumable inventory tracking & restock',
      'Damage reporting with photo logs',
      'Smart lock key management integration'
    ]
  },
  {
    id: 'post-construction',
    title: 'Post-Construction Detail',
    tagline: 'Remove stubborn drywall dust & debris.',
    description: 'Specialized cleanup after remodeling or new builds. We eliminate microscopic dust films from every surface so your new space truly shines.',
    price: 'From $399',
    duration: '6 - 10 hours',
    popular: false,
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb18f24e9?q=80&w=800&auto=format&fit=crop',
    features: [
      'Fine drywall dust removal on all surfaces',
      'HVAC vent & return cover cleaning',
      'Sticker & adhesive residue removal',
      'Window frame paint splatter clean',
      'Heavy-duty HEPA vacuum filtration',
      'Ready-to-occupy final polish'
    ]
  }
];

export const pricingPackages = [
  {
    name: 'Weekly Refresh',
    badge: 'Most Popular',
    discount: 'Save 25%',
    priceMultiplier: 0.75,
    description: 'For busy professionals and families who love a perpetually pristine home.',
    features: [
      'Dedicated cleaner assigned',
      'Priority booking slots',
      'Includes green cleaning products',
      '100% Satisfaction Guarantee',
      'Free interior window touch-up quarterly'
    ]
  },
  {
    name: 'Bi-Weekly Clean',
    badge: 'Best Value',
    discount: 'Save 15%',
    priceMultiplier: 0.85,
    description: 'The golden standard for maintaining a consistently clean and healthy home.',
    features: [
      'Same trusted cleaner when possible',
      'Flexible reschedule policies',
      'Includes green cleaning products',
      '100% Satisfaction Guarantee',
      'Access to member-only rates'
    ]
  },
  {
    name: 'One-Time Clean',
    badge: 'Flexible',
    discount: 'Standard Rate',
    priceMultiplier: 1.0,
    description: 'Perfect for special events, seasonal deep cleans, or trying us out.',
    features: [
      'Comprehensive checklist',
      'All equipment & supplies brought',
      'Fully bonded & insured team',
      '100% Satisfaction Guarantee',
      'No subscription required'
    ]
  }
];

export const testimonialsData = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'Homeowner in Austin, TX',
    rating: 5,
    comment: 'SparklePro is absolute magic! With two toddlers and a golden retriever, our house gets chaotic. Their team arrives like a well-oiled machine and leaves our home smelling and looking immaculate.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    service: 'Bi-Weekly Residential'
  },
  {
    id: 2,
    name: 'Marcus Vance',
    role: 'Tech Startup Founder',
    rating: 5,
    comment: 'We hired SparklePro to clean our 4,500 sq ft downtown office space. The attention to detail is staggering. Glass conference tables gleam and kitchen areas are spotless every Monday morning.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    service: 'Commercial Office Cleaning'
  },
  {
    id: 3,
    name: 'Elena Rostova',
    role: 'Airbnb Superhost (4 properties)',
    rating: 5,
    comment: 'My Superhost rating jumped from 4.8 to 4.98 after switching to SparklePro for our turnovers. Their digital check-ins and photo updates give me complete peace of mind.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop',
    service: 'Vacation Rental Turnover'
  },
  {
    id: 4,
    name: 'David & Rachel Miller',
    role: 'Homeowners in Seattle, WA',
    rating: 5,
    comment: 'We had our move-out clean done by SparklePro and our landlord refunded our entire security deposit within 24 hours. Worth every single penny!',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    service: 'Move-Out Clean'
  }
];

export const galleryData = [
  {
    id: 1,
    title: 'Luxury Kitchen Deep Clean',
    category: 'Kitchen',
    beforeImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    description: 'Degreased stovetop, polished stainless steel appliances, and restored white quartz countertops to pristine shine.'
  },
  {
    id: 2,
    title: 'Modern Living Room Restoration',
    category: 'Living Area',
    beforeImage: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=800&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop',
    description: 'High dusting ceiling fans, meticulous furniture conditioning, and professional HEPA vacuuming of rugs and hardwood.'
  },
  {
    id: 3,
    title: 'Spa-Like Bathroom Sanitization',
    category: 'Bathroom',
    beforeImage: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=800&auto=format&fit=crop',
    description: 'Deep tile grout scrubbing, glass shower door mineral deposit removal, and hospital-grade fixture disinfection.'
  }
];

export const faqsData = [
  {
    question: 'Are your cleaners background-checked and insured?',
    answer: 'Yes, 100%. Every SparklePro cleaner undergoes rigorous background checks, reference verifications, and professional training. We also carry $2,000,000 in general liability insurance and bonding for your absolute peace of mind.'
  },
  {
    question: 'Do I need to be home during the cleaning appointment?',
    answer: 'Not at all! Many of our clients provide a lockbox code, garage keypad entry, or doorman key. You can come home to a sparkling clean house without disrupting your workday.'
  },
  {
    question: 'What cleaning supplies and equipment are used?',
    answer: 'We bring all professional-grade equipment and eco-friendly, non-toxic cleaning supplies that are safe for children and pets. If you have specific preferred products for hardwood or granite, just leave them out and our team will gladly use them.'
  },
  {
    question: 'What is your 100% Happiness Guarantee?',
    answer: 'Your satisfaction is our top priority. If you are not completely thrilled with any area of your clean, notify us within 24 hours and we will dispatch a supervisor to re-clean the area free of charge.'
  },
  {
    question: 'How does pricing work?',
    answer: 'Pricing is transparent and based on the number of bedrooms, bathrooms, and selected add-ons or frequency. You can use our instant price calculator above to get an exact quote in seconds.'
  }
];
