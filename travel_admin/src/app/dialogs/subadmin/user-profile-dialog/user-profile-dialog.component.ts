import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { AdminUserRecord } from '../../../models/admin-user.model';

@Component({
  selector: 'app-user-profile-dialog',
  standalone: true,
  imports: [CommonModule, ButtonModule, TagModule],
  templateUrl: './user-profile-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserProfileDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);

  readonly user: AdminUserRecord | null = this.config.data?.user ?? null;

  onClose(): void {
    this.ref.close();
  }
}
