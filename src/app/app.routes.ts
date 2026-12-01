import { Routes } from '@angular/router';
import { guestGuard } from './core/guards/guest.guard';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./pages/afterloginpages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'destinations',
    loadComponent: () => import('./pages/afterloginpages/destinations/destinations.component').then(m => m.DestinationsComponent)
  },
  {
    path: 'packages',
    loadComponent: () => import('./pages/afterloginpages/packages/packages.component').then(m => m.PackagesComponent)
  },
  {
    path: 'packages/:id',
    loadComponent: () => import('./pages/afterloginpages/package-details/package-details.component').then(m => m.PackageDetailsComponent)
  },
  {
    path: 'blog',
    loadComponent: () => import('./pages/afterloginpages/blog/blog.component').then(m => m.BlogComponent)
  },
  {
    path: 'blog/:id',
    loadComponent: () => import('./pages/afterloginpages/blog-detail/blog-detail.component').then(m => m.BlogDetailComponent)
  },
  {
    path: 'guides',
    redirectTo: 'blog',
    pathMatch: 'full'
  },
  {
    path: 'faqs',
    loadComponent: () => import('./pages/afterloginpages/faqs/faqs.component').then(m => m.FaqsComponent)
  },
  {
    path: 'faq',
    redirectTo: 'faqs',
    pathMatch: 'full'
  },
  {
    path: 'booking',
    loadComponent: () => import('./pages/afterloginpages/booking/booking.component').then(m => m.BookingComponent)
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/afterloginpages/about/about.component').then(m => m.AboutComponent)
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/afterloginpages/contact/contact.component').then(m => m.ContactComponent)
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/afterloginpages/profile/profile.component').then(m => m.ProfileComponent)
  },
  {
    path: 'auth/login',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'auth/register',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'auth/forgot-password',
    loadComponent: () => import('./pages/auth/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent)
  },
  {
    path: 'auth/reset-password',
    loadComponent: () => import('./pages/auth/reset-password/reset-password.component').then(m => m.ResetPasswordComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
