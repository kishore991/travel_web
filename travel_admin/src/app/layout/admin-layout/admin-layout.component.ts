import { Component, signal, inject } from '@angular/core';

import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { DrawerModule } from 'primeng/drawer';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    DrawerModule,
    ConfirmDialogModule,
    SidebarComponent,
    HeaderComponent,
    FooterComponent
],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss'
})
export class AdminLayoutComponent {
  sidebarCollapsed = signal<boolean>(false);
  mobileSidebarOpen = signal<boolean>(false);
  currentTitle = signal<string>('Executive Dashboard');
  currentCategory = signal<string>('Overview');

  private routeMetaMap: Record<string, { title: string; category: string }> = {
    '/admin/dashboard': { title: 'Executive Dashboard', category: 'Overview' },
    '/admin/destinations': { title: 'Destinations', category: 'Travel Management' },
    '/admin/packages/create': { title: 'Add New Product', category: 'Travel Management' },
    '/admin/packages/edit': { title: 'Edit Product', category: 'Travel Management' },
    '/admin/packages': { title: 'Tour Packages', category: 'Travel Management' },
    '/admin/categories': { title: 'Tour Categories', category: 'Travel Management' },
    '/admin/activities': { title: 'Activities & Excursions', category: 'Travel Management' },
    '/admin/hotels': { title: 'Hotels & Lodging', category: 'Travel Management' },
    '/admin/transportation': { title: 'Fleet Transportation', category: 'Travel Management' },
    '/admin/guides': { title: 'Tour Guides & Specialists', category: 'Travel Management' },
    '/admin/bookings': { title: 'All Bookings', category: 'Booking Management' },
    '/admin/booking-calendar': { title: 'Booking Calendar', category: 'Booking Management' },
    '/admin/booking-requests': { title: 'Booking Requests', category: 'Booking Management' },
    '/admin/cancellations': { title: 'Cancellations & Refunds', category: 'Booking Management' },
    '/admin/customers': { title: 'Customer Directory', category: 'Customer Management' },
    '/admin/reviews': { title: 'Reviews Moderation', category: 'Customer Management' },
    '/admin/inquiries': { title: 'Inquiries & Support', category: 'Customer Management' },
    '/admin/payments': { title: 'Payments & Ledger', category: 'Business Management' },
    '/admin/coupons': { title: 'Coupons & Vouchers', category: 'Business Management' },
    '/admin/offers': { title: 'Offers & Promotions', category: 'Business Management' },
    '/admin/banners': { title: 'Website Banners', category: 'Content Management' },
    '/admin/testimonials': { title: 'Client Testimonials', category: 'Content Management' },
    '/admin/blogs/create-blog': { title: 'Create New Blog', category: 'Content Management' },
    '/admin/blogs/create-guide': { title: 'Publish Luxury Travel Guide', category: 'Content Management' },
    '/admin/blogs/create': { title: 'Publish Luxury Travel Guide', category: 'Content Management' },
    '/admin/blogs/edit': { title: 'Edit Travel Guide / Blog', category: 'Content Management' },
    '/admin/blogs': { title: 'Blog Travel Guides', category: 'Content Management' },
    '/admin/faqs': { title: 'Frequently Asked Questions', category: 'Content Management' },
    '/admin/reports-revenue': { title: 'Revenue Reports', category: 'Reports & Analytics' },
    '/admin/reports-bookings': { title: 'Booking Velocity Reports', category: 'Reports & Analytics' },
    '/admin/reports-customers': { title: 'Customer Analytics', category: 'Reports & Analytics' },
    '/admin/notifications': { title: 'System Notifications', category: 'System' },
    '/admin/admin-users/create': { title: 'Add New Employee', category: 'System' },
    '/admin/admin-users/edit': { title: 'Edit Employee', category: 'System' },
    '/admin/admin-users': { title: 'Admin Users & Roles', category: 'System' },
    '/admin/settings': { title: 'Platform Settings', category: 'System' },
    '/admin/profile': { title: 'My Profile & Security', category: 'System' }
  };

  private readonly router = inject(Router);

  constructor() {
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe(event => {
      this.updateMetadata(event.urlAfterRedirects || event.url);
    });
    this.updateMetadata(this.router.url);
  }

  private updateMetadata(url: string): void {
    const matched = Object.entries(this.routeMetaMap).find(([path]) => url.startsWith(path));
    if (matched) {
      this.currentTitle.set(matched[1].title);
      this.currentCategory.set(matched[1].category);
    } else {
      this.currentTitle.set('Executive Dashboard');
      this.currentCategory.set('Overview');
    }
  }

  toggleSidebar(): void {
    this.sidebarCollapsed.update(v => !v);
  }

  toggleMobileSidebar(): void {
    this.mobileSidebarOpen.update(v => !v);
  }

  closeMobileSidebar(): void {
    this.mobileSidebarOpen.set(false);
  }
}
