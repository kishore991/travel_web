import { Component, ChangeDetectionStrategy, ChangeDetectorRef, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { TourPackage } from '../../../models/package.model';

@Component({
  selector: 'app-booking-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    SelectModule
  ],
  templateUrl: './booking-form-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BookingFormDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);
  private readonly cdr = inject(ChangeDetectorRef);

  readonly form: FormGroup = this.config.data?.form;
  readonly isEditMode: boolean = !!this.config.data?.isEditMode;
  readonly packages: TourPackage[] = this.config.data?.packages ?? [];
  readonly paymentMethodOptions = this.config.data?.paymentMethodOptions ?? [];
  readonly paymentStatusOptions = this.config.data?.paymentStatusOptions ?? [];
  readonly statusOptions = this.config.data?.statusOptions ?? [];
  readonly saving = signal<boolean>(false);

  isInvalid(controlName: string): boolean {
    const ctrl = this.form?.get(controlName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  hasError(controlName: string, errorName: string): boolean {
    const ctrl = this.form?.get(controlName);
    return !!(ctrl && ctrl.hasError(errorName) && (ctrl.dirty || ctrl.touched));
  }

  onPkgSelect(pkgId: string): void {
    const pkg = this.packages.find(p => p.id === pkgId);
    if (pkg && this.form) {
      this.form.patchValue({
        packageTitle: pkg.title,
        destinationName: pkg.destinationName,
        totalAmount: pkg.price * (this.form.get('travelersCount')?.value || 1)
      });
    }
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
