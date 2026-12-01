import { Destination } from '../models/destination.model';

export const MOCK_DESTINATIONS: Destination[] = [
  {
    id: 'dest-1',
    name: 'Santorini',
    country: 'Greece',
    region: 'Europe',
    category: 'Beach',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Perched high above the Aegean Sea, Santorini mesmerizes with its iconic whitewashed caldera villages, cobalt-blue domes, volcanic black sand shores, and world-renowned golden sunsets over Oia.',
    shortDescription: 'Caldera cliffs, whitewashed luxury retreats, and ethereal Aegean sunsets.',
    rating: 4.9,
    reviewCount: 382,
    startingPrice: 1850,
    packagesCount: 4,
    popular: true,
    featured: true,
    status: 'Active',
    bestTimeToVisit: 'April – October',
    weather: '27°C / Sunny'
  },
  {
    id: 'dest-2',
    name: 'Kyoto',
    country: 'Japan',
    region: 'Asia',
    category: 'Cultural',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'The cultural heart of Japan, Kyoto boasts over a thousand classical Buddhist temples, gardens of sculpted moss and stone, imperial palaces, and historic geisha quarters in Gion.',
    shortDescription: 'Centuries-old Zen temples, bamboo groves, and meditative tea rituals.',
    rating: 4.9,
    reviewCount: 429,
    startingPrice: 2200,
    packagesCount: 5,
    popular: true,
    featured: true,
    status: 'Active',
    bestTimeToVisit: 'March – May & Oct – Nov',
    weather: '22°C / Mild'
  },
  {
    id: 'dest-3',
    name: 'Swiss Alps',
    country: 'Switzerland',
    region: 'Europe',
    category: 'Mountain',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'From the pyramidal crown of the Matterhorn to alpine meadows carpeted with edelweiss, Switzerland offers world-class glacier skiing, panoramic cogwheel railways, and ultra-luxe chalets.',
    shortDescription: 'Dramatic alpine peaks, panoramic railways, and secluded glacier lodges.',
    rating: 4.8,
    reviewCount: 310,
    startingPrice: 3100,
    packagesCount: 3,
    popular: true,
    featured: true,
    status: 'Active',
    bestTimeToVisit: 'Dec – March & June – Sept',
    weather: '18°C / Crisp'
  },
  {
    id: 'dest-4',
    name: 'Amalfi Coast',
    country: 'Italy',
    region: 'Europe',
    category: 'Luxury',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Pastel-tinted villas cascading down vertical limestone cliffs into the Tyrrhenian Sea, fragrant lemon groves of Positano, and private Riva boat charters cruising to Capri.',
    shortDescription: 'Dramatic cliffs, pastel seaside villages, and sun-soaked Mediterranean glamour.',
    rating: 4.9,
    reviewCount: 295,
    startingPrice: 2850,
    packagesCount: 4,
    popular: true,
    featured: false,
    status: 'Active',
    bestTimeToVisit: 'May – September',
    weather: '26°C / Warm'
  },
  {
    id: 'dest-5',
    name: 'Bali',
    country: 'Indonesia',
    region: 'Asia',
    category: 'Beach',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'The Island of the Gods delivers spiritual sanctuary, emerald rice terraces of Tegallalang, volcanic sunrise treks, and ultra-private cliffside villas in Uluwatu.',
    shortDescription: 'Emerald jungles, sacred water temples, and cliff-top ocean retreats.',
    rating: 4.8,
    reviewCount: 450,
    startingPrice: 1250,
    packagesCount: 6,
    popular: true,
    featured: true,
    status: 'Active',
    bestTimeToVisit: 'April – October',
    weather: '29°C / Tropical'
  },
  {
    id: 'dest-6',
    name: 'Serengeti & Masai Mara',
    country: 'Tanzania & Kenya',
    region: 'Africa',
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Witness millions of wildebeest and zebras traverse crocodile-infested rivers in the Great Migration. Private safari camps with hot air balloon flights at sunrise.',
    shortDescription: 'The Great Migration, apex predators, and luxury tented savannas.',
    rating: 5.0,
    reviewCount: 184,
    startingPrice: 4200,
    packagesCount: 3,
    popular: false,
    featured: true,
    status: 'Active',
    bestTimeToVisit: 'July – October',
    weather: '25°C / Dry'
  },
  {
    id: 'dest-7',
    name: 'Machu Picchu',
    country: 'Peru',
    region: 'Americas',
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Trek the legendary Inca Trail through misty cloud forests to emerge at the Sun Gate above the enigmatic 15th-century Inca citadel nestled between rugged Andean peaks.',
    shortDescription: 'Inca cloud forest citadel, sacred valley ruins, and Andean heritage.',
    rating: 4.9,
    reviewCount: 320,
    startingPrice: 1950,
    packagesCount: 3,
    popular: true,
    featured: false,
    status: 'Active',
    bestTimeToVisit: 'May – September',
    weather: '20°C / Sunny'
  },
  {
    id: 'dest-8',
    name: 'Maldives',
    country: 'Maldives',
    region: 'Asia',
    category: 'Luxury',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Overwater bungalows suspended above crystalline turquoise lagoons, private coral atolls, glass-bottom spas, and Michelin-caliber dining beneath the sea surface.',
    shortDescription: 'Private coral atolls, overwater villas, and crystalline lagoons.',
    rating: 5.0,
    reviewCount: 512,
    startingPrice: 3800,
    packagesCount: 4,
    popular: true,
    featured: true,
    status: 'Active',
    bestTimeToVisit: 'November – April',
    weather: '30°C / Tropical'
  }
];

