export interface ChatAttachment {
  type: 'image' | 'file' | 'package' | 'booking';
  title: string;
  url?: string;
  subtitle?: string;
  price?: number;
  size?: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  sender: 'admin' | 'guest';
  senderName: string;
  senderAvatar?: string;
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  attachment?: ChatAttachment;
}

export interface ChatGuest {
  id: string;
  name: string;
  avatar: string;
  email: string;
  phone: string;
  country: string;
  isOnline: boolean;
  lastActive: string;
  vipTier: 'Diamond VIP' | 'Gold VIP' | 'Standard';
  totalBookings: number;
  totalSpent: number;
  currentBooking?: {
    code: string;
    packageTitle: string;
    destination: string;
    dates: string;
    status: 'Confirmed' | 'In Progress' | 'Pending';
    amount: number;
  };
}

export interface ChatConversation {
  id: string;
  guest: ChatGuest;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  category: 'booking' | 'support' | 'vip' | 'general';
  isPinned?: boolean;
  assignedAgent?: string;
  messages: ChatMessage[];
}
