import { Component, ChangeDetectionStrategy, ChangeDetectorRef, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormGroup } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { CheckboxModule } from 'primeng/checkbox';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { AdminRole, PermissionItem } from '../../../models/role.model';

@Component({
  selector: 'app-role-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    CheckboxModule
  ],
  templateUrl: './role-form-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RoleFormDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);
  private readonly cdr = inject(ChangeDetectorRef);

  readonly form: FormGroup = this.config.data?.form;
  readonly role: AdminRole | null = this.config.data?.role ?? null;
  readonly isEditMode: boolean = !!this.config.data?.isEditMode;
  readonly permissionModules: string[] = this.config.data?.permissionModules ?? [];
  readonly allPermissions: PermissionItem[] = this.config.data?.allPermissions ?? [];
  selectedPermissions: string[] = [...(this.config.data?.selectedPermissions ?? [])];
  readonly saving = signal<boolean>(false);

  isInvalid(controlName: string): boolean {
    const ctrl = this.form?.get(controlName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  hasError(controlName: string, errorName: string): boolean {
    const ctrl = this.form?.get(controlName);
    return !!(ctrl && ctrl.hasError(errorName) && (ctrl.dirty || ctrl.touched));
  }

  isPermissionSelected(permKey: string): boolean {
    return this.selectedPermissions.includes(permKey);
  }

  isModuleAllSelected(moduleName: string): boolean {
    const modulePerms = this.allPermissions.filter(p => p.module === moduleName);
    return modulePerms.length > 0 && modulePerms.every(p => this.selectedPermissions.includes(p.key));
  }

  onTogglePermission(permKey: string): void {
    if (this.selectedPermissions.includes(permKey)) {
      this.selectedPermissions = this.selectedPermissions.filter(k => k !== permKey);
    } else {
      this.selectedPermissions = [...this.selectedPermissions, permKey];
    }
    this.cdr.markForCheck();
  }

  onToggleAllInModule(moduleName: string): void {
    const modulePerms = this.allPermissions.filter(p => p.module === moduleName).map(p => p.key);
    const allSelected = modulePerms.every(k => this.selectedPermissions.includes(k));
    if (allSelected) {
      this.selectedPermissions = this.selectedPermissions.filter(k => !modulePerms.includes(k));
    } else {
      const toAdd = modulePerms.filter(k => !this.selectedPermissions.includes(k));
      this.selectedPermissions = [...this.selectedPermissions, ...toAdd];
    }
    this.cdr.markForCheck();
  }

  onSubmit(): void {
    if (this.form?.invalid) {
      this.form.markAllAsTouched();
      this.cdr.markForCheck();
      return;
    }
    this.ref.close({ save: true, value: this.form.value, permissions: this.selectedPermissions });
  }

  onCancel(): void {
    this.ref.close();
  }
}
