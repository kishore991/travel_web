import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ToastService } from '../../../../services/toast.service';

import { CommonPageHeaderComponent } from '../../../../shared/components';
import { AdminUserService } from '../../../../services/admin-user.service';
import { RoleService } from '../../../../services/role.service';
import { AdminUserRecord } from '../../../../models/admin-user.model';
import { Role } from '../../../../models/role.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    CommonPageHeaderComponent
  ],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss'
})
export class UserFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private adminUserService = inject(AdminUserService);
  private roleService = inject(RoleService);
  private readonly toast = inject(ToastService);

  isEditMode = signal<boolean>(false);
  userId = signal<string | null>(null);
  loading = signal<boolean>(false);
  saving = signal<boolean>(false);

  roles = signal<Role[]>([]);

  departmentOptions = [
    'Executive Board',
    'Global Operations',
    'Private Client Services',
    'Editorial & Media',
    'Finance & Accounting',
    'IT Security'
  ];

  statusOptions = [
    { label: 'Active', value: 'Active' },
    { label: 'Suspended', value: 'Suspended' }
  ];

  userForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
    email: ['', [Validators.required, Validators.email, Validators.minLength(5), Validators.maxLength(100)]],
    phone: ['+1 (555) 234-5678', [Validators.required, Validators.minLength(7), Validators.maxLength(25)]],
    roleId: ['', Validators.required],
    department: ['Global Operations', Validators.required],
    status: ['Active', Validators.required],
    avatar: ['https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80']
  });

  headerTitle = computed(() => {
    return this.isEditMode() ? 'Edit Employee / Administrator' : 'Add New Employee';
  });

  headerSubtitle = computed(() => {
    return this.isEditMode()
      ? 'Update staff profile details, corporate department, and security role privileges'
      : 'Provision a new team member with specific role privileges and department credentials';
  });

  headerBreadcrumb = computed(() => {
    const action = this.isEditMode() ? 'Edit Employee' : 'Add Employee';
    return `System / Employee Directory / ${action}`;
  });

  ngOnInit(): void {
    this.loadRoles();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode.set(true);
      this.userId.set(id);
      this.loadExistingUser(id);
    }
  }

  loadRoles(): void {
    this.roleService.getRoles().subscribe({
      next: (roleList) => {
        this.roles.set(roleList);
        if (!this.isEditMode() && roleList.length > 0 && !this.userForm.get('roleId')?.value) {
          this.userForm.patchValue({ roleId: roleList[0].id });
        }
      }
    });
  }

  loadExistingUser(id: string): void {
    this.loading.set(true);
    this.adminUserService.getAdminUserById(id).pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (user: AdminUserRecord) => {
        this.userForm.patchValue({
          name: user.name,
          email: user.email,
          phone: user.phone,
          department: user.department,
          roleId: user.roleId,
          status: user.status,
          avatar: user.avatar
        });
      },
      error: () => {
        this.toast.error('Failed to load employee details.');
        this.router.navigate(['/admin/admin-users']);
      }
    });
  }

  isInvalid(controlName: string): boolean {
    const ctrl = this.userForm.get(controlName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  hasError(controlName: string, errorName: string): boolean {
    const ctrl = this.userForm.get(controlName);
    return !!(ctrl && ctrl.hasError(errorName) && (ctrl.dirty || ctrl.touched));
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const payload = this.userForm.value;
    const matchingRole = this.roles().find(r => r.id === payload.roleId);
    payload.roleName = matchingRole ? matchingRole.name : 'Staff';

    this.saving.set(true);

    if (this.isEditMode() && this.userId()) {
      this.adminUserService.updateAdminUser(this.userId()!, payload).pipe(
        finalize(() => this.saving.set(false))
      ).subscribe({
        next: (updated) => {
          this.toast.success(`Employee "${updated.name}" updated.`, 'Updated Successfully');
          this.router.navigate(['/admin/admin-users']);
        },
        error: (err) => {
          this.toast.error(err, 'Update Failed');
        }
      });
    } else {
      this.adminUserService.createAdminUser(payload).pipe(
        finalize(() => this.saving.set(false))
      ).subscribe({
        next: (created) => {
          this.toast.success(`Employee "${created.name}" created.`, 'Created Successfully');
          this.router.navigate(['/admin/admin-users']);
        },
        error: (err) => {
          this.toast.error(err, 'Creation Failed');
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/admin/admin-users']);
  }
}
