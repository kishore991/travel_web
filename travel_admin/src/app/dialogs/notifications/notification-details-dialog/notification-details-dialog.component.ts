import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { SystemNotification } from '../../../models/notification.model';

@Component({
  selector: 'app-notification-details-dialog',
  standalone: true,
  imports: [CommonModule, ButtonModule, TagModule],
  templateUrl: './notification-details-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NotificationDetailsDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);

  readonly notification: SystemNotification | null = this.config.data?.notification ?? null;
  readonly severityBadge: any = this.config.data?.severityBadge ?? 'info';
  readonly statusBadge: any = this.config.data?.statusBadge ?? 'info';

  onClose(): void {
    this.ref.close();
  }
}
