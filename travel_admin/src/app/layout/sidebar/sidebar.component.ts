import { Component, input, output, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TooltipModule } from 'primeng/tooltip';
import { DialogService } from 'primeng/dynamicdialog';
import { ADMIN_SIDEBAR_SECTIONS, SidebarSection } from './sidebar-navigation.data';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { ConfirmDialogComponent } from '../../dialogs';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, TooltipModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  collapsed = input<boolean>(false);
  toggleCollapse = output<void>();
  navigateItem = output<void>();

  private readonly authService = inject(AuthService);
  private readonly dialogService = inject(DialogService);
  private readonly toastService = inject(ToastService);

  currentUser = this.authService.currentUser;

  sections = computed<SidebarSection[]>(() => {
    const user = this.currentUser();
    const role = user?.role || 'Super Admin';

    if (role === 'Super Admin') {
      return ADMIN_SIDEBAR_SECTIONS;
    }

    return ADMIN_SIDEBAR_SECTIONS
      .filter(section => !section.roles || section.roles.includes(role))
      .map(section => ({
        ...section,
        items: section.items.filter(item => !item.roles || item.roles.includes(role))
      }))
      .filter(section => section.items.length > 0);
  });

  logout(): void {
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        header: 'Confirm Administrative Sign-Out',
        title: 'Sign Out?',
        message: 'Are you sure you want to end your executive admin session?',
        icon: 'pi pi-sign-out',
        iconBgClass: 'bg-amber-50 text-amber-600',
        confirmLabel: 'Yes, Sign Out',
        confirmIcon: 'pi pi-sign-out',
        confirmSeverity: 'danger'
      }
    });

    ref?.onClose.subscribe((confirmed: boolean | { confirmed: boolean }) => {
      if (confirmed === true || (typeof confirmed === 'object' && confirmed?.confirmed)) {
        this.performLogout();
      }
    });
  }

  performLogout(): void {
    this.toastService.info('You have been safely signed out.', 'Session Concluded');
    this.authService.logout();
  }
}
