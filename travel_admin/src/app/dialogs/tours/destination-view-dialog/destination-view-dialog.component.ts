import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Destination } from '../../../models/destination.model';

@Component({
  selector: 'app-destination-view-dialog',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './destination-view-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DestinationViewDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);

  readonly destination: Destination | null = this.config.data?.destination ?? null;

  onClose(): void {
    this.ref.close();
  }
}
