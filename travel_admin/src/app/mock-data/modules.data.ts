import { ModuleConfig, ModuleItem } from '../models/module-view.model';

export const MODULE_REGISTRY: Record<string, { config: ModuleConfig; initialData: ModuleItem[] }> = {
  // Travel Management
  categories: {
    config: {
      title: 'Tour Categories',
      subtitle: 'Organize destinations and experiences by travel thematic categories',
      icon: 'pi pi-tags',
      breadcrumb: 'Travel Management / Categories',
      entityName: 'Category',
      stats: [
        { label: 'Total Categories', value: '14', icon: 'pi pi-tags', color: 'teal' },
        { label: 'Active in Catalog', value: '12', icon: 'pi pi-check-circle', color: 'green' },
        { label: 'Top Performer', value: 'Luxury Honeymoon', icon: 'pi pi-star', color: 'amber' },
        { label: 'Total Linked Tours', value: '86', icon: 'pi pi-map', color: 'blue' }
      ],
      columns: [
        { field: 'name', header: 'Category Name', sortable: true },
        { field: 'code', header: 'Slug / Code', sortable: true },
        { field: 'category', header: 'Travel Theme', sortable: true },
        { field: 'amount', header: 'Linked Packages', type: 'text', sortable: true },
        { field: 'status', header: 'Status', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'Category Name', type: 'text', required: true },
        { key: 'code', label: 'Slug / Unique Code', type: 'text', required: true },
        { key: 'category', label: 'Theme Group', type: 'select', options: ['Leisure', 'Adventure', 'Cultural', 'Wellness', 'Corporate'], required: true },
        { key: 'amount', label: 'Initial Package Count', type: 'number', required: false },
        { key: 'status', label: 'Catalog Status', type: 'select', options: ['Active', 'Inactive'], required: true }
      ]
    },
    initialData: [
      { id: 'CAT-001', name: 'Luxury Honeymoon Escapes', code: 'honeymoon-luxury', category: 'Leisure', amount: 18, status: 'Active', description: 'Curated 5-star private villa stays with sunset yacht experiences.' },
      { id: 'CAT-002', name: 'Alpine Ski & Mountain Trekking', code: 'alpine-trek', category: 'Adventure', amount: 12, status: 'Active', description: 'High-altitude trails, guided climbing and ski resorts in Alps and Andes.' },
      { id: 'CAT-003', name: 'Heritage Palaces & Antiquity', code: 'heritage-culture', category: 'Cultural', amount: 24, status: 'Active', description: 'Royal forts, temples, archeological tours with private art historians.' },
      { id: 'CAT-004', name: 'Private Island & Ocean Sanctuary', code: 'island-marine', category: 'Wellness', amount: 16, status: 'Active', description: 'Overwater bungalows and barrier reef diving expeditions.' },
      { id: 'CAT-005', name: 'Desert Safari & Glamping Oasis', code: 'desert-safari', category: 'Adventure', amount: 9, status: 'Active', description: 'Dune buggy exploration, starry night luxury dome glamping.' },
      { id: 'CAT-006', name: 'Gastronomy & Vineyard Tours', code: 'culinary-wine', category: 'Leisure', amount: 7, status: 'Inactive', description: 'Michelin star dining trails and private harvest cellar access.' }
    ]
  },

  activities: {
    config: {
      title: 'Activities & Excursions',
      subtitle: 'Manage bookable day trips, adventure activities and bespoke experiences',
      icon: 'pi pi-ticket',
      breadcrumb: 'Travel Management / Activities',
      entityName: 'Activity',
      stats: [
        { label: 'Active Activities', value: '48', icon: 'pi pi-compass', color: 'teal' },
        { label: 'Avg Ticket Price', value: '$240', icon: 'pi pi-dollar', color: 'green' },
        { label: 'Top Rated', value: 'Cappadocia Ballooning (4.9★)', icon: 'pi pi-star', color: 'amber' },
        { label: 'Available Guides', value: '32 Certified', icon: 'pi pi-users', color: 'blue' }
      ],
      columns: [
        { field: 'name', header: 'Activity Title', sortable: true },
        { field: 'location', header: 'Location', sortable: true },
        { field: 'category', header: 'Activity Type', sortable: true },
        { field: 'amount', header: 'Price / Person', type: 'currency', sortable: true },
        { field: 'rating', header: 'Guest Rating', type: 'rating', sortable: true },
        { field: 'status', header: 'Availability', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'Activity Name', type: 'text', required: true },
        { key: 'location', label: 'Location / City', type: 'text', required: true },
        { key: 'category', label: 'Category', type: 'select', options: ['Air & Adventure', 'Water Sports', 'Sightseeing & Art', 'Culinary & Dining', 'Wildlife Safari'], required: true },
        { key: 'amount', label: 'Price (USD)', type: 'number', required: true },
        { key: 'rating', label: 'Rating (1-5)', type: 'number', required: false },
        { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
      ]
    },
    initialData: [
      { id: 'ACT-101', name: 'Sunrise Hot Air Balloon Flight', location: 'Cappadocia, Turkey', category: 'Air & Adventure', amount: 280, rating: 4.9, status: 'Active' },
      { id: 'ACT-102', name: 'Private Catamaran Sunset Cruise', location: 'Santorini, Greece', category: 'Water Sports', amount: 450, rating: 5.0, status: 'Active' },
      { id: 'ACT-103', name: 'Guided Louvre After-Hours Tour', location: 'Paris, France', category: 'Sightseeing & Art', amount: 195, rating: 4.8, status: 'Active' },
      { id: 'ACT-104', name: 'Kyoto Tea Ceremony & Kimono Walk', location: 'Kyoto, Japan', category: 'Culinary & Dining', amount: 140, rating: 4.9, status: 'Active' },
      { id: 'ACT-105', name: 'Serengeti 4x4 Big Five Tracking', location: 'Arusha, Tanzania', category: 'Wildlife Safari', amount: 620, rating: 4.9, status: 'Active' },
      { id: 'ACT-106', name: 'Swiss Alps Helicopter Glacier Landing', location: 'Zermatt, Switzerland', category: 'Air & Adventure', amount: 890, rating: 5.0, status: 'Active' }
    ]
  },

  hotels: {
    config: {
      title: 'Hotels & Luxury Accommodations',
      subtitle: 'Partner resorts, boutique châteaux, and private villas directory',
      icon: 'pi pi-building',
      breadcrumb: 'Travel Management / Hotels',
      entityName: 'Property',
      stats: [
        { label: 'Partner Properties', value: '112', icon: 'pi pi-building', color: 'teal' },
        { label: 'Luxury Villas', value: '45', icon: 'pi pi-home', color: 'amber' },
        { label: 'Avg Room Rate', value: '$680/night', icon: 'pi pi-credit-card', color: 'green' },
        { label: 'Contracted Rooms', value: '1,420', icon: 'pi pi-key', color: 'blue' }
      ],
      columns: [
        { field: 'name', header: 'Property Name', sortable: true },
        { field: 'location', header: 'Destination', sortable: true },
        { field: 'category', header: 'Classification', sortable: true },
        { field: 'amount', header: 'Nightly Rate', type: 'currency', sortable: true },
        { field: 'rating', header: 'Stars', type: 'rating', sortable: true },
        { field: 'status', header: 'Status', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'Property Title', type: 'text', required: true },
        { key: 'location', label: 'City & Country', type: 'text', required: true },
        { key: 'category', label: 'Property Type', type: 'select', options: ['5-Star Luxury Resort', 'Private Villa Estate', 'Historic Boutique Hotel', 'Eco-Lodge Sanctuary', 'Heritage Palace'], required: true },
        { key: 'amount', label: 'Average Nightly Rate ($)', type: 'number', required: true },
        { key: 'rating', label: 'Star Rating (1-5)', type: 'number', required: true },
        { key: 'status', label: 'Contract Status', type: 'select', options: ['Active', 'Inactive'], required: true }
      ]
    },
    initialData: [
      { id: 'HTL-001', name: 'Aman Tokyo Sanctuary', location: 'Tokyo, Japan', category: '5-Star Luxury Resort', amount: 1250, rating: 5.0, status: 'Active' },
      { id: 'HTL-002', name: 'Grace Hotel Auberge Resorts', location: 'Santorini, Greece', category: 'Historic Boutique Hotel', amount: 980, rating: 5.0, status: 'Active' },
      { id: 'HTL-003', name: 'Four Seasons Resort Bora Bora', location: 'Bora Bora, French Polynesia', category: '5-Star Luxury Resort', amount: 1650, rating: 5.0, status: 'Active' },
      { id: 'HTL-004', name: 'The Oberoi Udaivilas', location: 'Udaipur, India', category: 'Heritage Palace', amount: 820, rating: 4.9, status: 'Active' },
      { id: 'HTL-005', name: 'Singita Grumeti Safari Lodge', location: 'Serengeti, Tanzania', category: 'Eco-Lodge Sanctuary', amount: 2100, rating: 5.0, status: 'Active' }
    ]
  },

  transportation: {
    config: {
      title: 'Fleet & Luxury Transportation',
      subtitle: 'Chauffeured cars, private charter jets, helicopters, and luxury yachts',
      icon: 'pi pi-car',
      breadcrumb: 'Travel Management / Transportation',
      entityName: 'Vehicle / Fleet Asset',
      stats: [
        { label: 'Active Fleet Assets', value: '38', icon: 'pi pi-car', color: 'teal' },
        { label: 'Private Jets On-Call', value: '6', icon: 'pi pi-send', color: 'blue' },
        { label: 'Chauffeured Limos', value: '24', icon: 'pi pi-shield', color: 'green' },
        { label: 'Operational Dispatch', value: '99.4%', icon: 'pi pi-check', color: 'amber' }
      ],
      columns: [
        { field: 'name', header: 'Asset / Vehicle Name', sortable: true },
        { field: 'code', header: 'Registration / Tail #', sortable: true },
        { field: 'category', header: 'Fleet Type', sortable: true },
        { field: 'amount', header: 'Hourly / Day Rate', type: 'currency', sortable: true },
        { field: 'location', header: 'Home Base', sortable: true },
        { field: 'status', header: 'Operational State', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'Fleet Asset Name', type: 'text', required: true },
        { key: 'code', label: 'Identifier / Plate / Tail', type: 'text', required: true },
        { key: 'category', label: 'Vehicle Class', type: 'select', options: ['Executive SUV (Escalade/Maybach)', 'Luxury Yacht Charter', 'Private Helicopter', 'Light Jet (Citation XLS)', 'Mercedes Sprinter VIP'], required: true },
        { key: 'amount', label: 'Rate (USD)', type: 'number', required: true },
        { key: 'location', label: 'Primary Station / Port', type: 'text', required: true },
        { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
      ]
    },
    initialData: [
      { id: 'TRN-01', name: 'Mercedes-Maybach S680 Chauffeur', code: 'VIP-DXB-99', category: 'Executive SUV (Escalade/Maybach)', amount: 180, location: 'Dubai, UAE', status: 'Active' },
      { id: 'TRN-02', name: 'Sunseeker 88ft Luxury Ocean Yacht', code: 'YACHT-MED-04', category: 'Luxury Yacht Charter', amount: 4800, location: 'Monaco Harbor', status: 'Active' },
      { id: 'TRN-03', name: 'Airbus H130 Scenic Chopper', code: 'HEL-CH-882', category: 'Private Helicopter', amount: 1200, location: 'Geneva Heliport', status: 'Active' },
      { id: 'TRN-04', name: 'Cessna Citation Latitude Private Jet', code: 'N-820VC', category: 'Light Jet (Citation XLS)', amount: 5600, location: 'London Luton (LTN)', status: 'Active' },
      { id: 'TRN-05', name: 'Range Rover Autobiography Black', code: 'PAR-VIP-07', category: 'Executive SUV (Escalade/Maybach)', amount: 220, location: 'Paris Charles de Gaulle', status: 'Active' }
    ]
  },

  guides: {
    config: {
      title: 'Tour Guides & Local Specialists',
      subtitle: 'Accredited historians, wilderness trackers, multilingual private concierges',
      icon: 'pi pi-id-card',
      breadcrumb: 'Travel Management / Tour Guides',
      entityName: 'Tour Guide',
      stats: [
        { label: 'Certified Guides', value: '42 Specialists', icon: 'pi pi-id-card', color: 'teal' },
        { label: 'Languages Spoken', value: '18 Tongues', icon: 'pi pi-globe', color: 'blue' },
        { label: 'Avg Client Rating', value: '4.95 / 5.0', icon: 'pi pi-star', color: 'amber' },
        { label: 'Currently On Assignment', value: '14 Active', icon: 'pi pi-check', color: 'green' }
      ],
      columns: [
        { field: 'name', header: 'Guide Name', sortable: true },
        { field: 'location', header: 'Assigned Region', sortable: true },
        { field: 'category', header: 'Specialization', sortable: true },
        { field: 'email', header: 'Languages', sortable: true },
        { field: 'rating', header: 'Review Score', type: 'rating', sortable: true },
        { field: 'status', header: 'Status', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'Full Name', type: 'text', required: true },
        { key: 'location', label: 'Region / Country', type: 'text', required: true },
        { key: 'category', label: 'Domain Expertise', type: 'select', options: ['Art & Antiquities Historian', 'High-Altitude Alpine Guide', 'Serengeti Safari Ranger', 'Sommelier & Gastronome', 'Cultural Anthropologist'], required: true },
        { key: 'email', label: 'Languages (e.g. English, French, Japanese)', type: 'text', required: true },
        { key: 'rating', label: 'Rating (1-5)', type: 'number', required: false },
        { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
      ]
    },
    initialData: [
      { id: 'GD-001', name: 'Dr. Alistair Montgomery', location: 'Rome & Florence, Italy', category: 'Art & Antiquities Historian', email: 'Italian, English, Latin', rating: 5.0, status: 'Active' },
      { id: 'GD-002', name: 'Jean-Luc Bernier', location: 'Chamonix, France', category: 'High-Altitude Alpine Guide', email: 'French, English, German', rating: 4.9, status: 'Active' },
      { id: 'GD-003', name: 'Makena Kiprop', location: 'Maasai Mara, Kenya', category: 'Serengeti Safari Ranger', email: 'Swahili, English', rating: 5.0, status: 'Active' },
      { id: 'GD-004', name: 'Kenji Takahashi', location: 'Kyoto & Tokyo, Japan', category: 'Cultural Anthropologist', email: 'Japanese, English', rating: 4.9, status: 'Active' },
      { id: 'GD-005', name: 'Sofia Rodriguez', location: 'Cusco, Peru', category: 'Art & Antiquities Historian', email: 'Spanish, Quechua, English', rating: 4.8, status: 'Active' }
    ]
  },

  // Booking Management
  'booking-calendar': {
    config: {
      title: 'Booking Calendar & Dispatch Schedule',
      subtitle: 'Chronological timeline of ongoing, upcoming and departed luxury tours',
      icon: 'pi pi-calendar',
      breadcrumb: 'Booking Management / Calendar',
      entityName: 'Scheduled Departure',
      stats: [
        { label: 'Departures This Week', value: '28 Expeditions', icon: 'pi pi-calendar', color: 'teal' },
        { label: 'In-Transit Guests', value: '64 Travelers', icon: 'pi pi-users', color: 'blue' },
        { label: 'VIP Clearances Required', value: '4 Pending', icon: 'pi pi-clock', color: 'amber' },
        { label: 'Schedule On-Time Rate', value: '100%', icon: 'pi pi-check-circle', color: 'green' }
      ],
      columns: [
        { field: 'code', header: 'Booking Ref', sortable: true },
        { field: 'name', header: 'Tour Itinerary', sortable: true },
        { field: 'customer', header: 'Lead Traveler', sortable: true },
        { field: 'date', header: 'Departure Date', type: 'date', sortable: true },
        { field: 'amount', header: 'Total Value', type: 'currency', sortable: true },
        { field: 'status', header: 'Dispatch State', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'code', label: 'Booking Code (e.g. VYC-8821)', type: 'text', required: true },
        { key: 'name', label: 'Package Name', type: 'text', required: true },
        { key: 'customer', label: 'Lead Guest Name', type: 'text', required: true },
        { key: 'date', label: 'Departure Date', type: 'date', required: true },
        { key: 'amount', label: 'Total Price ($)', type: 'number', required: true },
        { key: 'status', label: 'Status', type: 'select', options: ['Confirmed', 'Pending', 'Cancelled', 'Completed'], required: true }
      ]
    },
    initialData: [
      { id: 'CAL-01', code: 'VYC-901', name: 'Swiss Alps & Glacier Express Private Tour', customer: 'Lady Eleanor Vance', date: '2026-11-15', amount: 8900, status: 'Confirmed' },
      { id: 'CAL-02', code: 'VYC-902', name: 'Kyoto Imperial Autumn Private Sanctuary', customer: 'Hiroshi Tanaka', date: '2026-11-18', amount: 12400, status: 'Confirmed' },
      { id: 'CAL-03', code: 'VYC-903', name: 'Bora Bora Overwater Sunset Retreat', customer: 'Julian & Claire Sterling', date: '2026-11-22', amount: 15600, status: 'Pending' },
      { id: 'CAL-04', code: 'VYC-904', name: 'Serengeti Migration Exclusive Luxury Safari', customer: 'David K. Hoffman', date: '2026-11-25', amount: 18200, status: 'Confirmed' },
      { id: 'CAL-05', code: 'VYC-905', name: 'Amalfi Coast Superyacht Charter', customer: 'Countess Camilla Rossi', date: '2026-12-01', amount: 24500, status: 'Confirmed' }
    ]
  },

  'booking-requests': {
    config: {
      title: 'Booking Requests & Custom Itineraries',
      subtitle: 'Inbound tailor-made quotes and bespoke journey reservation requests',
      icon: 'pi pi-inbox',
      breadcrumb: 'Booking Management / Requests',
      entityName: 'Bespoke Request',
      stats: [
        { label: 'Unprocessed Requests', value: '9 Inquiries', icon: 'pi pi-inbox', color: 'amber' },
        { label: 'Estimated Pipeline', value: '$184,200', icon: 'pi pi-dollar', color: 'green' },
        { label: 'Avg Lead Response', value: '42 mins', icon: 'pi pi-clock', color: 'teal' },
        { label: 'Conversion Rate', value: '68.4%', icon: 'pi pi-chart-line', color: 'blue' }
      ],
      columns: [
        { field: 'name', header: 'Requested Journey', sortable: true },
        { field: 'customer', header: 'Client Name', sortable: true },
        { field: 'email', header: 'Contact Channel', sortable: true },
        { field: 'amount', header: 'Target Budget', type: 'currency', sortable: true },
        { field: 'date', header: 'Requested Month', type: 'text', sortable: true },
        { field: 'status', header: 'Triage Status', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'Desired Journey / Destination', type: 'text', required: true },
        { key: 'customer', label: 'Client Full Name', type: 'text', required: true },
        { key: 'email', label: 'Email Address', type: 'text', required: true },
        { key: 'amount', label: 'Estimated Budget ($)', type: 'number', required: true },
        { key: 'date', label: 'Preferred Dates', type: 'text', required: true },
        { key: 'status', label: 'Status', type: 'select', options: ['Pending', 'Confirmed', 'Cancelled'], required: true }
      ]
    },
    initialData: [
      { id: 'REQ-01', name: 'Antarctica Private Superyacht Cruise (14 Days)', customer: 'Sir Arthur Pendelton', email: 'a.pendelton@royalty.co.uk', amount: 48000, date: 'January 2027', status: 'Pending' },
      { id: 'REQ-02', name: 'Private Jet Wine Safari in Tuscany & Bordeaux', customer: 'Genevieve Dupond', email: 'g.dupond@financier.fr', amount: 26500, date: 'May 2027', status: 'Pending' },
      { id: 'REQ-03', name: 'Safari & Seychelles Island Hopping Honeymoon', customer: 'Marcus Lindholm', email: 'marcus@lindholm.se', amount: 19800, date: 'July 2027', status: 'Confirmed' },
      { id: 'REQ-04', name: 'Luxury Raja Ampat Scuba Diving Liveaboard', customer: 'Elena Rostova', email: 'elena@rostova-holdings.ch', amount: 32000, date: 'March 2027', status: 'Pending' }
    ]
  },

  cancellations: {
    config: {
      title: 'Cancellations & Refund Requests',
      subtitle: 'Manage trip cancellation approvals, insurance claims and merchant refunds',
      icon: 'pi pi-times-circle',
      breadcrumb: 'Booking Management / Cancellations',
      entityName: 'Refund Claim',
      stats: [
        { label: 'Pending Claims', value: '3 Active', icon: 'pi pi-times-circle', color: 'amber' },
        { label: 'Total Refunded (MTD)', value: '$12,450', icon: 'pi pi-dollar', color: 'blue' },
        { label: 'Refund Processing Time', value: '24 Hours', icon: 'pi pi-clock', color: 'teal' },
        { label: 'Cancellation Ratio', value: '1.8% Low', icon: 'pi pi-shield', color: 'green' }
      ],
      columns: [
        { field: 'code', header: 'Booking Ref', sortable: true },
        { field: 'customer', header: 'Guest Name', sortable: true },
        { field: 'category', header: 'Reason for Cancellation', sortable: true },
        { field: 'amount', header: 'Refund Value', type: 'currency', sortable: true },
        { field: 'date', header: 'Request Date', type: 'date', sortable: true },
        { field: 'status', header: 'Refund Status', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'code', label: 'Original Booking Ref', type: 'text', required: true },
        { key: 'customer', label: 'Guest Name', type: 'text', required: true },
        { key: 'category', label: 'Cancellation Cause', type: 'select', options: ['Medical Emergency', 'Flight Disruption', 'Travel Visa Issue', 'Voluntary Change of Plans', 'Weather Anomaly'], required: true },
        { key: 'amount', label: 'Authorized Refund ($)', type: 'number', required: true },
        { key: 'date', label: 'Date Submitted', type: 'date', required: true },
        { key: 'status', label: 'Resolution', type: 'select', options: ['Pending', 'Completed', 'Cancelled'], required: true }
      ]
    },
    initialData: [
      { id: 'REF-101', code: 'VYC-782', customer: 'Lord Benjamin Sterling', category: 'Medical Emergency', amount: 4200, date: '2026-11-08', status: 'Pending' },
      { id: 'REF-102', code: 'VYC-643', customer: 'Dr. Vivienne Leclair', category: 'Flight Disruption', amount: 2850, date: '2026-11-04', status: 'Completed' },
      { id: 'REF-103', code: 'VYC-819', customer: 'Harrison Croft', category: 'Travel Visa Issue', amount: 5400, date: '2026-11-01', status: 'Completed' }
    ]
  },

  // Customer Management
  inquiries: {
    config: {
      title: 'Customer Inquiries & Concierge Support',
      subtitle: 'VIP client messaging, travel consultant chats and concierge support tickets',
      icon: 'pi pi-comments',
      breadcrumb: 'Customer Management / Inquiries',
      entityName: 'Inquiry Ticket',
      stats: [
        { label: 'Open Inquiries', value: '7 VIPs', icon: 'pi pi-comments', color: 'amber' },
        { label: 'Avg Resolution Time', value: '18 mins', icon: 'pi pi-bolt', color: 'teal' },
        { label: 'Concierge CSAT', value: '99.2%', icon: 'pi pi-heart', color: 'green' },
        { label: 'Active Agents', value: '8 Online', icon: 'pi pi-users', color: 'blue' }
      ],
      columns: [
        { field: 'name', header: 'Subject / Query', sortable: true },
        { field: 'customer', header: 'Client', sortable: true },
        { field: 'email', header: 'Channel', sortable: true },
        { field: 'category', header: 'Department', sortable: true },
        { field: 'date', header: 'Received', type: 'text', sortable: true },
        { field: 'status', header: 'State', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'Inquiry Subject', type: 'text', required: true },
        { key: 'customer', label: 'Sender Name', type: 'text', required: true },
        { key: 'email', label: 'Sender Email / Phone', type: 'text', required: true },
        { key: 'category', label: 'Department', type: 'select', options: ['VIP Concierge', 'Flight Operations', 'Visa & Customs', 'Payment Billing', 'Special Dietary & Accessibility'], required: true },
        { key: 'date', label: 'Date/Time', type: 'text', required: true },
        { key: 'status', label: 'Status', type: 'select', options: ['Pending', 'Completed', 'Active'], required: true }
      ]
    },
    initialData: [
      { id: 'INQ-501', name: 'Private helicopter transfer to Courchevel chalet', customer: 'Duchess Beatrice Windsor', email: 'beatrice@windsor-estate.co.uk', category: 'VIP Concierge', date: '10 mins ago', status: 'Pending' },
      { id: 'INQ-502', name: 'Kosher catering aboard Santorini yacht cruise', customer: 'Rabbi Daniel Cohen', email: 'cohen@ny-jewishlaw.org', category: 'Special Dietary & Accessibility', date: '1 hour ago', status: 'Pending' },
      { id: 'INQ-503', name: 'Wire payment confirmation for Serengeti expedition', customer: 'Henrik Vanger', email: 'henrik@vangergroup.se', category: 'Payment Billing', date: '3 hours ago', status: 'Completed' },
      { id: 'INQ-504', name: 'Japanese visa requirement query for US diplomat passport', customer: 'Ambassador Carl Vance', email: 'carl.vance@state-dept.gov', category: 'Visa & Customs', date: 'Yesterday', status: 'Completed' }
    ]
  },

  // Business Management
  payments: {
    config: {
      title: 'Payments & Financial Ledger',
      subtitle: 'Stripe, wire transfers, crypto settlements and international merchant transactions',
      icon: 'pi pi-wallet',
      breadcrumb: 'Business Management / Payments',
      entityName: 'Transaction',
      stats: [
        { label: 'Settled Volume (MTD)', value: '$482,900', icon: 'pi pi-wallet', color: 'green' },
        { label: 'Success Rate', value: '99.8%', icon: 'pi pi-check-circle', color: 'teal' },
        { label: 'Pending Wire Transfers', value: '$34,500', icon: 'pi pi-clock', color: 'amber' },
        { label: 'Avg Basket Size', value: '$9,840', icon: 'pi pi-chart-pie', color: 'blue' }
      ],
      columns: [
        { field: 'code', header: 'Transaction ID', sortable: true },
        { field: 'customer', header: 'Client', sortable: true },
        { field: 'category', header: 'Payment Method', sortable: true },
        { field: 'amount', header: 'Amount', type: 'currency', sortable: true },
        { field: 'date', header: 'Timestamp', type: 'date', sortable: true },
        { field: 'status', header: 'Settlement Status', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'code', label: 'Transaction Code (TX-XXXX)', type: 'text', required: true },
        { key: 'customer', label: 'Client / Account Name', type: 'text', required: true },
        { key: 'category', label: 'Payment Gateway / Channel', type: 'select', options: ['Stripe Platinum Card', 'International Bank Wire (SWIFT)', 'American Express Centurion', 'USDT / Crypto Vault', 'Apple Pay VIP'], required: true },
        { key: 'amount', label: 'Transaction Value ($)', type: 'number', required: true },
        { key: 'date', label: 'Date Processed', type: 'date', required: true },
        { key: 'status', label: 'Status', type: 'select', options: ['Completed', 'Pending', 'Cancelled'], required: true }
      ]
    },
    initialData: [
      { id: 'TX-901', code: 'TX-892147', customer: 'Alexander Montgomery', category: 'Stripe Platinum Card', amount: 14200, date: '2026-11-10', status: 'Completed' },
      { id: 'TX-902', code: 'TX-892148', customer: 'Lady Evelyn Vance', category: 'International Bank Wire (SWIFT)', amount: 28500, date: '2026-11-09', status: 'Completed' },
      { id: 'TX-903', code: 'TX-892149', customer: 'Victor De La Tour', category: 'American Express Centurion', amount: 8900, date: '2026-11-09', status: 'Completed' },
      { id: 'TX-904', code: 'TX-892150', customer: 'Klaus Von Richter', category: 'International Bank Wire (SWIFT)', amount: 34500, date: '2026-11-08', status: 'Pending' },
      { id: 'TX-905', code: 'TX-892151', customer: 'Princess Rania Al-Sabah', category: 'American Express Centurion', amount: 42000, date: '2026-11-07', status: 'Completed' }
    ]
  },

  coupons: {
    config: {
      title: 'Coupons & Promotional Vouchers',
      subtitle: 'Manage seasonal discounts, VIP referral codes and travel credits',
      icon: 'pi pi-ticket',
      breadcrumb: 'Business Management / Coupons',
      entityName: 'Voucher',
      stats: [
        { label: 'Active Promotional Codes', value: '8 Vouchers', icon: 'pi pi-ticket', color: 'teal' },
        { label: 'Redemptions This Month', value: '42 Uses', icon: 'pi pi-check', color: 'blue' },
        { label: 'Total Value Discounted', value: '$18,400', icon: 'pi pi-dollar', color: 'amber' },
        { label: 'Avg Booking Boost', value: '+32%', icon: 'pi pi-arrow-up', color: 'green' }
      ],
      columns: [
        { field: 'code', header: 'Promo Code', sortable: true },
        { field: 'name', header: 'Campaign Title', sortable: true },
        { field: 'category', header: 'Discount Type', sortable: true },
        { field: 'amount', header: 'Value / %', type: 'text', sortable: true },
        { field: 'date', header: 'Expiry Date', type: 'date', sortable: true },
        { field: 'status', header: 'Code Status', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'code', label: 'Voucher Code (e.g. LUXURY2026)', type: 'text', required: true },
        { key: 'name', label: 'Campaign Description', type: 'text', required: true },
        { key: 'category', label: 'Discount Format', type: 'select', options: ['Percentage (10-25%)', 'Fixed Travel Credit ($500-$2000)', 'Free Upgrade Companion Pass'], required: true },
        { key: 'amount', label: 'Discount Amount (e.g. 15% or $1000)', type: 'text', required: true },
        { key: 'date', label: 'Expiration Date', type: 'date', required: true },
        { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
      ]
    },
    initialData: [
      { id: 'CP-01', code: 'VOYAGE-FIRST', name: 'First Expedition Welcoming Gift', category: 'Fixed Travel Credit ($500-$2000)', amount: '$1,000 Off', date: '2027-12-31', status: 'Active' },
      { id: 'CP-02', code: 'HONEYMOON15', name: 'Private Villa Honeymoon Discount', category: 'Percentage (10-25%)', amount: '15% Off', date: '2026-12-31', status: 'Active' },
      { id: 'CP-03', code: 'ALPS-WINTER26', name: 'Early Bird Ski Expedition Voucher', category: 'Fixed Travel Credit ($500-$2000)', amount: '$750 Off', date: '2027-02-28', status: 'Active' },
      { id: 'CP-04', code: 'CENTURION-VIP', name: 'Amex Private Black Tier Privilege', category: 'Percentage (10-25%)', amount: '20% Off', date: '2027-06-30', status: 'Active' }
    ]
  },

  offers: {
    config: {
      title: 'Offers & Special Campaign Promotions',
      subtitle: 'Flash sales, seasonal packages and luxury partner bundles',
      icon: 'pi pi-percentage',
      breadcrumb: 'Business Management / Offers',
      entityName: 'Campaign Offer',
      stats: [
        { label: 'Live Campaigns', value: '4 Active', icon: 'pi pi-percentage', color: 'teal' },
        { label: 'Attributed Revenue', value: '$148,000', icon: 'pi pi-dollar', color: 'green' },
        { label: 'Click-Through Rate', value: '8.4%', icon: 'pi pi-send', color: 'blue' },
        { label: 'Days Remaining', value: '18 Days', icon: 'pi pi-clock', color: 'amber' }
      ],
      columns: [
        { field: 'name', header: 'Campaign Name', sortable: true },
        { field: 'category', header: 'Destination Focus', sortable: true },
        { field: 'amount', header: 'Special Package Price', type: 'currency', sortable: true },
        { field: 'date', header: 'Valid Until', type: 'date', sortable: true },
        { field: 'code', header: 'Target Segment', sortable: true },
        { field: 'status', header: 'Campaign State', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'Offer Title', type: 'text', required: true },
        { key: 'category', label: 'Destination / Region', type: 'text', required: true },
        { key: 'amount', label: 'Offer Price ($)', type: 'number', required: true },
        { key: 'date', label: 'Campaign End Date', type: 'date', required: true },
        { key: 'code', label: 'Audience / Tag', type: 'select', options: ['All Website Visitors', 'VIP Return Travelers', 'Subscribed Members', 'Corporate Partners'], required: true },
        { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
      ]
    },
    initialData: [
      { id: 'OFF-01', name: 'Santorini Sunset 5-Night Villa Flash Offer', category: 'Santorini, Greece', amount: 6800, date: '2026-12-15', code: 'All Website Visitors', status: 'Active' },
      { id: 'OFF-02', name: 'Swiss Glacier Luxury Rail & Spa Winter Escape', category: 'Zermatt, Switzerland', amount: 7900, date: '2027-01-30', code: 'VIP Return Travelers', status: 'Active' },
      { id: 'OFF-03', name: 'Kyoto Heritage Ryokan & Private Tea Tasting', category: 'Kyoto, Japan', amount: 5400, date: '2026-11-30', code: 'Subscribed Members', status: 'Active' },
      { id: 'OFF-04', name: 'Amalfi Coast Luxury Yacht Cruise Week', category: 'Positano, Italy', amount: 14500, date: '2027-04-15', code: 'Corporate Partners', status: 'Inactive' }
    ]
  },

  // Content Management
  banners: {
    config: {
      title: 'Hero Banners & Visual Sliders',
      subtitle: 'Manage high-resolution photography and headlines on consumer website',
      icon: 'pi pi-image',
      breadcrumb: 'Content Management / Banners',
      entityName: 'Banner Slide',
      stats: [
        { label: 'Published Banners', value: '5 Slides', icon: 'pi pi-image', color: 'teal' },
        { label: 'Avg Conversion', value: '14.2%', icon: 'pi pi-chart-line', color: 'green' },
        { label: 'Image Resolution', value: '4K Ultra HD', icon: 'pi pi-check', color: 'blue' },
        { label: 'Display Order', value: 'Auto-Rotated', icon: 'pi pi-refresh', color: 'amber' }
      ],
      columns: [
        { field: 'name', header: 'Headline Text', sortable: true },
        { field: 'location', header: 'Linked Route', sortable: true },
        { field: 'category', header: 'Placement', sortable: true },
        { field: 'code', header: 'Call to Action', sortable: true },
        { field: 'status', header: 'Visibility', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'Main Banner Headline', type: 'text', required: true },
        { key: 'location', label: 'Destination URL (e.g. /destinations/santorini)', type: 'text', required: true },
        { key: 'category', label: 'Display Section', type: 'select', options: ['Home Top Hero', 'Destinations Page Header', 'Special Offers Hero', 'Mobile App Splash'], required: true },
        { key: 'code', label: 'CTA Button Label', type: 'text', required: true },
        { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
      ]
    },
    initialData: [
      { id: 'BAN-01', name: 'Redefining the Luxury of Rare Journeys', location: '/destinations', category: 'Home Top Hero', code: 'Explore Sanctuary', status: 'Active' },
      { id: 'BAN-02', name: 'Private Overwater Havens in the South Pacific', location: '/packages/bora-bora', category: 'Home Top Hero', code: 'Reserve Villa', status: 'Active' },
      { id: 'BAN-03', name: 'Winter in the High Valleys of Switzerland', location: '/packages/swiss-alps', category: 'Special Offers Hero', code: 'View Winter Catalog', status: 'Active' },
      { id: 'BAN-04', name: 'Secret Temples & Imperial Gardens of Japan', location: '/packages/kyoto-autumn', category: 'Destinations Page Header', code: 'Discover Heritage', status: 'Active' }
    ]
  },

  testimonials: {
    config: {
      title: 'Client Testimonials & Press Endorsements',
      subtitle: 'Curate high-profile traveler stories, magazine quotes and accolades',
      icon: 'pi pi-thumbs-up',
      breadcrumb: 'Content Management / Testimonials',
      entityName: 'Client Story',
      stats: [
        { label: 'Published Quotes', value: '24 Testimonials', icon: 'pi pi-thumbs-up', color: 'teal' },
        { label: 'Media Mentions', value: 'Condé Nast, Forbes', icon: 'pi pi-star', color: 'amber' },
        { label: 'Avg Rating Given', value: '5.0 / 5.0', icon: 'pi pi-heart', color: 'green' },
        { label: 'Featured on Homepage', value: '6 Highlights', icon: 'pi pi-home', color: 'blue' }
      ],
      columns: [
        { field: 'customer', header: 'Author / Traveler', sortable: true },
        { field: 'category', header: 'Title / Affiliation', sortable: true },
        { field: 'location', header: 'Tour Taken', sortable: true },
        { field: 'rating', header: 'Rating', type: 'rating', sortable: true },
        { field: 'status', header: 'Featured', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'customer', label: 'Traveler Name', type: 'text', required: true },
        { key: 'category', label: 'Traveler Title / Publication', type: 'text', required: true },
        { key: 'location', label: 'Destination Experience', type: 'text', required: true },
        { key: 'rating', label: 'Rating (1-5)', type: 'number', required: true },
        { key: 'status', label: 'Approval Status', type: 'select', options: ['Active', 'Inactive'], required: true }
      ]
    },
    initialData: [
      { id: 'TES-01', customer: 'Lady Genevieve Wright', category: 'Art Collector & Philanthropist', location: 'Florence Private Palace Tour', rating: 5.0, status: 'Active' },
      { id: 'TES-02', customer: 'Sebastian De Rothschild', category: 'Private Equity Director', location: 'Antarctica Mega-Yacht Cruise', rating: 5.0, status: 'Active' },
      { id: 'TES-03', customer: 'Elena Kostic', category: 'Condé Nast Traveler Contributing Editor', location: 'Kyoto Autumn Sanctuary', rating: 5.0, status: 'Active' },
      { id: 'TES-04', customer: 'Dr. Julian Thorne', category: 'Vascular Surgeon & Global Adventurer', location: 'Serengeti 4x4 Luxury Safari', rating: 5.0, status: 'Active' }
    ]
  },

  blogs: {
    config: {
      title: 'Blog & Luxury Travel Guides',
      subtitle: 'Publish curated itineraries, destination guides and concierge articles',
      icon: 'pi pi-book',
      breadcrumb: 'Content Management / Blog Guides',
      entityName: 'Article Guide',
      stats: [
        { label: 'Published Guides', value: '18 Articles', icon: 'pi pi-book', color: 'teal' },
        { label: 'Monthly Readers', value: '48,200', icon: 'pi pi-eye', color: 'blue' },
        { label: 'Organic Search Leads', value: '+44% YoY', icon: 'pi pi-chart-line', color: 'green' },
        { label: 'Avg Reading Time', value: '6 mins', icon: 'pi pi-clock', color: 'amber' }
      ],
      columns: [
        { field: 'name', header: 'Article Title', sortable: true },
        { field: 'category', header: 'Topic Category', sortable: true },
        { field: 'customer', header: 'Author Specialist', sortable: true },
        { field: 'date', header: 'Published On', type: 'date', sortable: true },
        { field: 'amount', header: 'View Count', type: 'text', sortable: true },
        { field: 'status', header: 'State', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'Article Headline', type: 'text', required: true },
        { key: 'category', label: 'Subject', type: 'select', options: ['Destination Guide', 'Culinary & Wine', 'Private Aviation', 'Safari Chronicles', 'Island Escapes'], required: true },
        { key: 'customer', label: 'Author Name', type: 'text', required: true },
        { key: 'date', label: 'Publication Date', type: 'date', required: true },
        { key: 'amount', label: 'Estimated Views', type: 'number', required: false },
        { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
      ]
    },
    initialData: [
      { id: 'BLG-01', name: 'The Art of the Silent Safari in Serengeti', category: 'Safari Chronicles', customer: 'Makena Kiprop', date: '2026-10-24', amount: 14200, status: 'Active' },
      { id: 'BLG-02', name: 'Kyoto in November: Unveiling Hidden Monasteries', category: 'Destination Guide', customer: 'Kenji Takahashi', date: '2026-11-01', amount: 18900, status: 'Active' },
      { id: 'BLG-03', name: 'A Connoisseurs Guide to Tuscany Harvest Season', category: 'Culinary & Wine', customer: 'Sofia Moretti', date: '2026-10-15', amount: 9400, status: 'Active' },
      { id: 'BLG-04', name: 'Choosing Between Superyachts & Private Island Retreats', category: 'Island Escapes', customer: 'Alexander Wright', date: '2026-11-08', amount: 6200, status: 'Active' }
    ]
  },

  faqs: {
    config: {
      title: 'Frequently Asked Questions (FAQs)',
      subtitle: 'Manage travel insurance, VIP visas, booking rules and payment policies',
      icon: 'pi pi-question-circle',
      breadcrumb: 'Content Management / FAQs',
      entityName: 'FAQ Item',
      stats: [
        { label: 'Published Questions', value: '32 FAQs', icon: 'pi pi-question-circle', color: 'teal' },
        { label: 'Categories Covered', value: '6 Themes', icon: 'pi pi-list', color: 'blue' },
        { label: 'Client Self-Help Rate', value: '78.5%', icon: 'pi pi-check', color: 'green' },
        { label: 'Last Updated', value: 'This Week', icon: 'pi pi-sync', color: 'amber' }
      ],
      columns: [
        { field: 'name', header: 'Question', sortable: true },
        { field: 'category', header: 'FAQ Category', sortable: true },
        { field: 'description', header: 'Answer Preview', sortable: false },
        { field: 'status', header: 'Display Status', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'Question Headline', type: 'text', required: true },
        { key: 'category', label: 'Section Category', type: 'select', options: ['Booking & Reservation', 'Bespoke Private Flights', 'Travel Protection & Insurance', 'Custom Visa Processing', 'Payments & Cancellation'], required: true },
        { key: 'description', label: 'Complete Answer Content', type: 'textarea', required: true },
        { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
      ]
    },
    initialData: [
      { id: 'FAQ-01', name: 'What is included in the VoyageCraft All-Inclusive Sanctuary Guarantee?', category: 'Booking & Reservation', description: 'Every itinerary includes dedicated 24/7 concierge, private ground VIP transfers, certified local guides, curated meals and premium travel insurances.', status: 'Active' },
      { id: 'FAQ-02', name: 'Can private chartered flights be scheduled on short notice?', category: 'Bespoke Private Flights', description: 'Yes, our aviation partners maintain on-demand fleet availability with a 4-hour departure readiness window across Europe, Middle East and Americas.', status: 'Active' },
      { id: 'FAQ-03', name: 'What is the policy for rescheduling due to unforeseen diplomatic or health reasons?', category: 'Payments & Cancellation', description: 'We offer full credit rollover towards any future expedition within 24 months with zero penalty rebooking fees.', status: 'Active' },
      { id: 'FAQ-04', name: 'How are dietary restrictions handled at partner luxury villas?', category: 'Booking & Reservation', description: 'Private chefs receive full client dietary and allergy briefs 14 days in advance and prepare personalized menus customized to every guest.', status: 'Active' }
    ]
  },

  // Reports & Analytics
  'reports-revenue': {
    config: {
      title: 'Revenue & Financial Analytics',
      subtitle: 'Track gross booking values, commission margins, cash flows and YoY growth',
      icon: 'pi pi-chart-line',
      breadcrumb: 'Reports & Analytics / Revenue',
      entityName: 'Revenue Record',
      stats: [
        { label: 'Gross Revenue (YTD)', value: '$3,482,500', icon: 'pi pi-dollar', color: 'green' },
        { label: 'Net Profit Margin', value: '28.4%', icon: 'pi pi-percentage', color: 'teal' },
        { label: 'YoY Growth Rate', value: '+24.2%', icon: 'pi pi-arrow-up', color: 'blue' },
        { label: 'Avg Deal Size', value: '$11,850', icon: 'pi pi-chart-pie', color: 'amber' }
      ],
      columns: [
        { field: 'name', header: 'Fiscal Period', sortable: true },
        { field: 'category', header: 'Revenue Source', sortable: true },
        { field: 'amount', header: 'Gross Booking Value', type: 'currency', sortable: true },
        { field: 'code', header: 'Commission Earned', type: 'currency', sortable: true },
        { field: 'status', header: 'Audited Status', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'Fiscal Month / Quarter', type: 'text', required: true },
        { key: 'category', label: 'Revenue Stream', type: 'select', options: ['Direct Luxury Bookings', 'Private Jet Charters', 'Villa Estates Collection', 'Corporate Group Retreats', 'Concierge Exclusives'], required: true },
        { key: 'amount', label: 'Gross Amount ($)', type: 'number', required: true },
        { key: 'code', label: 'Net Revenue Margin ($)', type: 'number', required: true },
        { key: 'status', label: 'Audit Status', type: 'select', options: ['Completed', 'Pending'], required: true }
      ]
    },
    initialData: [
      { id: 'REV-01', name: 'October 2026', category: 'Direct Luxury Bookings', amount: 480000, code: 136000, status: 'Completed' },
      { id: 'REV-02', name: 'September 2026', category: 'Villa Estates Collection', amount: 520000, code: 148000, status: 'Completed' },
      { id: 'REV-03', name: 'August 2026', category: 'Private Jet Charters', amount: 640000, code: 182000, status: 'Completed' },
      { id: 'REV-04', name: 'July 2026', category: 'Direct Luxury Bookings', amount: 590000, code: 167000, status: 'Completed' },
      { id: 'REV-05', name: 'November 2026 (Projected)', category: 'Corporate Group Retreats', amount: 430000, code: 122000, status: 'Pending' }
    ]
  },

  'reports-bookings': {
    config: {
      title: 'Booking Performance & Velocity',
      subtitle: 'Analyze conversion funnels, seasonal booking pacing and cancellations',
      icon: 'pi pi-chart-bar',
      breadcrumb: 'Reports & Analytics / Bookings',
      entityName: 'Booking Metric Log',
      stats: [
        { label: 'Completed Expeditions', value: '1,248', icon: 'pi pi-check-circle', color: 'teal' },
        { label: 'Average Group Size', value: '3.4 Guests', icon: 'pi pi-users', color: 'blue' },
        { label: 'Lead Booking Window', value: '64 Days', icon: 'pi pi-calendar', color: 'amber' },
        { label: 'Direct Online Ratio', value: '82%', icon: 'pi pi-globe', color: 'green' }
      ],
      columns: [
        { field: 'name', header: 'Region Destination', sortable: true },
        { field: 'category', header: 'Primary Season', sortable: true },
        { field: 'amount', header: 'Total Bookings Count', type: 'text', sortable: true },
        { field: 'code', header: 'Occupancy Rate', type: 'text', sortable: true },
        { field: 'status', header: 'Growth Trend', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'Destination Territory', type: 'text', required: true },
        { key: 'category', label: 'Peak Season', type: 'select', options: ['Spring / Sakura', 'Summer High Season', 'Autumn Foliage', 'Winter Ski / Snow', 'Year-Round Tropical'], required: true },
        { key: 'amount', label: 'Annual Bookings', type: 'number', required: true },
        { key: 'code', label: 'Average Occupancy %', type: 'text', required: true },
        { key: 'status', label: 'Trend', type: 'select', options: ['Active', 'Completed'], required: true }
      ]
    },
    initialData: [
      { id: 'REP-B01', name: 'Santorini & Aegean Islands', category: 'Summer High Season', amount: 312, code: '94.2%', status: 'Active' },
      { id: 'REP-B02', name: 'Kyoto & Tokyo Imperial', category: 'Autumn Foliage', amount: 268, code: '89.6%', status: 'Active' },
      { id: 'REP-B03', name: 'Swiss Alps & Matterhorn', category: 'Winter Ski / Snow', amount: 245, code: '91.8%', status: 'Active' },
      { id: 'REP-B04', name: 'Serengeti & Maasai Mara', category: 'Year-Round Tropical', amount: 198, code: '86.4%', status: 'Active' },
      { id: 'REP-B05', name: 'Bora Bora French Polynesia', category: 'Year-Round Tropical', amount: 225, code: '95.0%', status: 'Active' }
    ]
  },

  'reports-customers': {
    config: {
      title: 'Customer Demographics & Retention',
      subtitle: 'Monitor High Net Worth individual profiles, lifetime value and NPS',
      icon: 'pi pi-users',
      breadcrumb: 'Reports & Analytics / Customers',
      entityName: 'Demographic Cohort',
      stats: [
        { label: 'Active VIP Directory', value: '894 Clients', icon: 'pi pi-users', color: 'teal' },
        { label: 'Repeat Traveler Ratio', value: '46.8%', icon: 'pi pi-sync', color: 'green' },
        { label: 'Net Promoter Score', value: '+92 NPS', icon: 'pi pi-heart', color: 'amber' },
        { label: 'Average Client LTV', value: '$38,900', icon: 'pi pi-dollar', color: 'blue' }
      ],
      columns: [
        { field: 'name', header: 'Client Cohort / Tier', sortable: true },
        { field: 'category', header: 'Origin Geography', sortable: true },
        { field: 'amount', header: 'Member Count', type: 'text', sortable: true },
        { field: 'code', header: 'Average Expeditions', type: 'text', sortable: true },
        { field: 'status', header: 'Tier Health', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'VIP Tier / Segment', type: 'text', required: true },
        { key: 'category', label: 'Primary Geographic Base', type: 'select', options: ['North America (US & Canada)', 'Western Europe (UK, FR, DE, CH)', 'Middle East (GCC)', 'Asia-Pacific (SG, HK, JP)', 'Latin America'], required: true },
        { key: 'amount', label: 'Client Count', type: 'number', required: true },
        { key: 'code', label: 'Average Expeditions Booked', type: 'text', required: true },
        { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Completed'], required: true }
      ]
    },
    initialData: [
      { id: 'REP-C01', name: 'Black Tier Ultra VIP ($100k+ LTV)', category: 'Western Europe (UK, FR, DE, CH)', amount: 142, code: '5.2 Expeditions', status: 'Active' },
      { id: 'REP-C02', name: 'Centurion Elite Members ($50k-$100k)', category: 'North America (US & Canada)', amount: 286, code: '3.6 Expeditions', status: 'Active' },
      { id: 'REP-C03', name: 'Private Royal Concierge Accounts', category: 'Middle East (GCC)', amount: 98, code: '6.4 Expeditions', status: 'Active' },
      { id: 'REP-C04', name: 'First-Time Luxury Voyagers', category: 'Asia-Pacific (SG, HK, JP)', amount: 368, code: '1.2 Expeditions', status: 'Active' }
    ]
  },

  // System
  notifications: {
    config: {
      title: 'System Notifications & Operational Alerts',
      subtitle: 'Monitor broadcast dispatches, system logs and high-priority travel alerts',
      icon: 'pi pi-bell',
      breadcrumb: 'System / Notifications',
      entityName: 'Notification Event',
      stats: [
        { label: 'Unread Alerts', value: '4 Critical', icon: 'pi pi-bell', color: 'amber' },
        { label: 'Dispatched Today', value: '28 Notices', icon: 'pi pi-send', color: 'blue' },
        { label: 'SMS & Email Gateway', value: 'Operational', icon: 'pi pi-check', color: 'green' },
        { label: 'System Uptime', value: '99.98%', icon: 'pi pi-shield', color: 'teal' }
      ],
      columns: [
        { field: 'name', header: 'Alert Title', sortable: true },
        { field: 'category', header: 'Severity Tier', sortable: true },
        { field: 'description', header: 'Event Details', sortable: false },
        { field: 'date', header: 'Timestamp', type: 'text', sortable: true },
        { field: 'status', header: 'State', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'Notification Headline', type: 'text', required: true },
        { key: 'category', label: 'Severity Level', type: 'select', options: ['Critical Alert', 'Operational Update', 'Payment Confirmation', 'VIP Guest Arrival'], required: true },
        { key: 'description', label: 'Detailed Message', type: 'textarea', required: true },
        { key: 'date', label: 'Time / Date', type: 'text', required: true },
        { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Completed'], required: true }
      ]
    },
    initialData: [
      { id: 'NOTIF-01', name: 'High-value wire settlement received ($34,500)', category: 'Payment Confirmation', description: 'Private jet charter booking VYC-905 cleared through JP Morgan Chase.', date: '12 mins ago', status: 'Active' },
      { id: 'NOTIF-02', name: 'Zermatt Helicopter landing clearance granted', category: 'Operational Update', description: 'Swiss Aviation authorities approved flight path for VIP arrival at Matterhorn lodge.', date: '35 mins ago', status: 'Active' },
      { id: 'NOTIF-03', name: 'New VIP Itinerary Request: Antarctica 14 Days', category: 'VIP Guest Arrival', description: 'Sir Arthur Pendelton submitted custom quote request for 12 travelers.', date: '2 hours ago', status: 'Active' },
      { id: 'NOTIF-04', name: 'Automated database snapshot backup finalized', category: 'Operational Update', description: 'Daily encrypted cloud backup complete with zero integrity errors.', date: '6 hours ago', status: 'Completed' }
    ]
  },

  'admin-users': {
    config: {
      title: 'Admin Users & Role Permissions',
      subtitle: 'Manage administrative staff, concierge access tiers and security roles',
      icon: 'pi pi-shield',
      breadcrumb: 'System / Admin Users & Roles',
      entityName: 'Staff Member',
      stats: [
        { label: 'Admin Accounts', value: '12 Users', icon: 'pi pi-shield', color: 'teal' },
        { label: 'Super Administrators', value: '2 Full Access', icon: 'pi pi-key', color: 'amber' },
        { label: '2FA Enforced Rate', value: '100%', icon: 'pi pi-lock', color: 'green' },
        { label: 'Current Sessions', value: '4 Active', icon: 'pi pi-user-check', color: 'blue' }
      ],
      columns: [
        { field: 'name', header: 'Administrator Name', sortable: true },
        { field: 'email', header: 'Email Address', sortable: true },
        { field: 'category', header: 'Assigned Role', sortable: true },
        { field: 'date', header: 'Last Active', type: 'text', sortable: true },
        { field: 'status', header: 'Account Status', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'Full Legal Name', type: 'text', required: true },
        { key: 'email', label: 'Company Email', type: 'text', required: true },
        { key: 'category', label: 'Permission Role', type: 'select', options: ['Super Administrator', 'Senior Concierge Lead', 'Financial Auditor', 'Operations & Logistics Manager', 'Content & Marketing Editor'], required: true },
        { key: 'date', label: 'Last Login', type: 'text', required: false },
        { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
      ]
    },
    initialData: [
      { id: 'ADM-01', name: 'Alexander Wright', email: 'alexander@voyagecraft.com', category: 'Super Administrator', date: 'Active Now', status: 'Active' },
      { id: 'ADM-02', name: 'Victoria Sterling', email: 'victoria.s@voyagecraft.com', category: 'Senior Concierge Lead', date: '14 mins ago', status: 'Active' },
      { id: 'ADM-03', name: 'Julian Beaumont', email: 'j.beaumont@voyagecraft.com', category: 'Operations & Logistics Manager', date: '1 hour ago', status: 'Active' },
      { id: 'ADM-04', name: 'Catherine De Medici', email: 'catherine.m@voyagecraft.com', category: 'Financial Auditor', date: 'Yesterday', status: 'Active' },
      { id: 'ADM-05', name: 'Lucas Van Der Bilt', email: 'lucas.v@voyagecraft.com', category: 'Content & Marketing Editor', date: '3 days ago', status: 'Active' }
    ]
  },

  profile: {
    config: {
      title: 'Administrator Profile & Security',
      subtitle: 'Manage administrative credentials, security preferences and personal bio',
      icon: 'pi pi-user',
      breadcrumb: 'System / My Profile',
      entityName: 'Profile Preference',
      stats: [
        { label: 'Role Authority', value: 'Super Administrator', icon: 'pi pi-shield', color: 'teal' },
        { label: 'Account Health', value: 'Secure (2FA Active)', icon: 'pi pi-lock', color: 'green' },
        { label: 'Managed Expeditions', value: '420+ Tours', icon: 'pi pi-compass', color: 'blue' },
        { label: 'Member Since', value: 'January 2024', icon: 'pi pi-calendar', color: 'amber' }
      ],
      columns: [
        { field: 'name', header: 'Setting / Parameter', sortable: true },
        { field: 'category', header: 'Category', sortable: true },
        { field: 'description', header: 'Configured Value', sortable: false },
        { field: 'status', header: 'Status', type: 'badge', sortable: true }
      ],
      fields: [
        { key: 'name', label: 'Setting Title', type: 'text', required: true },
        { key: 'category', label: 'Domain', type: 'select', options: ['Personal Information', 'Security & Access', 'Notification Preferences', 'Regional Preferences'], required: true },
        { key: 'description', label: 'Configured Value / Bio', type: 'textarea', required: true },
        { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], required: true }
      ]
    },
    initialData: [
      { id: 'PRF-01', name: 'Legal Name', category: 'Personal Information', description: 'Alexander Wright', status: 'Active' },
      { id: 'PRF-02', name: 'Primary Administrative Email', category: 'Personal Information', description: 'admin@voyagecraft.com', status: 'Active' },
      { id: 'PRF-03', name: 'Two-Factor Hardware Security (FIDO2)', category: 'Security & Access', description: 'YubiKey 5C NFC Primary + Authenticator App Backup', status: 'Active' },
      { id: 'PRF-04', name: 'Primary Operating Timezone', category: 'Regional Preferences', description: 'UTC-05:00 Eastern Time (US & Canada)', status: 'Active' },
      { id: 'PRF-05', name: 'Executive Direct Line', category: 'Personal Information', description: '+1 (800) 555-8790 ext. 01', status: 'Active' }
    ]
  }
};

