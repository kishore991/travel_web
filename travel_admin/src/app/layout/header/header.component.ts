import { Component, output, input, signal, HostListener, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { BadgeModule } from 'primeng/badge';
import { MenuModule } from 'primeng/menu';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { forkJoin, of, catchError } from 'rxjs';
import { ToastService } from '../../services/toast.service';
import { DialogService } from 'primeng/dynamicdialog';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { DestinationService } from '../../services/destination.service';
import { PackageService } from '../../services/package.service';
import { BookingService } from '../../services/booking.service';
import { InquiryService } from '../../services/inquiry.service';
import { SystemNotification } from '../../models/notification.model';
import { Destination } from '../../models/destination.model';
import { TourPackage } from '../../models/package.model';
import { Booking } from '../../models/booking.model';
import { InquiryItem } from '../../services/inquiry.service';
import { ConfirmDialogComponent } from '../../dialogs';

export interface HeaderNotification {
  id: string;
  title: string;
  description: string; 
  time: string; 
  type: 'booking' | 'payment' | 'alert' | 'vip';
  unread: boolean;
  icon: string;
  color: string;
}

export interface SearchResultItem {
  id: string;
  category: 'Page' | 'Destination' | 'Package' | 'Booking' | 'Inquiry';
  title: string;
  subtitle: string;
  icon: string;
  iconBg: string;
  route: string;
  badge?: string;
  badgeClass?: string;
}

const ADMIN_PAGES: SearchResultItem[] = [
  { id: 'page-dash', category: 'Page', title: 'Executive Dashboard', subtitle: 'System metrics and executive overview', icon: 'pi pi-chart-bar', iconBg: 'bg-teal-50 text-teal-600', route: '/admin/dashboard' },
  { id: 'page-dest', category: 'Page', title: 'Destinations', subtitle: 'Manage curated travel destinations', icon: 'pi pi-map-marker', iconBg: 'bg-blue-50 text-blue-600', route: '/admin/destinations' },
  { id: 'page-pkg', category: 'Page', title: 'Tour Packages', subtitle: 'Curated itineraries and travel bundles', icon: 'pi pi-compass', iconBg: 'bg-amber-50 text-amber-600', route: '/admin/packages' },
  { id: 'page-cat', category: 'Page', title: 'Categories', subtitle: 'Travel styles and adventure categories', icon: 'pi pi-tags', iconBg: 'bg-indigo-50 text-indigo-600', route: '/admin/categories' },
  { id: 'page-act', category: 'Page', title: 'Activities & Experiences', subtitle: 'Guided excursions and adventure events', icon: 'pi pi-sun', iconBg: 'bg-orange-50 text-orange-600', route: '/admin/activities' },
  { id: 'page-hot', category: 'Page', title: 'Hotels & Resorts', subtitle: 'Luxury stays and partner resorts', icon: 'pi pi-building', iconBg: 'bg-purple-50 text-purple-600', route: '/admin/hotels' },
  { id: 'page-trn', category: 'Page', title: 'Transportation', subtitle: 'Private transfers, flights, and charters', icon: 'pi pi-car', iconBg: 'bg-cyan-50 text-cyan-600', route: '/admin/transportation' },
  { id: 'page-gui', category: 'Page', title: 'Tour Guides', subtitle: 'Specialist concierge guides and hosts', icon: 'pi pi-id-card', iconBg: 'bg-emerald-50 text-emerald-600', route: '/admin/guides' },
  { id: 'page-bkg', category: 'Page', title: 'Bookings Management', subtitle: 'Track and verify reservations', icon: 'pi pi-ticket', iconBg: 'bg-blue-50 text-blue-600', route: '/admin/bookings' },
  { id: 'page-cal', category: 'Page', title: 'Booking Calendar', subtitle: 'Scheduled departure schedules', icon: 'pi pi-calendar', iconBg: 'bg-pink-50 text-pink-600', route: '/admin/booking-calendar' },
  { id: 'page-bkr', category: 'Page', title: 'Booking Requests', subtitle: 'Custom group inquiries & requests', icon: 'pi pi-send', iconBg: 'bg-teal-50 text-teal-600', route: '/admin/booking-requests' },
  { id: 'page-can', category: 'Page', title: 'Cancellations & Refunds', subtitle: 'Cancellation and dispute handling', icon: 'pi pi-times-circle', iconBg: 'bg-red-50 text-red-600', route: '/admin/cancellations' },
  { id: 'page-cus', category: 'Page', title: 'Customer Directory', subtitle: 'VIP travelers and member profiles', icon: 'pi pi-users', iconBg: 'bg-violet-50 text-violet-600', route: '/admin/customers' },
  { id: 'page-inq', category: 'Page', title: 'Client Inquiries & Concierge', subtitle: 'VIP requests and bespoke questions', icon: 'pi pi-envelope', iconBg: 'bg-amber-50 text-amber-600', route: '/admin/inquiries' },
  { id: 'page-cha', category: 'Page', title: 'Live Support Chat', subtitle: 'Real-time traveler messaging', icon: 'pi pi-comments', iconBg: 'bg-teal-50 text-teal-600', route: '/admin/chat' },
  { id: 'page-rev', category: 'Page', title: 'Reviews & Feedback', subtitle: 'Traveler ratings and guest reviews', icon: 'pi pi-star', iconBg: 'bg-yellow-50 text-yellow-600', route: '/admin/reviews' },
  { id: 'page-pay', category: 'Page', title: 'Payments & Billing', subtitle: 'Financial ledger and transactions', icon: 'pi pi-credit-card', iconBg: 'bg-emerald-50 text-emerald-600', route: '/admin/payments' },
  { id: 'page-cpn', category: 'Page', title: 'Coupons & Vouchers', subtitle: 'Promotional discount codes', icon: 'pi pi-percentage', iconBg: 'bg-rose-50 text-rose-600', route: '/admin/coupons' },
  { id: 'page-off', category: 'Page', title: 'Promotions & Offers', subtitle: 'Seasonal campaigns and bundles', icon: 'pi pi-gift', iconBg: 'bg-fuchsia-50 text-fuchsia-600', route: '/admin/offers' },
  { id: 'page-ban', category: 'Page', title: 'Hero Banners', subtitle: 'Website promotional hero slides', icon: 'pi pi-images', iconBg: 'bg-sky-50 text-sky-600', route: '/admin/banners' },
  { id: 'page-tes', category: 'Page', title: 'Testimonials', subtitle: 'VIP guest endorsements', icon: 'pi pi-heart', iconBg: 'bg-red-50 text-red-600', route: '/admin/testimonials' },
  { id: 'page-blg', category: 'Page', title: 'Blog Articles', subtitle: 'Travel guides and editorial stories', icon: 'pi pi-book', iconBg: 'bg-indigo-50 text-indigo-600', route: '/admin/blogs' },
  { id: 'page-faq', category: 'Page', title: 'FAQs', subtitle: 'Traveler help center answers', icon: 'pi pi-question-circle', iconBg: 'bg-slate-50 text-slate-600', route: '/admin/faqs' },
  { id: 'page-rev-rep', category: 'Page', title: 'Revenue Reports', subtitle: 'Gross earnings and ledger analytics', icon: 'pi pi-chart-line', iconBg: 'bg-green-50 text-green-600', route: '/admin/reports-revenue' },
  { id: 'page-bkg-rep', category: 'Page', title: 'Booking Reports', subtitle: 'Reservation velocity and analytics', icon: 'pi pi-chart-pie', iconBg: 'bg-blue-50 text-blue-600', route: '/admin/reports-bookings' },
  { id: 'page-cus-rep', category: 'Page', title: 'Customer Reports', subtitle: 'VIP client demographics and retention', icon: 'pi pi-user-plus', iconBg: 'bg-purple-50 text-purple-600', route: '/admin/reports-customers' },
  { id: 'page-adm', category: 'Page', title: 'Admin Users', subtitle: 'RBAC permissions and team access', icon: 'pi pi-shield', iconBg: 'bg-purple-50 text-purple-600', route: '/admin/admin-users' },
  { id: 'page-set', category: 'Page', title: 'System Settings', subtitle: 'Platform preferences and configuration', icon: 'pi pi-cog', iconBg: 'bg-slate-50 text-slate-600', route: '/admin/settings' },
  { id: 'page-pro', category: 'Page', title: 'Executive Profile', subtitle: 'Your account credentials and security', icon: 'pi pi-user', iconBg: 'bg-teal-50 text-teal-600', route: '/admin/profile' }
];

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    BadgeModule,
    MenuModule,
    OverlayBadgeModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  currentTitle = input<string>('Executive Dashboard');
  currentCategory = input<string>('Overview');
  toggleMobileSidebar = output<void>();

  @ViewChild('searchInput') searchInputRef?: ElementRef<HTMLInputElement>;
  @ViewChild('searchContainer') searchContainerRef?: ElementRef<HTMLElement>;

  private router = inject(Router);
  private toast = inject(ToastService);
  private authService = inject(AuthService);
  private notificationService = inject(NotificationService);
  private destinationService = inject(DestinationService);
  private packageService = inject(PackageService);
  private bookingService = inject(BookingService);
  private inquiryService = inject(InquiryService);
  private dialogService = inject(DialogService);
  private elementRef = inject(ElementRef);

  searchQuery = signal<string>('');
  searchDropdownOpen = signal<boolean>(false);
  searchResults = signal<SearchResultItem[]>([]);

  notificationDropdownOpen = signal<boolean>(false);
  profileDropdownOpen = signal<boolean>(false);

  currentUser = this.authService.currentUser;
  notifications = this.notificationService.notifications;
  unreadCount = this.notificationService.unreadCount;

  private destinations: Destination[] = [];
  private packages: TourPackage[] = [];
  private bookings: Booking[] = [];
  private inquiries: InquiryItem[] = [];
  private dataLoaded = false;

  constructor() {
    this.notificationService.loadNotifications().subscribe();
    this.loadSearchData();
  }

  loadSearchData(): void {
    if (this.dataLoaded) return;
    this.dataLoaded = true;

    forkJoin({
      destinations: this.destinationService.getDestinations().pipe(catchError(() => of([]))),
      packages: this.packageService.getPackages().pipe(catchError(() => of([]))),
      bookings: this.bookingService.getBookings().pipe(catchError(() => of([]))),
      inquiries: this.inquiryService.getInquiries().pipe(catchError(() => of([])))
    }).subscribe(data => {
      this.destinations = data.destinations || [];
      this.packages = data.packages || [];
      this.bookings = data.bookings || [];
      this.inquiries = data.inquiries || [];
    });
  }

  onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const q = target.value;
    this.searchQuery.set(q);
    this.performSearch(q);
  }

  onSearchFocus(): void {
    this.loadSearchData();
    if (this.searchQuery().trim().length > 0) {
      this.searchDropdownOpen.set(true);
    }
  }

  clearSearch(): void {
    this.searchQuery.set('');
    this.searchResults.set([]);
    this.searchDropdownOpen.set(false);
    this.searchInputRef?.nativeElement.focus();
  }

  performSearch(query: string): void {
    const q = query.trim().toLowerCase();
    if (!q) {
      this.searchResults.set([]);
      this.searchDropdownOpen.set(false);
      return;
    }

    this.searchDropdownOpen.set(true);
    const results: SearchResultItem[] = [];

    const matchedPages = ADMIN_PAGES.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.route.toLowerCase().includes(q)
    );
    results.push(...matchedPages.slice(0, 4));

    const matchedDestinations = this.destinations.filter(d =>
      d.name?.toLowerCase().includes(q) ||
      d.country?.toLowerCase().includes(q) ||
      d.region?.toLowerCase().includes(q)
    );
    for (const d of matchedDestinations.slice(0, 3)) {
      results.push({
        id: `dest-${d.id}`,
        category: 'Destination',
        title: d.name,
        subtitle: `${d.country} · ${d.region || 'Curated Destination'}`,
        icon: 'pi pi-map-marker',
        iconBg: 'bg-blue-50 text-blue-600',
        route: '/admin/destinations',
        badge: d.status || 'Active',
        badgeClass: d.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
      });
    }

    const matchedPackages = this.packages.filter(p =>
      p.title?.toLowerCase().includes(q) ||
      p.destinationName?.toLowerCase().includes(q) ||
      p.country?.toLowerCase().includes(q) ||
      p.category?.toLowerCase().includes(q)
    );
    for (const p of matchedPackages.slice(0, 3)) {
      results.push({
        id: `pkg-${p.id}`,
        category: 'Package',
        title: p.title,
        subtitle: `${p.destinationName || 'Package'} · ${p.durationDays ? p.durationDays + ' Days' : 'Tour'} · $${p.price || 0}`,
        icon: 'pi pi-compass',
        iconBg: 'bg-amber-50 text-amber-600',
        route: '/admin/packages',
        badge: p.status || 'Active',
        badgeClass: p.status === 'Active' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-600'
      });
    }

    const matchedBookings = this.bookings.filter(b =>
      b.bookingCode?.toLowerCase().includes(q) ||
      b.customerName?.toLowerCase().includes(q) ||
      b.packageTitle?.toLowerCase().includes(q) ||
      b.destinationName?.toLowerCase().includes(q)
    );
    for (const b of matchedBookings.slice(0, 3)) {
      results.push({
        id: `bk-${b.id}`,
        category: 'Booking',
        title: `${b.bookingCode} - ${b.customerName}`,
        subtitle: `${b.packageTitle || b.destinationName || 'Booking'} · $${b.totalAmount || 0}`,
        icon: 'pi pi-ticket',
        iconBg: 'bg-emerald-50 text-emerald-600',
        route: '/admin/bookings',
        badge: b.bookingStatus || 'Confirmed',
        badgeClass: b.bookingStatus === 'Confirmed' ? 'bg-teal-50 text-teal-700' : 'bg-amber-50 text-amber-700'
      });
    }

    const matchedInquiries = this.inquiries.filter(i =>
      i.name?.toLowerCase().includes(q) ||
      i.customer?.toLowerCase().includes(q) ||
      i.category?.toLowerCase().includes(q) ||
      i.email?.toLowerCase().includes(q) ||
      (i.message && i.message.toLowerCase().includes(q))
    );
    for (const i of matchedInquiries.slice(0, 3)) {
      results.push({
        id: `inq-${i.id}`,
        category: 'Inquiry',
        title: `${i.name || i.customer} (${i.category || 'Inquiry'})`,
        subtitle: i.message ? (i.message.length > 50 ? i.message.substring(0, 50) + '...' : i.message) : (i.email || 'Client Inquiry'),
        icon: 'pi pi-envelope',
        iconBg: 'bg-violet-50 text-violet-600',
        route: '/admin/inquiries',
        badge: i.status || 'open',
        badgeClass: i.status === 'active' || i.status === 'open' ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-600'
      });
    }

    this.searchResults.set(results);
  }

  selectResult(item: SearchResultItem): void {
    this.searchDropdownOpen.set(false);
    this.router.navigateByUrl(item.route);
    this.toast.info(`Opened ${item.title}`, item.category);
  }

  toggleNotifications(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.notificationDropdownOpen.update(v => !v);
    if (this.notificationDropdownOpen()) {
      this.profileDropdownOpen.set(false);
      this.searchDropdownOpen.set(false);
    }
  }

  toggleProfile(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.profileDropdownOpen.update(v => !v);
    if (this.profileDropdownOpen()) {
      this.notificationDropdownOpen.set(false);
      this.searchDropdownOpen.set(false);
    }
  }

  closeDropdowns(): void {
    this.notificationDropdownOpen.set(false);
    this.profileDropdownOpen.set(false);
    this.searchDropdownOpen.set(false);
  }

  navigateTo(route: string): void {
    this.closeDropdowns();
    this.router.navigateByUrl(route);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (this.searchContainerRef && !this.searchContainerRef.nativeElement.contains(target)) {
      this.searchDropdownOpen.set(false);
    }
    const clickedInside = this.elementRef.nativeElement.contains(target);
    if (!clickedInside) {
      this.closeDropdowns();
    }
  }

  @HostListener('window:keydown', ['$event'])
  onWindowKeyDown(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.searchInputRef?.nativeElement.focus();
      this.searchInputRef?.nativeElement.select();
      if (this.searchQuery().trim().length > 0) {
        this.searchDropdownOpen.set(true);
      }
    } else if (event.key === 'Escape') {
      this.searchDropdownOpen.set(false);
    }
  }

  onNotificationClick(n: SystemNotification): void {
    if (n.unread) {
      this.notificationService.markAsRead(n.id).subscribe();
    }
    this.navigateTo('/admin/notifications');
  }

  markAllAsRead(): void {
    this.notificationService.markAllAsRead();
    this.toast.info('All alerts marked as read', 'Notifications');
  }

  onGlobalSearch(): void {
    const list = this.searchResults();
    if (list.length > 0) {
      this.selectResult(list[0]);
      return;
    }

    const q = this.searchQuery().trim().toLowerCase();
    if (!q) return;

    this.searchDropdownOpen.set(false);

    if (q.includes('dest') || q.includes('santo') || q.includes('kyoto') || q.includes('swiss')) {
      this.router.navigate(['/admin/destinations']);
    } else if (q.includes('book') || q.includes('reserv') || q.includes('order')) {
      this.router.navigate(['/admin/bookings']);
    } else if (q.includes('cust') || q.includes('user') || q.includes('client')) {
      this.router.navigate(['/admin/customers']);
    } else if (q.includes('pay') || q.includes('trans') || q.includes('money')) {
      this.router.navigate(['/admin/payments']);
    } else if (q.includes('pack') || q.includes('tour')) {
      this.router.navigate(['/admin/packages']);
    } else {
      this.router.navigate(['/admin/dashboard']);
    }

    this.toast.info(`Filtered administrative records matching "${q}"`, 'Search Dispatch');
  }

  confirmLogout(): void {
    this.closeDropdowns();
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        header: 'Confirm Administrative Sign-Out',
        title: 'End Current Session?',
        message: 'Are you sure you want to end your executive admin session?',
        icon: 'pi pi-sign-out',
        iconBgClass: 'bg-amber-50 text-amber-600',
        confirmLabel: 'Yes, Sign Out',
        confirmIcon: 'pi pi-sign-out'
      }
    });
    ref?.onClose.subscribe((confirmed: boolean) => {
      if (confirmed) this.performLogout();
    });
  }

  performLogout(): void {
    this.toast.info('You have been safely signed out.', 'Session Concluded');
    this.authService.logout();
  }
}
