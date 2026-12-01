import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ModuleConfig } from '../../../models/module-view.model';

@Component({
  selector: 'app-generic-view-dialog',
  standalone: true,
  imports: [CommonModule, ButtonModule, TagModule],
  templateUrl: './generic-view-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GenericViewDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly dialogConfig = inject(DynamicDialogConfig);

  readonly item: any = this.dialogConfig.data?.item ?? null;
  readonly config: ModuleConfig | null = this.dialogConfig.data?.config ?? null;

  getBadgeSeverity(val: string): 'success' | 'warn' | 'danger' | 'info' {
    if (!val) return 'info';
    const s = String(val).toLowerCase();
    if (s.includes('active') || s.includes('paid') || s.includes('confirmed') || s.includes('completed')) return 'success';
    if (s.includes('pending') || s.includes('review') || s.includes('draft')) return 'warn';
    if (s.includes('cancel') || s.includes('fail') || s.includes('refund') || s.includes('inactive')) return 'danger';
    return 'info';
  }

  onClose(): void {
    this.ref.close();
  }
}
