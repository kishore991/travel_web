export interface SidebarSection {
  title: string;
  roles?: string[];
  items: SidebarItem[];
}

export interface SidebarItem {
  label: string;
  icon: string;
  route: string;
  badge?: string;
  badgeColor?: string;
  roles?: string[]; // Allowed roles. If omitted, available to all authenticated roles.
  children?: { label: string; icon: string; route: string }[];
}

export const ADMIN_SIDEBAR_SECTIONS: SidebarSection[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', icon: 'pi pi-chart-bar', route: '/admin/dashboard' }
    ]
  },
  {
    title: 'Travel Management',
    items: [
      { label: 'Destinations', icon: 'pi pi-map-marker', route: '/admin/destinations' },
      { label: 'Tour Packages', icon: 'pi pi-map', route: '/admin/packages' },
      { label: 'Categories', icon: 'pi pi-tags', route: '/admin/categories', roles: ['Super Admin', 'Operations Manager', 'Content Editor'] },
      { label: 'Activities', icon: 'pi pi-ticket', route: '/admin/activities', roles: ['Super Admin', 'Operations Manager', 'VIP Concierge Specialist'] },
      { label: 'Hotels & Lodging', icon: 'pi pi-building', route: '/admin/hotels', roles: ['Super Admin', 'Operations Manager', 'VIP Concierge Specialist'] },
      { label: 'Transportation', icon: 'pi pi-car', route: '/admin/transportation', roles: ['Super Admin', 'Operations Manager'] },
      { label: 'Tour Guides', icon: 'pi pi-id-card', route: '/admin/guides', roles: ['Super Admin', 'Operations Manager', 'VIP Concierge Specialist'] }
    ]
  },
  {
    title: 'Booking Management',
    roles: ['Super Admin', 'Operations Manager', 'VIP Concierge Specialist'],
    items: [
      { label: 'All Bookings', icon: 'pi pi-calendar-check', route: '/admin/bookings', badge: '1,248' },
      { label: 'Booking Calendar', icon: 'pi pi-calendar', route: '/admin/booking-calendar' },
      { label: 'Booking Requests', icon: 'pi pi-inbox', route: '/admin/booking-requests', badge: '4 New', badgeColor: 'amber' },
      { label: 'Cancellations & Refunds', icon: 'pi pi-times-circle', route: '/admin/cancellations', roles: ['Super Admin', 'Operations Manager'] }
    ]
  },
  {
    title: 'Customer Management',
    roles: ['Super Admin', 'Operations Manager', 'VIP Concierge Specialist'],
    items: [
      { label: 'Customers', icon: 'pi pi-users', route: '/admin/customers' },
      { label: 'Live Concierge Chat', icon: 'pi pi-comments', route: '/admin/chat', badge: '3', badgeColor: 'emerald' },
      { label: 'Customer Reviews', icon: 'pi pi-star', route: '/admin/reviews', badge: '4.9★' },
      { label: 'Inquiries & Support', icon: 'pi pi-envelope', route: '/admin/inquiries', badge: '7 VIP', badgeColor: 'teal' }
    ]
  },
  {
    title: 'Business Management',
    roles: ['Super Admin', 'Operations Manager'],
    items: [
      { label: 'Payments & Ledger', icon: 'pi pi-wallet', route: '/admin/payments' },
      { label: 'Coupons & Discounts', icon: 'pi pi-ticket', route: '/admin/coupons' },
      { label: 'Offers & Promotions', icon: 'pi pi-percentage', route: '/admin/offers' }
    ]
  },
  {
    title: 'Content Management',
    roles: ['Super Admin', 'Content Editor'],
    items: [
      { label: 'Website Banners', icon: 'pi pi-image', route: '/admin/banners' },
      { label: 'Testimonials', icon: 'pi pi-thumbs-up', route: '/admin/testimonials' },
      { label: 'Blog / Travel Guides', icon: 'pi pi-book', route: '/admin/blogs' },
      { label: 'FAQs', icon: 'pi pi-question-circle', route: '/admin/faqs' }
    ]
  },
  {
    title: 'Reports & Analytics',
    roles: ['Super Admin', 'Operations Manager'],
    items: [
      { label: 'Revenue Reports', icon: 'pi pi-chart-line', route: '/admin/reports-revenue' },
      { label: 'Booking Reports', icon: 'pi pi-chart-pie', route: '/admin/reports-bookings' },
      { label: 'Customer Reports', icon: 'pi pi-user-plus', route: '/admin/reports-customers' }
    ]
  },
  {
    title: 'System',
    items: [
      { label: 'Notifications', icon: 'pi pi-bell', route: '/admin/notifications', badge: '4', badgeColor: 'red' },
      { label: 'Admin Users & Roles', icon: 'pi pi-shield', route: '/admin/admin-users', roles: ['Super Admin'] },
      { label: 'Settings', icon: 'pi pi-cog', route: '/admin/settings', roles: ['Super Admin'] },
      { label: 'My Profile', icon: 'pi pi-user', route: '/admin/profile' }
    ]
  }
];
