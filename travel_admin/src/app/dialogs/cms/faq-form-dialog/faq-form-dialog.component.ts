import { Component, ChangeDetectionStrategy, ChangeDetectorRef, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-faq-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    SelectModule
  ],
  templateUrl: './faq-form-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FaqFormDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);
  private readonly cdr = inject(ChangeDetectorRef);

  readonly form: FormGroup = this.config.data?.form;
  readonly isEditMode: boolean = !!this.config.data?.isEditMode;
  readonly categoryOptions: { label: string; value: string }[] = this.config.data?.categoryOptions ?? [
    { label: 'Travel Insurance', value: 'Travel Insurance' },
    { label: 'VIP Visas & Passports', value: 'VIP Visas & Passports' },
    { label: 'Booking Rules & Cancellation', value: 'Booking Rules & Cancellation' },
    { label: 'Payment Policies & Currency', value: 'Payment Policies & Currency' },
    { label: 'Custom Charter Protocols', value: 'Custom Charter Protocols' }
  ];
  readonly saving = signal<boolean>(false);

  isInvalid(controlName: string): boolean {
    const ctrl = this.form?.get(controlName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  hasError(controlName: string, errorName: string): boolean {
    const ctrl = this.form?.get(controlName);
    return !!(ctrl && ctrl.hasError(errorName) && (ctrl.dirty || ctrl.touched));
  }

  onSubmit(): void {
    if (this.form?.invalid) {
      this.form.markAllAsTouched();
      this.cdr.markForCheck();
      return;
    }
    this.ref.close({ save: true, value: this.form.value });
  }

  onCancel(): void {
    this.ref.close();
  }
}
