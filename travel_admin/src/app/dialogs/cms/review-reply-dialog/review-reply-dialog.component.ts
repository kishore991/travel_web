import { Component, ChangeDetectionStrategy, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Review } from '../../../models/review.model';

@Component({
  selector: 'app-review-reply-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, InputTextModule],
  templateUrl: './review-reply-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReviewReplyDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);
  private readonly cdr = inject(ChangeDetectorRef);

  readonly review: Review | null = this.config.data?.review ?? null;
  replyText: string = this.config.data?.replyText ?? '';
  submitted = false;

  get isRequired(): boolean {
    return this.submitted && !this.replyText.trim();
  }

  get isTooShort(): boolean {
    return this.submitted && !!this.replyText.trim() && this.replyText.trim().length < 5;
  }

  get isTooLong(): boolean {
    return this.submitted && this.replyText.length > 1000;
  }

  get isInvalid(): boolean {
    return this.isRequired || this.isTooShort || this.isTooLong;
  }

  onSave(): void {
    this.submitted = true;
    if (this.isInvalid) {
      this.cdr.markForCheck();
      return;
    }
    this.ref.close({ save: true, replyText: this.replyText.trim() });
  }

  onCancel(): void {
    this.ref.close();
  }
}
