import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Booking } from '../../../models/booking.model';

@Component({
  selector: 'app-booking-details-dialog',
  standalone: true,
  imports: [CommonModule, ButtonModule, TagModule],
  templateUrl: './booking-details-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BookingDetailsDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);

  readonly booking: Booking | null = this.config.data?.booking ?? null;
  readonly paymentStatusSeverity: any = this.config.data?.paymentStatusSeverity ?? 'info';
  readonly bookingStatusSeverity: any = this.config.data?.bookingStatusSeverity ?? 'info';

  onStatusUpdate(status: Booking['bookingStatus']): void {
    if (this.booking) {
      this.ref.close({ action: 'status', booking: this.booking, status });
    }
  }

  onEdit(): void {
    if (this.booking) {
      this.ref.close({ action: 'edit', booking: this.booking });
    }
  }

  onClose(): void {
    this.ref.close();
  }
}
