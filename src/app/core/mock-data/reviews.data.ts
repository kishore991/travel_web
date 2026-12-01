import { Review } from '../models/review.model';

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    packageId: 'pkg-1',
    packageTitle: 'Santorini Sunset Odyssey & Private Yacht',
    customerName: 'Victoria Sterling',
    customerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    customerCountry: 'United Kingdom',
    rating: 5,
    date: '2026-01-20',
    title: 'An ethereal paradise exceeding all imagination',
    comment: 'The private catamaran cruise during caldera sunset was the highlight of our decade. Exceptional sommelier tastings and seamless helicopter transfers.',
    status: 'Approved',
    verified: true,
    adminReply: 'Thank you Victoria. Our team in Oia was thrilled to host your milestone anniversary celebration.'
  },
  {
    id: 'rev-2',
    packageId: 'pkg-2',
    packageTitle: 'Kyoto Zen Heritage & Geisha Culture',
    customerName: 'Marcus Sterling',
    customerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    customerCountry: 'United Kingdom',
    rating: 5,
    date: '2026-01-28',
    title: 'Unmatched cultural immersion in Japan',
    comment: 'Access to private Zen temples before general opening hours was worth every penny. The banquet with the Geiko in Gion was unforgettable.',
    status: 'Approved',
    verified: true
  },
  {
    id: 'rev-3',
    packageId: 'pkg-5',
    packageTitle: 'Serengeti Migration & Ngorongoro Crater Safari',
    customerName: 'Julian Henderson',
    customerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    customerCountry: 'Switzerland',
    rating: 5,
    date: '2026-02-04',
    title: 'Sunrise hot air balloon over the migration',
    comment: 'Seeing a river crossing from the sky at sunrise is burned into my soul. Singita Faru Faru camp hospitality was supreme.',
    status: 'Approved',
    verified: true,
    adminReply: 'A pleasure Julian! We look forward to guiding your Antarctic voyage next winter.'
  }
];

