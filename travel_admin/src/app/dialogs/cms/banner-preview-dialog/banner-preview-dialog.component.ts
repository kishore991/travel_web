import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { HeroBanner } from '../../../models/banner.model';

@Component({
  selector: 'app-banner-preview-dialog',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './banner-preview-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BannerPreviewDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);

  readonly banner: HeroBanner | null = this.config.data?.banner ?? null;

  onClose(): void {
    this.ref.close();
  }
}
