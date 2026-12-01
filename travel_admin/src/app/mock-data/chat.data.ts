import { ChatConversation } from '../models/chat.model';

export const MOCK_CHAT_CONVERSATIONS: ChatConversation[] = [
  {
    id: 'conv-1',
    guest: {
      id: 'cust-101',
      name: 'Sophia Martinez',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      email: 'sophia.martinez@executivetravel.com',
      phone: '+1 (555) 234-8901',
      country: 'United States',
      isOnline: true,
      lastActive: 'Just now',
      vipTier: 'Diamond VIP',
      totalBookings: 6,
      totalSpent: 48500,
      currentBooking: {
        code: 'BK-AMALFI-2026',
        packageTitle: 'Amalfi Coast Exclusive Cliffside Villa',
        destination: 'Positano, Italy',
        dates: 'Jul 14 - Jul 21, 2026',
        status: 'Confirmed',
        amount: 14200
      }
    },
    lastMessage: 'Could we arrange a private helicopter transfer from Naples International?',
    lastMessageTime: '10:42 AM',
    unreadCount: 2,
    category: 'vip',
    isPinned: true,
    assignedAgent: 'Alexander Wright',
    messages: [
      {
        id: 'msg-101',
        conversationId: 'conv-1',
        sender: 'guest',
        senderName: 'Sophia Martinez',
        senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        text: 'Hello Concierge! We are finalizing our arrival schedule for Positano next month.',
        timestamp: '10:35 AM',
        status: 'read'
      },
      {
        id: 'msg-102',
        conversationId: 'conv-1',
        sender: 'admin',
        senderName: 'Alexander Wright (Concierge)',
        text: 'Good morning Mrs. Martinez. It is a pleasure to assist you. Our private aviation team is on standby for your itinerary.',
        timestamp: '10:38 AM',
        status: 'read'
      },
      {
        id: 'msg-103',
        conversationId: 'conv-1',
        sender: 'guest',
        senderName: 'Sophia Martinez',
        senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        text: 'Could we arrange a private helicopter transfer from Naples International direct to the villa helipad?',
        timestamp: '10:42 AM',
        status: 'delivered'
      }
    ]
  },
  {
    id: 'conv-2',
    guest: {
      id: 'cust-102',
      name: 'Lord Henry Cavendish',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      email: 'henry.cavendish@mayfairholdings.co.uk',
      phone: '+44 20 7946 0192',
      country: 'United Kingdom',
      isOnline: true,
      lastActive: '5m ago',
      vipTier: 'Diamond VIP',
      totalBookings: 9,
      totalSpent: 82000,
      currentBooking: {
        code: 'BK-SAFARI-904',
        packageTitle: 'Serengeti Grand Migration Aerial Lodge',
        destination: 'Serengeti, Tanzania',
        dates: 'Aug 04 - Aug 12, 2026',
        status: 'In Progress',
        amount: 22400
      }
    },
    lastMessage: 'The charter tail number confirmed. Please send the wildlife guide dossier.',
    lastMessageTime: '09:18 AM',
    unreadCount: 0,
    category: 'vip',
    isPinned: true,
    assignedAgent: 'Alexander Wright',
    messages: [
      {
        id: 'msg-201',
        conversationId: 'conv-2',
        sender: 'admin',
        senderName: 'Alexander Wright',
        text: 'Lord Cavendish, your Cessna Caravan private bush charter flight is locked in for Kilimanjaro airstrip.',
        timestamp: '09:05 AM',
        status: 'read'
      },
      {
        id: 'msg-202',
        conversationId: 'conv-2',
        sender: 'guest',
        senderName: 'Lord Henry Cavendish',
        senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
        text: 'Splendid. The charter tail number confirmed. Please send the wildlife guide dossier.',
        timestamp: '09:18 AM',
        status: 'read'
      }
    ]
  },
  {
    id: 'conv-3',
    guest: {
      id: 'cust-103',
      name: 'Camille Laurent',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      email: 'c.laurent@parisianluxe.fr',
      phone: '+33 1 42 68 55 00',
      country: 'France',
      isOnline: false,
      lastActive: '2h ago',
      vipTier: 'Gold VIP',
      totalBookings: 3,
      totalSpent: 26500,
      currentBooking: {
        code: 'BK-KYOTO-441',
        packageTitle: 'Kyoto Imperial Ryokan & Private Tea Masters',
        destination: 'Kyoto, Japan',
        dates: 'Oct 02 - Oct 09, 2026',
        status: 'Confirmed',
        amount: 11800
      }
    },
    lastMessage: 'Can we reserve a table at Kitcho Arashiyama for Tuesday night?',
    lastMessageTime: 'Yesterday',
    unreadCount: 1,
    category: 'booking',
    assignedAgent: 'Elena Rostova',
    messages: [
      {
        id: 'msg-301',
        conversationId: 'conv-3',
        sender: 'guest',
        senderName: 'Camille Laurent',
        senderAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
        text: 'Bonjour! Can we reserve a table at Kitcho Arashiyama for Tuesday night? 2 guests.',
        timestamp: 'Yesterday 4:15 PM',
        status: 'read'
      }
    ]
  },
  {
    id: 'conv-4',
    guest: {
      id: 'cust-104',
      name: 'Kenji Takahashi',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      email: 'kenji.takahashi@tokyotech.jp',
      phone: '+81 3 5555 0143',
      country: 'Japan',
      isOnline: true,
      lastActive: 'Online',
      vipTier: 'Gold VIP',
      totalBookings: 2,
      totalSpent: 18900,
      currentBooking: {
        code: 'BK-SWISS-772',
        packageTitle: 'Zermatt Private Chalet & Heli-Skiing',
        destination: 'Zermatt, Switzerland',
        dates: 'Dec 18 - Dec 26, 2026',
        status: 'Pending',
        amount: 19500
      }
    },
    lastMessage: 'I uploaded the medical travel insurance certificate.',
    lastMessageTime: 'Yesterday',
    unreadCount: 0,
    category: 'support',
    assignedAgent: 'Alexander Wright',
    messages: [
      {
        id: 'msg-401',
        conversationId: 'conv-4',
        sender: 'guest',
        senderName: 'Kenji Takahashi',
        senderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
        text: 'I uploaded the medical travel insurance certificate.',
        timestamp: 'Yesterday 11:20 AM',
        status: 'read',
        attachment: {
          type: 'file',
          title: 'Allianz_Global_Assistance_Policy_772.pdf',
          size: '1.4 MB'
        }
      },
      {
        id: 'msg-402',
        conversationId: 'conv-4',
        sender: 'admin',
        senderName: 'Alexander Wright',
        text: 'Document validated and attached to your dossier, Mr. Takahashi. All set!',
        timestamp: 'Yesterday 11:35 AM',
        status: 'read'
      }
    ]
  },
  {
    id: 'conv-5',
    guest: {
      id: 'cust-105',
      name: 'Isabella & Mateo Rossi',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      email: 'mateo.rossi@milanodesign.it',
      phone: '+39 02 8901 2345',
      country: 'Italy',
      isOnline: false,
      lastActive: 'Yesterday',
      vipTier: 'Standard',
      totalBookings: 1,
      totalSpent: 8500
    },
    lastMessage: 'Thank you for updating our dietary preferences with the chef.',
    lastMessageTime: 'May 12',
    unreadCount: 0,
    category: 'general',
    assignedAgent: 'Elena Rostova',
    messages: [
      {
        id: 'msg-501',
        conversationId: 'conv-5',
        sender: 'guest',
        senderName: 'Isabella & Mateo Rossi',
        text: 'Thank you for updating our dietary preferences with the chef.',
        timestamp: 'May 12, 02:40 PM',
        status: 'read'
      }
    ]
  }
];

export const CANNED_RESPONSES = [
  'Our private chauffeur will meet you at the gate with your personalized name board.',
  'Your bespoke itinerary has been updated and synchronized with your mobile wallet.',
  'We have reconfirmed your private helicopter transfer with Naples Aviation.',
  'A complimentary bottle of Dom Pérignon vintage will be awaiting your arrival.',
  'The private executive chef has accommodated all stated dietary preferences.',
  'Your reservation has been confirmed with priority VIP seating.'
];
