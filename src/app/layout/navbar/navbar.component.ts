import { Component, HostListener, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { DrawerModule } from 'primeng/drawer';
import { Button } from 'primeng/button';
import { Tag } from 'primeng/tag';
import { MessageService } from 'primeng/api';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, DrawerModule, Button, Tag],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private messageService = inject(MessageService);

  isScrolled = signal<boolean>(false);
  mobileMenuOpen = signal<boolean>(false);
  userMenuOpen = signal<boolean>(false);

  currentUser = this.authService.currentUser;
  isLoggedIn = this.authService.isLoggedIn;

  navItems = [
    { label: 'Home', route: '/', exact: true },
    { label: 'Destinations', route: '/destinations', exact: false },
    { label: 'Tour Packages', route: '/packages', exact: false },
    { label: 'Travel Guides', route: '/blog', exact: false },
    { label: 'About Us', route: '/about', exact: false },
    { label: 'Contact', route: '/contact', exact: false }
  ];

  @HostListener('window:scroll', [])
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 30);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-profile-menu-container')) {
      this.userMenuOpen.set(false);
    }
  }

  toggleUserMenu(): void {
    this.userMenuOpen.set(!this.userMenuOpen());
  }

  logout(): void {
    this.userMenuOpen.set(false);
    this.mobileMenuOpen.set(false);
    this.authService.logout();
    this.messageService.add({
      severity: 'info',
      summary: 'Signed Out',
      detail: 'You have been signed out of your account.'
    });
  }
}
