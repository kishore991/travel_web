import { Component, ChangeDetectionStrategy, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-inquiry-reply-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, InputTextModule, SelectModule],
  templateUrl: './inquiry-reply-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InquiryReplyDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);
  private readonly cdr = inject(ChangeDetectorRef);

  readonly inquiry = this.config.data?.inquiry ?? null;
  replyText: string = '';
  newStatus: string = 'Completed';
  submitted = false;

  statusOptions = [
    { label: 'Mark as Completed', value: 'Completed' },
    { label: 'Mark as Active / In Progress', value: 'Active' },
    { label: 'Keep as Pending', value: 'Pending' }
  ];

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
    this.ref.close({
      save: true,
      replyText: this.replyText.trim(),
      status: this.newStatus
    });
  }

  onCancel(): void {
    this.ref.close();
  }
}
