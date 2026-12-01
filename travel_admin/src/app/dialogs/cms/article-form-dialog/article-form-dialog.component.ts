import { Component, ChangeDetectionStrategy, ChangeDetectorRef, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-article-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    SelectModule
  ],
  templateUrl: './article-form-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ArticleFormDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);
  private readonly cdr = inject(ChangeDetectorRef);

  readonly form: FormGroup = this.config.data?.form;
  readonly isEditMode: boolean = !!this.config.data?.isEditMode;
  readonly categoryOptions = this.config.data?.categoryOptions ?? [
    { label: 'Destination Guides', value: 'Destination Guides' },
    { label: 'Private Aviation & Marine', value: 'Private Aviation & Marine' },
    { label: 'Ultra-Luxury Lodges', value: 'Ultra-Luxury Lodges' },
    { label: 'Bespoke Gastronomy', value: 'Bespoke Gastronomy' },
    { label: 'Cultural Heritage Access', value: 'Cultural Heritage Access' }
  ];
  readonly statusOptions = this.config.data?.statusOptions ?? [
    { label: 'Published', value: 'Published' },
    { label: 'Draft', value: 'Draft' }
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
