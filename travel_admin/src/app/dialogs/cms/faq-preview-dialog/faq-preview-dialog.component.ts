import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { FaqItem } from '../../../models/faq.model';

@Component({
  selector: 'app-faq-preview-dialog',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './faq-preview-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FaqPreviewDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);

  readonly faq: FaqItem | null = this.config.data?.faq ?? null;

  onClose(): void {
    this.ref.close();
  }
}
