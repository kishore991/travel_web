import { Component, ChangeDetectionStrategy, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ModuleConfig } from '../../../models/module-view.model';

@Component({
  selector: 'app-generic-record-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    SelectModule
  ],
  templateUrl: './generic-record-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GenericRecordDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly dialogConfig = inject(DynamicDialogConfig);
  private readonly cdr = inject(ChangeDetectorRef);

  readonly form: FormGroup = this.dialogConfig.data?.form;
  readonly config: ModuleConfig | null = this.dialogConfig.data?.config ?? null;
  readonly isEditMode: boolean = !!this.dialogConfig.data?.isEditMode;

  isInvalid(fieldKey: string): boolean {
    const ctrl = this.form?.get(fieldKey);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  hasError(fieldKey: string, errorType: string): boolean {
    const ctrl = this.form?.get(fieldKey);
    return !!(ctrl && ctrl.hasError(errorType) && (ctrl.dirty || ctrl.touched));
  }

  onSubmit(): void {
    if (this.form?.invalid) {
      this.form.markAllAsTouched();
      this.cdr.markForCheck();
      return;
    }
    this.ref.close({ save: true, value: this.form?.value });
  }

  onCancel(): void {
    this.ref.close();
  }
}
