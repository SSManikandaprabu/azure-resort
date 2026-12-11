export const NAV_LINKS = [
  { label: 'The Island', href: '#island' },
  { label: 'Villas', href: '#villas' },
  { label: 'Experiences', href: '#ocean' },
  { label: 'Dining', href: '#dining' },
  { label: 'Wellness', href: '#wellness' },
  { label: 'Reserve', href: '#reserve' },
];

export const VILLAS = [
  {
    id: 'overwater',
    number: '01',
    name: 'Overwater Villa',
    tagline: 'Suspended above the crystalline lagoon',
    size: '280 SQM',
    guests: '2 Guests',
    pool: '12m Infinity Plunge',
    rate: '$3,400 / night',
    image: '/images/villa-overwater.jpg',
    description:
      'Set along a private timber walkway above translucent turquoise waters, each overwater sanctuary features hand-carved teak decks, a glass-floored horizon lounge, and direct steps into the living reef.',
    highlights: [
      'Private 12-meter saltwater infinity plunge pool',
      'Direct lagoon access & overwater catamaran hammock',
      '24-hour dedicated island host & private wine cellar',
    ],
  },
  {
    id: 'beachfront',
    number: '02',
    name: 'Beachfront Residence',
    tagline: 'Secluded within swaying coastal palms',
    size: '360 SQM',
    guests: '4 Guests',
    pool: '15m Lap Pool',
    rate: '$4,200 / night',
    image: '/images/villa-beachfront.jpg',
    description:
      'Tucked behind lush sea-grape foliage and opening directly onto untouched powdery white sand, the Beachfront Residence blurs indoor-outdoor living with limestone pavilions and open-sky garden showers.',
    highlights: [
      'Private stretch of 40-meter virgin white sand beach',
      'Sunken starlight firepit & outdoor rain shower',
      'Bespoke open-air dining pavilion for sunset feasts',
    ],
  },
  {
    id: 'infinity',
    number: '03',
    name: 'Private Infinity Pool Villa',
    tagline: 'Where architecture meets the horizon',
    size: '450 SQM',
    guests: '4 Guests',
    pool: '20m Horizon Pool',
    rate: '$5,800 / night',
    image: '/images/villa-infinity.jpg',
    description:
      'Commanding uninterrupted western sunset views across the Indian Ocean, this architectural retreat pairs cantilevered stone terraces with floor-to-ceiling retracting glass walls.',
    highlights: [
      '20-meter cantilevered horizon pool with sunken bar',
      'Private spa treatment suite & Himalayan salt sauna',
      'Acoustic-insulated cinema lounge & curated vinyl library',
    ],
  },
  {
    id: 'presidential',
    number: '04',
    name: 'Presidential Ocean Residence',
    tagline: 'An autonomous private estate at sea',
    size: '980 SQM',
    guests: '8 Guests',
    pool: '32m Dual Infinity Pools',
    rate: '$14,500 / night',
    image: '/images/villa-presidential.jpg',
    description:
      'Positioned at the furthest tip of the crescent atoll, our flagship three-pavilion estate includes a private yacht jetty, resident Michelin-trained chef, and total horizon privacy.',
    highlights: [
      'Private yacht berth & dedicated crewed tender',
      'Resident private chef, sommelier & wellness therapist',
      'Two 32-meter infinity pools, private gym & overwater bar',
    ],
  },
];

export const OCEAN_CHAPTERS = [
  {
    index: '01',
    title: 'Living Coral Sanctuaries',
    subtitle: 'Underwater Reefs',
    image: '/images/ocean-reef.jpg',
    caption:
      'Descend into a kaleidoscopic world of untouched staghorn coral, anthias clouds, and protected marine biodiversity steps from your terrace.',
    depth: '3m – 18m · Visibility 35m',
  },
  {
    index: '02',
    title: 'Sovereign Atoll Voyages',
    subtitle: 'Private Superyacht',
    image: '/images/ocean-yacht.jpg',
    caption:
      'Chart unknown outer atolls aboard our 92-foot custom Azure yacht, complete with onboard diving master and chilled vintage Champagne.',
    depth: 'Baa & Noonu Atolls',
  },
  {
    index: '03',
    title: 'Drift with Sea Turtles',
    subtitle: 'Crystal Lagoon Snorkeling',
    image: '/images/ocean-snorkel.jpg',
    caption:
      'Glide effortlessly over sun-dappled sandbars alongside hawksbill turtles and eagle rays in waters warm as silk.',
    depth: 'House Reef Lagoon',
  },
  {
    index: '04',
    title: 'Amber Horizon Passages',
    subtitle: 'Sunset Sailing',
    image: '/images/ocean-sailing.jpg',
    caption:
      'As the Indian Ocean turns to molten gold, catch the trade winds on our bespoke catamaran with artisanal canapés and live acoustic strings.',
    depth: '17:30 – 19:30 Daily',
  },
  {
    index: '05',
    title: 'Suspended Horizon Waters',
    subtitle: 'Ocean-View Infinity Pools',
    image: '/images/ocean-pool.jpg',
    caption:
      'Saltwater infinity edges engineered to vanish seamlessly into the deep sapphire expanse of the Indian Ocean.',
    depth: 'Zero-Edge Saltwater',
  },
];

export const DINING_VENUES = [
  {
    id: 'mare',
    name: 'MARE — Overwater Tasting Room',
    course: 'Oceanfront Fine Dining',
    image: '/images/dining-ocean.jpg',
    description:
      'Twelve tables suspended over lantern-lit waters. Chef Matteo Bellini crafts an eight-course coastal tasting menu celebrating line-caught reef fish, Hokkaido uni, and biodynamic island botanicals.',
  },
  {
    id: 'shore',
    name: 'SHORE — Sunken Sand & Flame',
    course: 'Private Beach Dinners',
    image: '/images/dining-beach.jpg',
    description:
      'Carved directly into the cooling evening tide line, illuminated by two hundred hand-poured beeswax candles and accompanied only by the rhythm of the surf.',
  },
  {
    id: 'atelier',
    name: 'THE CELLAR — Culinary Atelier',
    course: 'Gourmet Cuisine & Grand Cru',
    image: '/images/dining-cuisine.jpg',
    description:
      'Rare vintages paired with Maldivian yellowfin crudo, smoked coconut emulsion, and hand-harvested sea salt crystals in an intimate gastronomic ritual.',
  },
  {
    id: 'timber',
    name: 'SOLIS — Architectural Pavilion',
    course: 'Sunset & Twilight Dining',
    image: '/images/dining-interior.jpg',
    description:
      'Beneath sculptural vaulted Burmese teak, guests gather at dusk for wood-fired lobster, dry-aged wagyu, and panoramic views of the darkening horizon.',
  },
];

export const WELLNESS_SPACES = [
  {
    id: 'spa',
    label: '01 / OVERWATER SPA',
    title: 'Ocean-Facing Treatment Suites',
    image: '/images/wellness-spa.jpg',
    description:
      'Sheer ivory linen billows in the trade winds as Ayurvedic and marine-mineral therapies unfold to the hypnotic cadence of waves beneath the floor.',
  },
  {
    id: 'yoga',
    label: '02 / SUNRISE PAVILION',
    title: 'Open-Air Horizon Yoga',
    image: '/images/wellness-yoga.jpg',
    description:
      'Greet first light on a cantilevered timber deck above glassy lagoon waters with private breathwork, sound-bowl healing, and restorative movement.',
  },
  {
    id: 'vitality',
    label: '03 / BOTANICAL SANCTUARY',
    title: 'Private Wellness & Vitality Pools',
    image: '/images/wellness-pool.jpg',
    description:
      'Hidden behind coral-stone walls and tropical ferns, warm hydrotherapy plunge pools and cold-immersion basins restore circadian balance.',
  },
];

export const EXPERIENCES = [
  {
    id: 'yacht-journey',
    tag: 'VOYAGE',
    title: 'Private Yacht Journeys',
    duration: 'Full Day · Bespoke Route',
    image: '/images/exp-yacht.jpg',
    description: 'Breakfast on the bow deck while cruising past uninhabited emerald atolls.',
  },
  {
    id: 'sunset-sandbar',
    tag: 'DUSK',
    title: 'Private Sunset Rituals',
    duration: 'Evening · Virgin Sandbar',
    image: '/images/exp-sunset.jpg',
    description: 'Walk barefoot across a disappearing tidal sandbar as sky and sea ignite in gold.',
  },
  {
    id: 'scuba-expedition',
    tag: 'DEEP',
    title: 'Manta & Coral Scuba Diving',
    duration: '3 Hours · PADI Private Master',
    image: '/images/exp-scuba.jpg',
    description: 'Guided deep-channel dives alongside oceanic manta rays and pristine coral walls.',
  },
  {
    id: 'beach-cinema',
    tag: 'NOCTURNE',
    title: 'Starlight Beach Cinema',
    duration: '20:30 · Private Cove',
    image: '/images/exp-cinema.jpg',
    description: 'Classic cinema projected beneath the Milky Way with truffle popcorn and vintage champagne.',
  },
  {
    id: 'island-picnic',
    tag: 'CASTAWAY',
    title: 'Private Island Picnics',
    duration: 'Half Day · Uninhabited Atoll',
    image: '/images/exp-picnic.jpg',
    description: 'Dropped by tender onto your own temporary island with a shaded linen canopy and chef hamper.',
  },
  {
    id: 'helicopter-arrival',
    tag: 'ARRIVAL',
    title: 'Private Helicopter & Seaplane',
    duration: 'Direct from Malé · 35 Mins',
    image: '/images/exp-helicopter.jpg',
    description: 'Soar low over turquoise rings of coral directly to AZURE’s private overwater helipad.',
  },
];
