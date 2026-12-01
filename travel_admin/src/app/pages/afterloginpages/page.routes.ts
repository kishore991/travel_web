import { Routes } from '@angular/router';

export const PAGE_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard'
  },
  // Overview
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent)
  },

  // Travel Management
  {
    path: 'destinations',
    loadComponent: () => import('./destinations/destinations.component').then(m => m.DestinationsComponent)
  },
  {
    path: 'packages',
    loadComponent: () => import('./packages/packages.component').then(m => m.PackagesComponent)
  },
  {
    path: 'packages/create',
    loadComponent: () => import('./packages/package-form/package-form.component').then(m => m.PackageFormComponent)
  },
  {
    path: 'packages/edit/:id',
    loadComponent: () => import('./packages/package-form/package-form.component').then(m => m.PackageFormComponent)
  },
  {
    path: 'categories',
    loadComponent: () => import('./categories/categories.component').then(m => m.CategoriesComponent)
  },
  {
    path: 'activities',
    loadComponent: () => import('./activities/activities.component').then(m => m.ActivitiesComponent)
  },
  {
    path: 'hotels',
    loadComponent: () => import('./hotels/hotels.component').then(m => m.HotelsComponent)
  },
  {
    path: 'transportation',
    loadComponent: () => import('./transportation/transportation.component').then(m => m.TransportationComponent)
  },
  {
    path: 'guides',
    loadComponent: () => import('./guides/guides.component').then(m => m.GuidesComponent)
  },

  // Booking Management
  {
    path: 'bookings',
    loadComponent: () => import('./bookings/bookings.component').then(m => m.BookingsComponent)
  },
  {
    path: 'booking-calendar',
    loadComponent: () => import('./booking-calendar/booking-calendar.component').then(m => m.BookingCalendarComponent)
  },
  {
    path: 'booking-requests',
    loadComponent: () => import('./booking-requests/booking-requests.component').then(m => m.BookingRequestsComponent)
  },
  {
    path: 'cancellations',
    loadComponent: () => import('./cancellations/cancellations.component').then(m => m.CancellationsComponent)
  },

  // Customer Management
  {
    path: 'customers',
    loadComponent: () => import('./customers/customers.component').then(m => m.CustomersComponent)
  },
  {
    path: 'chat',
    loadComponent: () => import('./chat/chat.component').then(m => m.ChatComponent)
  },
  {
    path: 'reviews',
    loadComponent: () => import('./reviews/reviews.component').then(m => m.ReviewsComponent)
  },
  {
    path: 'inquiries',
    loadComponent: () => import('./inquiries/inquiries.component').then(m => m.InquiriesComponent)
  },

  // Business Management
  {
    path: 'payments',
    loadComponent: () => import('./payments/payments.component').then(m => m.PaymentsComponent)
  },
  {
    path: 'coupons',
    loadComponent: () => import('./coupons/coupons.component').then(m => m.CouponsComponent)
  },
  {
    path: 'offers',
    loadComponent: () => import('./offers/offers.component').then(m => m.OffersComponent)
  },

  // Content Management
  {
    path: 'banners',
    loadComponent: () => import('./banners/banners.component').then(m => m.BannersComponent)
  },
  {
    path: 'testimonials',
    loadComponent: () => import('./testimonials/testimonials.component').then(m => m.TestimonialsComponent)
  },
  {
    path: 'blogs',
    loadComponent: () => import('./articles/articles.component').then(m => m.ArticlesComponent)
  },
  {
    path: 'blogs/create',
    loadComponent: () => import('./articles/article-form/article-form.component').then(m => m.ArticleFormComponent)
  },
  {
    path: 'blogs/create-guide',
    loadComponent: () => import('./articles/article-form/article-form.component').then(m => m.ArticleFormComponent)
  },
  {
    path: 'blogs/create-blog',
    loadComponent: () => import('./articles/article-form/article-form.component').then(m => m.ArticleFormComponent)
  },
  {
    path: 'blogs/edit/:id',
    loadComponent: () => import('./articles/article-form/article-form.component').then(m => m.ArticleFormComponent)
  },
  {
    path: 'articles',
    redirectTo: 'blogs',
    pathMatch: 'full'
  },
  {
    path: 'articles/create',
    redirectTo: 'blogs/create',
    pathMatch: 'full'
  },
  {
    path: 'articles/edit/:id',
    loadComponent: () => import('./articles/article-form/article-form.component').then(m => m.ArticleFormComponent)
  },
  {
    path: 'faqs',
    loadComponent: () => import('./faqs/faqs.component').then(m => m.FaqsComponent)
  },

  // Reports & Analytics
  {
    path: 'reports-revenue',
    loadComponent: () => import('./reports/revenue-reports.component').then(m => m.RevenueReportsComponent)
  },
  {
    path: 'reports-bookings',
    loadComponent: () => import('./reports/booking-reports.component').then(m => m.BookingReportsComponent)
  },
  {
    path: 'reports-customers',
    loadComponent: () => import('./reports/customer-reports.component').then(m => m.CustomerReportsComponent)
  },

  // System
  {
    path: 'notifications',
    loadComponent: () => import('./notifications/notifications.component').then(m => m.NotificationsComponent)
  },
  {
    path: 'admin-users',
    loadComponent: () => import('./admin-users/admin-users.component').then(m => m.AdminUsersComponent)
  },
  {
    path: 'admin-users/create',
    loadComponent: () => import('./admin-users/user-form/user-form.component').then(m => m.UserFormComponent)
  },
  {
    path: 'admin-users/edit/:id',
    loadComponent: () => import('./admin-users/user-form/user-form.component').then(m => m.UserFormComponent)
  },
  {
    path: 'settings',
    loadComponent: () => import('./settings/settings.component').then(m => m.SettingsComponent)
  },
  {
    path: 'profile',
    loadComponent: () => import('./profile/profile.component').then(m => m.ProfileComponent)
  }
];
