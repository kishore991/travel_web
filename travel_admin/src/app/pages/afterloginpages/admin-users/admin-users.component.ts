import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { CheckboxModule } from 'primeng/checkbox';
import { TooltipModule } from 'primeng/tooltip';
import { ToastService } from '../../../services/toast.service';
import { DialogService } from 'primeng/dynamicdialog';

import { AdminUserService } from '../../../services/admin-user.service';
import { RoleService } from '../../../services/role.service';
import { AdminUserRecord } from '../../../models/admin-user.model';
import { Role, AVAILABLE_PERMISSIONS, AppPermission } from '../../../models/role.model';
import { CommonTableComponent, TableColumnDirective, TableColumn } from '../../../shared/components/common-table';
import { CommonPageHeaderComponent, CommonKpiCardComponent, CommonSearchComponent } from '../../../shared/components';
import { UserProfileDialogComponent, RoleFormDialogComponent, ConfirmDialogComponent } from '../../../dialogs';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TableModule,
    ButtonModule,
    TagModule,
    InputTextModule,
    SelectModule,
    CheckboxModule,
    TooltipModule,
    CommonTableComponent,
    TableColumnDirective,
    CommonPageHeaderComponent,
    CommonKpiCardComponent,
    CommonSearchComponent
  ],
  templateUrl: './admin-users.component.html',
  styleUrl: './admin-users.component.scss'
})
export class AdminUsersComponent implements OnInit {
  activeTab = signal<'users' | 'roles'>('users');

  adminUsers = signal<AdminUserRecord[]>([]);
  roles = signal<Role[]>([]);
  loading = signal<boolean>(false);
  saving = signal<boolean>(false);
  globalFilter: string = '';

  userColumns: TableColumn[] = [
    { field: 'administrator', header: 'Administrator' },
    { field: 'email', header: 'Email & Contact', sortable: true },
    { field: 'roleName', header: 'Assigned Role', sortable: true },
    { field: 'department', header: 'Department', sortable: true },
    { field: 'status', header: 'Status', sortable: true },
    { field: 'lastLogin', header: 'Last Activity' }
  ];

  allPermissions: AppPermission[] = AVAILABLE_PERMISSIONS;
  permissionModules: string[] = ['Destinations', 'Tour Packages', 'Categories', 'Bookings', 'Clients', 'Reports', 'Access Control'];

  isEditUser = signal<boolean>(false);
  activeUser = signal<AdminUserRecord | null>(null);

  isEditRole = signal<boolean>(false);
  activeRole = signal<Role | null>(null);

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private adminUserService = inject(AdminUserService);
  private roleService = inject(RoleService);
  private readonly toast = inject(ToastService);
  private dialogService = inject(DialogService);

  roleForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
    slug: ['', [Validators.minLength(2), Validators.maxLength(60)]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(300)]],
    badgeColor: ['teal', Validators.required]
  });

  selectedPermissions = signal<string[]>([]);

  totalUsers = computed(() => this.adminUsers().length);
  activeUsersCount = computed(() => this.adminUsers().filter(u => u.status === 'Active').length);
  totalRoles = computed(() => this.roles().length);

  ngOnInit(): void {
    this.loadAllData();
  }

  loadAllData(): void {
    this.loading.set(true);

    this.roleService.getRoles().subscribe({
      next: (roles) => {
        this.roles.set(roles);
      }
    });

    this.adminUserService.getAdminUsers().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (users) => {
        this.adminUsers.set(users);
      }
    });
  }

  openUser(type: 'add' | 'edit', user?: AdminUserRecord): void {
    if (type === 'edit' && user) {
      this.router.navigate(['/admin/admin-users/edit', user.id]);
    } else {
      this.router.navigate(['/admin/admin-users/create']);
    }
  }

  viewUser(user: AdminUserRecord): void {
    this.activeUser.set(user);
    this.dialogService.open(UserProfileDialogComponent, {
      width: '95%',
      style: { 'max-width': '480px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: { user: user }
    });
  }

  deleteUser(user: AdminUserRecord): void {
    this.activeUser.set(user);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        header: 'Revoke Administrator Access',
        title: 'Revoke Access?',
        message: 'Are you sure you want to permanently revoke access for',
        itemName: user.name,
        confirmLabel: 'Revoke Access',
        confirmSeverity: 'danger'
      }
    });
    ref?.onClose.subscribe((confirmed: boolean) => {
      if (confirmed) this.confirmDeleteUser();
    });
  }

  toggleUserStatus(user: AdminUserRecord): void {
    const newStatus = user.status === 'Active' ? 'Suspended' : 'Active';
    this.adminUserService.updateAdminUser(user.id, { status: newStatus }).subscribe({
      next: (updated) => {
        this.adminUsers.update(list => list.map(u => u.id === updated.id ? { ...u, status: newStatus } : u));
        this.toast.info(`User "${user.name}" is now ${newStatus}.`, 'Status Updated');
      }
    });
  }

  confirmDeleteUser(): void {
    const user = this.activeUser();
    if (!user) return;

    this.saving.set(true);
    this.adminUserService.deleteAdminUser(user.id).pipe(
      finalize(() => this.saving.set(false))
    ).subscribe({
      next: () => {
        this.adminUsers.update(list => list.filter(u => u.id !== user.id));
        this.toast.info(`"${user.name}" has been removed.`, 'User Deleted');
        this.activeUser.set(null);
      }
    });
  }

  openRoleDialog(type: 'add' | 'edit', role?: Role): void {
    const isEdit = type === 'edit';
    this.isEditRole.set(isEdit);
    this.activeRole.set(isEdit && role ? role : null);
    if (isEdit && role) {
      this.selectedPermissions.set([...role.permissions]);
      this.roleForm.patchValue({
        name: role.name,
        slug: role.slug,
        description: role.description,
        badgeColor: role.badgeColor
      });
    } else {
      this.selectedPermissions.set([
        'destinations.view',
        'packages.view',
        'categories.view',
        'bookings.view'
      ]);
      this.roleForm.reset({
        name: '',
        slug: '',
        description: '',
        badgeColor: 'teal'
      });
    }
    const ref = this.dialogService.open(RoleFormDialogComponent, {
      width: '95%',
      style: { 'max-width': '740px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        form: this.roleForm,
        role: isEdit && role ? role : undefined,
        isEditMode: isEdit,
        permissionModules: this.permissionModules,
        allPermissions: this.allPermissions,
        selectedPermissions: this.selectedPermissions()
      }
    });
    ref?.onClose.subscribe((res: any) => {
      if (res?.save) {
        if (res.permissions) this.selectedPermissions.set(res.permissions);
        this.saveRole();
      }
    });
  }

  deleteRole(role: Role): void {
    if (role.isSystem) {
      this.toast.warn('System core roles cannot be deleted.', 'Protected Role');
      return;
    }
    this.activeRole.set(role);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        header: 'Delete Custom Role',
        title: 'Delete Role?',
        message: 'Are you sure you want to permanently delete role',
        itemName: role.name,
        confirmLabel: 'Confirm Delete',
        confirmSeverity: 'danger'
      }
    });
    ref?.onClose.subscribe((confirmed: boolean) => {
      if (confirmed) this.confirmDeleteRole();
    });
  }

  togglePermission(key: string): void {
    this.selectedPermissions.update(current => {
      if (current.includes(key)) {
        return current.filter(k => k !== key);
      } else {
        return [...current, key];
      }
    });
  }

  isPermissionSelected(key: string): boolean {
    return this.selectedPermissions().includes(key);
  }

  toggleAllInModule(moduleName: string): void {
    const moduleKeys = this.allPermissions.filter(p => p.module === moduleName).map(p => p.key);
    const allSelected = moduleKeys.every(k => this.selectedPermissions().includes(k));

    this.selectedPermissions.update(current => {
      if (allSelected) {
        return current.filter(k => !moduleKeys.includes(k));
      } else {
        return Array.from(new Set([...current, ...moduleKeys]));
      }
    });
  }

  isModuleAllSelected(moduleName: string): boolean {
    const moduleKeys = this.allPermissions.filter(p => p.module === moduleName).map(p => p.key);
    return moduleKeys.length > 0 && moduleKeys.every(k => this.selectedPermissions().includes(k));
  }

  saveRole(): void {
    if (this.roleForm.invalid) {
      this.roleForm.markAllAsTouched();
      return;
    }

    const val = this.roleForm.value;
    const payload = {
      ...val,
      slug: val.slug || val.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-'),
      permissions: this.selectedPermissions()
    };

    this.saving.set(true);

    if (this.isEditRole() && this.activeRole()) {
      this.roleService.updateRole(this.activeRole()!.id, payload).pipe(
        finalize(() => this.saving.set(false))
      ).subscribe({
        next: (updated) => {
          this.roles.update(list => list.map(r => r.id === updated.id ? updated : r));
          this.toast.success(`Role "${updated.name}" permissions synchronized.`, 'Role Updated');
        }
      });
    } else {
      this.roleService.createRole(payload).pipe(
        finalize(() => this.saving.set(false))
      ).subscribe({
        next: (created) => {
          this.roles.update(list => [...list, created]);
          this.toast.success(`Dynamic role "${created.name}" created with ${created.permissions.length} permissions.`, 'Role Created');
        }
      });
    }
  }

  confirmDeleteRole(): void {
    const role = this.activeRole();
    if (!role) return;

    this.saving.set(true);
    this.roleService.deleteRole(role.id).pipe(
      finalize(() => this.saving.set(false))
    ).subscribe({
      next: () => {
        this.roles.update(list => list.filter(r => r.id !== role.id));
        this.toast.info(`Role "${role.name}" was deleted.`, 'Role Removed');
        this.activeRole.set(null);
      }
    });
  }

  getUsersCountForRole(roleId: string): number {
    return this.adminUsers().filter(u => u.roleId === roleId).length;
  }
}

