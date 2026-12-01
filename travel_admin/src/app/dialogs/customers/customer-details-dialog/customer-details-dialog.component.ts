import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Customer } from '../../../models/customer.model';

@Component({
  selector: 'app-customer-details-dialog',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './customer-details-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CustomerDetailsDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);

  readonly customer: Customer | null = this.config.data?.customer ?? null;

  onToggleVip(): void {
    if (this.customer) {
      this.ref.close({ toggleVip: true, customer: this.customer });
    }
  }

  onClose(): void {
    this.ref.close();
  }
}
