import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-common-page-header, app-page-header',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonModule, TooltipModule],
  templateUrl: './common-page-header.component.html',
  styleUrl: './common-page-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CommonPageHeaderComponent {
  title = input.required<string>();
  subtitle = input<string>('');
  icon = input<string>('');
  breadcrumb = input<string>('');
  dashboardLink = input<string>('/admin/dashboard');
  dashboardLabel = input<string>('Dashboard');
  loading = input<boolean>(false);
  showRefresh = input<boolean>(true);
  refreshTooltip = input<string>('Refresh data from API');
  refresh = output<void>();

  onRefresh(): void {
    this.refresh.emit();
  }
}
