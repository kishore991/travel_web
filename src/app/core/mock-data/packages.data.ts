import { TourPackage } from '../models/package.model';

export const MOCK_PACKAGES: TourPackage[] = [
  {
    id: 'pkg-1',
    title: 'Santorini Sunset Odyssey & Private Yacht',
    subtitle: '7-Day Ultra-Luxury Aegean Escape',
    destinationId: 'dest-1',
    destinationName: 'Santorini',
    country: 'Greece',
    category: 'Luxury',
    durationDays: 7,
    durationNights: 6,
    price: 2450,
    originalPrice: 2850,
    discountPercentage: 14,
    rating: 4.9,
    reviewsCount: 128,
    featured: true,
    bestSeller: true,
    status: 'Active',
    thumbnail: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Experience the magic of Santorini from private infinity-pool caldera suites in Imerovigli and Oia. Includes private catamaran charter around volcanic hot springs, private wine tastings at cliffside vineyards, and helicopter transfer from Athens.',
    included: [
      '6 nights in 5-star cliffside cave suite with private heated plunge pool',
      'Private 50ft catamaran sunset cruise with chef-curated seafood dinner',
      'Daily champagne breakfast served on private terrace',
      'VIP luxury Mercedes-Benz chauffeur transfers',
      'Sommelier-guided volcanic wine tasting tour'
    ],
    excluded: [
      'International roundtrip flights',
      'Personal shopping expenses',
      'Travel cancellation insurance'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Paradise & Sunset Welcome Dinner',
        description: 'VIP meet & greet at Thira airport with private escort to your cliffside suite in Oia. Evening sunset cocktail reception on private terrace.',
        meals: ['Dinner'],
        hotel: 'Canaves Oia Suites (5★)'
      },
      {
        day: 2,
        title: 'Sailing the Caldera & Hot Springs',
        description: 'Board your private luxury catamaran for a voyage across the volcanic caldera, swimming in the sulfur thermal springs of Nea Kameni.',
        meals: ['Breakfast', 'Seafood Lunch'],
        hotel: 'Canaves Oia Suites (5★)'
      },
      {
        day: 3,
        title: 'Akrotiri Prehistoric Excavations & Vineyard Tour',
        description: 'Exclusive archaeologist-guided walkthrough of the Minoan ruins of Akrotiri, followed by 5-course wine pairing lunch.',
        meals: ['Breakfast', 'Lunch'],
        hotel: 'Canaves Oia Suites (5★)'
      },
      {
        day: 4,
        title: 'Fira to Oia Panoramic Cliff Walk',
        description: 'Scenic rim hike with private trekking guide capturing breathtaking vistas, followed by afternoon spa rejuvenation session.',
        meals: ['Breakfast'],
        hotel: 'Canaves Oia Suites (5★)'
      },
      {
        day: 5,
        title: 'Leisure Day on Black Pebble Perivolos Beach',
        description: 'Reserved daybeds at private beachfront club with seaside massage treatments and Mediterranean tapas.',
        meals: ['Breakfast', 'Cocktails'],
        hotel: 'Canaves Oia Suites (5★)'
      },
      {
        day: 6,
        title: 'Helicopter Aerial Tour & Michelin Farewell Gala',
        description: '20-minute private helicopter flight over the caldera rim, capped with an unforgettable 7-course dinner at Petra Restaurant.',
        meals: ['Breakfast', 'Gala Dinner'],
        hotel: 'Canaves Oia Suites (5★)'
      },
      {
        day: 7,
        title: 'Farewell Aegean & Departure',
        description: 'Champagne breakfast in bed before private Mercedes transfer to airport for onward journey.',
        meals: ['Breakfast'],
        hotel: 'Check-out'
      }
    ],
    groupSizeMax: 8,
    startDates: ['2026-05-15', '2026-06-01', '2026-07-10', '2026-08-14']
  },
  {
    id: 'pkg-2',
    title: 'Kyoto Zen Heritage & Geisha Culture',
    subtitle: '8-Day Immersive Cultural Pilgrimage',
    destinationId: 'dest-2',
    destinationName: 'Kyoto',
    country: 'Japan',
    category: 'Cultural',
    durationDays: 8,
    durationNights: 7,
    price: 3200,
    originalPrice: 3600,
    discountPercentage: 11,
    rating: 4.9,
    reviewsCount: 96,
    featured: true,
    bestSeller: false,
    status: 'Active',
    thumbnail: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Delve into Kyoto ancient traditions with master tea ceremonies in private sub-temples of Daitoku-ji, after-hours access to Fushimi Inari shrine, stay at a Michelin-rated Ryokan with private onsen, and an exclusive banquet with a Geiko in Gion.',
    included: [
      '7 nights luxury accommodation including 3 nights at traditional Hoshinoya Kyoto Ryokan',
      'Private kaiseki multi-course dinners prepared by master chefs',
      'Exclusive private evening audience with a Gion Geiko and Maiko',
      'First-class Shinkansen bullet train passes from Tokyo to Kyoto',
      'Private certified cultural historian guide throughout'
    ],
    excluded: [
      'International flights',
      'Custom kimono purchase',
      'Gratuities'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Kyoto & Ryokan Welcome',
        description: 'Private transfer from Kansai or Kyoto station to riverside ryokan in Arashiyama. Kaiseki dinner served in your room.',
        meals: ['Kaiseki Dinner'],
        hotel: 'Hoshinoya Kyoto (5★)'
      },
      {
        day: 2,
        title: 'Arashiyama Bamboo Grove & Tenryu-ji',
        description: 'Early morning private boat ride up the Oi River, solitary stroll through the bamboo forest, and Zen meditation.',
        meals: ['Breakfast', 'Lunch'],
        hotel: 'Hoshinoya Kyoto (5★)'
      },
      {
        day: 3,
        title: 'Fushimi Inari 10,000 Torii Gates & Sake Breweries',
        description: 'Sunrise ascent through the vermilion torii tunnels to mountain summit, followed by heritage sake tasting.',
        meals: ['Breakfast', 'Sake Lunch'],
        hotel: 'The Ritz-Carlton Kyoto (5★)'
      },
      {
        day: 4,
        title: 'Kinkaku-ji Golden Pavilion & Ryoan-ji Rock Garden',
        description: 'Private viewing of the gold-leaf Zen temple shimmering over pond, followed by contemplation of the 15 stones.',
        meals: ['Breakfast', 'Zen Lunch'],
        hotel: 'The Ritz-Carlton Kyoto (5★)'
      },
      {
        day: 5,
        title: 'Private Tea Ceremony with Grandmaster & Gion Walk',
        description: 'A 400-year lineage tea master demonstrates Urasenke tea art in a private tea house, followed by dusk lanterns in Gion.',
        meals: ['Breakfast', 'Matcha Sweets'],
        hotel: 'The Ritz-Carlton Kyoto (5★)'
      },
      {
        day: 6,
        title: 'Nara Deer Park & Todai-ji Giant Buddha',
        description: 'Day excursion to ancient Nara, hand-feeding sacred shika deer and marveling at the 15-meter bronze Daibutsu Buddha.',
        meals: ['Breakfast', 'Lunch'],
        hotel: 'The Ritz-Carlton Kyoto (5★)'
      },
      {
        day: 7,
        title: 'Exclusive Geiko Ochaya Banquet',
        description: 'Once-in-a-lifetime private dinner inside a Gion teahouse with traditional dance, shamisen music, and parlor games.',
        meals: ['Breakfast', 'Banquet Dinner'],
        hotel: 'The Ritz-Carlton Kyoto (5★)'
      },
      {
        day: 8,
        title: 'Sayonara Japan',
        description: 'Morning meditation, farewell breakfast, and private bullet train escort to Tokyo or Osaka airport.',
        meals: ['Breakfast'],
        hotel: 'Check-out'
      }
    ],
    groupSizeMax: 6,
    startDates: ['2026-04-10', '2026-05-02', '2026-10-15']
  },
  {
    id: 'pkg-3',
    title: 'Swiss Alps Grand Glacier & Matterhorn Safari',
    subtitle: '6-Day High Alpine Mountain Journey',
    destinationId: 'dest-3',
    destinationName: 'Swiss Alps',
    country: 'Switzerland',
    category: 'Mountain',
    durationDays: 6,
    durationNights: 5,
    price: 3600,
    originalPrice: 4100,
    discountPercentage: 12,
    rating: 4.8,
    reviewsCount: 84,
    featured: true,
    bestSeller: false,
    status: 'Active',
    thumbnail: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Traverse the most spectacular mountain landscapes on earth aboard the Glacier Express Excellence Class. Stay in luxury chalets in Zermatt and St. Moritz with private ski/hiking guides.',
    included: [
      '5 nights 5-star alpine resort lodging with panoramic mountain vistas',
      'Excellence Class Glacier Express first-class panoramic train journey',
      'Gornergrat cogwheel railway tickets with Matterhorn reflection views',
      'Private mountain guide for glacier trekking or heli-skiing',
      'Swiss fondue & raclette feast in historic rustic mountain hut'
    ],
    excluded: [
      'Flights into Zurich / Geneva',
      'Ski equipment rental',
      'Travel insurance'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Zurich to Zermatt via Alpine Valleys',
        description: 'Scenic first-class rail transfer into car-free Zermatt. Check into your chalet with direct terrace view of the Matterhorn.',
        meals: ['Dinner'],
        hotel: 'The Omnia Zermatt (5★)'
      },
      {
        day: 2,
        title: 'Gornergrat Railway & Glacier Palace',
        description: 'Ascend to 3,089 meters on Europe highest open-air cogwheel train. Walk inside the ancient glacier ice caves.',
        meals: ['Breakfast', 'Lunch'],
        hotel: 'The Omnia Zermatt (5★)'
      },
      {
        day: 3,
        title: 'Glacier Express Excellence Class to St. Moritz',
        description: 'Travel through 91 tunnels and across 291 bridges while savoring a 5-course gourmet meal with paired Swiss wines.',
        meals: ['Breakfast', '5-Course Lunch', 'High Tea'],
        hotel: 'Badrutt’s Palace St. Moritz (5★)'
      },
      {
        day: 4,
        title: 'Engadin Valley Lakes & Alpine Spa',
        description: 'Private horse-drawn carriage ride through snow-dusted valleys or summer flower fields, followed by thermal waters.',
        meals: ['Breakfast', 'Dinner'],
        hotel: 'Badrutt’s Palace St. Moritz (5★)'
      },
      {
        day: 5,
        title: 'Helicopter Glacier Flight & Farewell Banquet',
        description: 'Soar above the Bernina Massif glaciers before an exquisite farewell dinner at a 2-Michelin-star alpine dining room.',
        meals: ['Breakfast', 'Gala Dinner'],
        hotel: 'Badrutt’s Palace St. Moritz (5★)'
      },
      {
        day: 6,
        title: 'Departure via Zurich',
        description: 'First-class rail connection to Zurich Airport for your international return flight.',
        meals: ['Breakfast'],
        hotel: 'Check-out'
      }
    ],
    groupSizeMax: 10,
    startDates: ['2026-06-12', '2026-07-20', '2026-09-10']
  },
  {
    id: 'pkg-4',
    title: 'Bali Sacred Terraces & Uluwatu Clifftop Haven',
    subtitle: '7-Day Tropical Wellness & Spiritual Sanctuary',
    destinationId: 'dest-5',
    destinationName: 'Bali',
    country: 'Indonesia',
    category: 'Beach',
    durationDays: 7,
    durationNights: 6,
    price: 1650,
    originalPrice: 1950,
    discountPercentage: 15,
    rating: 4.8,
    reviewsCount: 142,
    featured: true,
    bestSeller: true,
    status: 'Active',
    thumbnail: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'A transformative retreat split between the spiritual jungle ravines of Ubud and the cliffside Indian Ocean oceanfront of Uluwatu. Private yoga, traditional Balinese water purification rituals, and floating breakfasts.',
    included: [
      '3 nights jungle pool villa in Ubud + 3 nights cliff villa in Uluwatu',
      'Daily private sunrise yoga and chakra sound healing session',
      'Tirta Empul holy spring water cleansing blessing with Balinese priest',
      'Private seafood candlelit dinner on the sands of Jimbaran Bay',
      'Daily floating breakfast in your private infinity pool'
    ],
    excluded: [
      'International flights',
      'Alcoholic beverages beyond welcome cocktails',
      'Visa on arrival fee'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Denpasar & Ubud Rainforest Welcome',
        description: 'Private chauffeur transfer into the heart of the Ubud highlands. Evening relaxation massage.',
        meals: ['Dinner'],
        hotel: 'Four Seasons Resort Bali at Sayan (5★)'
      },
      {
        day: 2,
        title: 'Tegallalang Rice Terraces & Holy Water Cleansing',
        description: 'Private walk among the emerald rice paddies followed by sacred purification ritual at Tirta Empul.',
        meals: ['Breakfast', 'Organic Lunch'],
        hotel: 'Four Seasons Resort Bali at Sayan (5★)'
      },
      {
        day: 3,
        title: 'Mount Batur Sunrise Jeep & Artisan Workshops',
        description: '4WD vintage Jeep drive up the volcanic caldera for sunrise, followed by private silver jewelry making.',
        meals: ['Breakfast', 'Lunch'],
        hotel: 'Four Seasons Resort Bali at Sayan (5★)'
      },
      {
        day: 4,
        title: 'Journey South to Uluwatu Clifftops',
        description: 'Transfer to dramatic southern limestone peninsula. Sunset cocktail at cliffside infinity pool.',
        meals: ['Breakfast', 'Cocktails'],
        hotel: 'Alila Villas Uluwatu (5★)'
      },
      {
        day: 5,
        title: 'Uluwatu Temple & Sunset Kecak Fire Dance',
        description: 'Perched 70 meters above crashing surf, witness the legendary trance Kecak performance at dusk.',
        meals: ['Breakfast', 'Dinner'],
        hotel: 'Alila Villas Uluwatu (5★)'
      },
      {
        day: 6,
        title: 'Private Yacht to Nusa Penida Crystal Bay',
        description: 'Charter cruise to swim with giant manta rays in turquoise waters and marvel at Kelingking T-Rex cliff.',
        meals: ['Breakfast', 'Picnic Lunch'],
        hotel: 'Alila Villas Uluwatu (5★)'
      },
      {
        day: 7,
        title: 'Farewell Bali',
        description: 'Final floating breakfast and spa treatment before VIP airport departure lounge escort.',
        meals: ['Breakfast'],
        hotel: 'Check-out'
      }
    ],
    groupSizeMax: 8,
    startDates: ['2026-05-10', '2026-06-15', '2026-08-01']
  },
  {
    id: 'pkg-5',
    title: 'Serengeti Migration & Ngorongoro Crater Safari',
    subtitle: '6-Day Wild Africa Luxury Tented Expedition',
    destinationId: 'dest-6',
    destinationName: 'Serengeti & Masai Mara',
    country: 'Tanzania & Kenya',
    category: 'Adventure',
    durationDays: 6,
    durationNights: 5,
    price: 4600,
    originalPrice: 5200,
    discountPercentage: 11,
    rating: 5.0,
    reviewsCount: 72,
    featured: true,
    bestSeller: false,
    status: 'Active',
    thumbnail: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'The definitive wildlife spectacle. Soar above Serengeti plains in a sunrise hot air balloon, track the Big Five in customized open-sided 4x4 land cruisers, and sleep under canvas suites.',
    included: [
      '5 nights all-inclusive in luxury tented camps with en-suite hot showers',
      'All game drive park conservation fees and Ngorongoro Crater permits',
      'Sunrise Serengeti hot air balloon flight with bush champagne breakfast',
      'Bush flight between Kilimanjaro and Serengeti airstrip',
      'Private certified silver-level safari naturalist guide'
    ],
    excluded: [
      'International flights',
      'Tanzania tourist visa',
      'Guide gratuities'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Bush Flight to Serengeti National Park',
        description: 'Scenic aerial flight landing on central Seronera bush strip. Afternoon game drive finding lion prides.',
        meals: ['Lunch', 'Bush Dinner'],
        hotel: 'Singita Faru Faru Lodge (5★)'
      },
      {
        day: 2,
        title: 'Tracking the Great Migration River Crossing',
        description: 'Full day tracking herds of wildebeest and zebra braving crocodile waters at the Mara River.',
        meals: ['Breakfast', 'Picnic Lunch', 'Dinner'],
        hotel: 'Singita Faru Faru Lodge (5★)'
      },
      {
        day: 3,
        title: 'Sunrise Hot Air Balloon Flight & Champagne Feast',
        description: 'Silent flight over the awakened savanna watching giraffe families, followed by white-linen bush dining.',
        meals: ['Breakfast', 'Lunch', 'Campfire Dinner'],
        hotel: 'Singita Faru Faru Lodge (5★)'
      },
      {
        day: 4,
        title: 'Descent into Ngorongoro Volcanic Crater',
        description: 'Drive down the 600-meter caldera walls into animal wonderland, tracking endangered black rhinos.',
        meals: ['Breakfast', 'Crater Floor Lunch', 'Dinner'],
        hotel: 'andBeyond Ngorongoro Crater Lodge (5★)'
      },
      {
        day: 5,
        title: 'Masai Cultural Exchange & Olduvai Gorge',
        description: 'Authentic interaction with Masai elder community and visit to cradle of mankind excavations.',
        meals: ['Breakfast', 'Lunch', 'Farewell Feast'],
        hotel: 'andBeyond Ngorongoro Crater Lodge (5★)'
      },
      {
        day: 6,
        title: 'Farewell Africa',
        description: 'Morning game drive and chartered flight back to Kilimanjaro International Airport.',
        meals: ['Breakfast'],
        hotel: 'Check-out'
      }
    ],
    groupSizeMax: 6,
    startDates: ['2026-07-05', '2026-08-10', '2026-09-02']
  },
  {
    id: 'pkg-6',
    title: 'Maldives Private Atoll & Overwater Spa Sanctuary',
    subtitle: '5-Day Ultimate Ocean Paradise',
    destinationId: 'dest-8',
    destinationName: 'Maldives',
    country: 'Maldives',
    category: 'Luxury',
    durationDays: 5,
    durationNights: 4,
    price: 3950,
    originalPrice: 4500,
    discountPercentage: 12,
    rating: 5.0,
    reviewsCount: 165,
    featured: true,
    bestSeller: true,
    status: 'Active',
    thumbnail: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Step directly from your bedroom floor into the warm azure waters of the Indian Ocean. Glass bottom floor lounges, underwater wine cellars, private dolphin sunset cruises, and 24/7 personal butler service.',
    included: [
      '4 nights in Sunset Water Villa with private infinity pool and ocean hammock',
      'Roundtrip scenic seaplane transfers from Male International Airport',
      'All-inclusive fine dining across 6 world-class island restaurants',
      'Private sunset cruise with wild spinner dolphins',
      '60-minute daily underwater spa treatment for two'
    ],
    excluded: [
      'International flights',
      'Scuba diving certification courses',
      'Personal boutique purchases'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Seaplane Arrival over Coral Atolls',
        description: 'Spectacular 35-minute seaplane flight into Baa Atoll UNESCO Biosphere Reserve. Welcome champagne with your butler.',
        meals: ['Dinner'],
        hotel: 'Soneva Fushi (5★)'
      },
      {
        day: 2,
        title: 'House Reef Snorkeling with Turtles & Rays',
        description: 'Guided marine biologist snorkeling excursion along outer reef drop-offs with green sea turtles and harmless reef sharks.',
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        hotel: 'Soneva Fushi (5★)'
      },
      {
        day: 3,
        title: 'Private Sandbank Castaway Picnic & Dolphin Sunset',
        description: 'Boat dropped on your own deserted white sand spit for champagne lunch, followed by dusk yacht cruise.',
        meals: ['Breakfast', 'Castaway Lunch', 'Sunset Cocktails'],
        hotel: 'Soneva Fushi (5★)'
      },
      {
        day: 4,
        title: 'Underwater Dining & Stargazing Observatory',
        description: 'Six meters beneath sea surface, dine surrounded by coral gardens, followed by 3D telescope stargazing.',
        meals: ['Breakfast', 'Lunch', 'Underwater Dinner'],
        hotel: 'Soneva Fushi (5★)'
      },
      {
        day: 5,
        title: 'Farewell Maldives',
        description: 'Floating morning breakfast before seaplane transfer back to Male.',
        meals: ['Breakfast'],
        hotel: 'Check-out'
      }
    ],
    groupSizeMax: 4,
    startDates: ['2026-04-20', '2026-05-18', '2026-11-12']
  }
];

