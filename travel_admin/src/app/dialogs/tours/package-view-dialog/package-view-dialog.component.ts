import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { TourPackage } from '../../../models/package.model';

@Component({
  selector: 'app-package-view-dialog',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './package-view-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PackageViewDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);

  readonly package: TourPackage | null = this.config.data?.package ?? null;

  onClose(): void {
    this.ref.close();
  }
}
