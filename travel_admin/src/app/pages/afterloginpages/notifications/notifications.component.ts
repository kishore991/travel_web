import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { finalize } from 'rxjs/operators';

// PrimeNG Imports
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';

// Service & Model
import { NotificationService } from '../../../services/notification.service';
import { SystemNotification, NotificationSeverity, NotificationStatus, NotificationType } from '../../../models/notification.model';
import { CommonTableComponent, TableColumnDirective, TableEmptyDirective, TableColumn, CommonSearchComponent } from '../../../shared/components';
import { NotificationDispatchDialogComponent, NotificationDetailsDialogComponent, ConfirmDialogComponent } from '../../../dialogs';

@Component({
  selector: 'app-notifications',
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
    TooltipModule,
    CommonTableComponent,
    TableColumnDirective,
    TableEmptyDirective,
    CommonSearchComponent
  ],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.scss'
})
export class NotificationsComponent implements OnInit {
  private notificationService = inject(NotificationService);
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);
  private dialogService = inject(DialogService);

  notifications = this.notificationService.notifications;
  loading = this.notificationService.loading;
  saving = signal<boolean>(false);

  globalFilter: string = '';
  selectedSeverity = signal<string>('All');
  selectedStatus = signal<string>('All');

  notificationColumns: TableColumn[] = [
    { field: 'unread', header: 'Read', width: '3.5rem', sortable: false },
    { field: 'severity', header: 'Severity', width: '8rem', sortable: true },
    { field: 'title', header: 'Alert Details', sortable: true },
    { field: 'category', header: 'Category', width: '12rem', sortable: true },
    { field: 'target', header: 'Target Directorate', width: '12rem', sortable: false },
    { field: 'date', header: 'Dispatched', width: '9rem', sortable: true },
    { field: 'status', header: 'Status', width: '7rem', sortable: true }
  ];

  isEditMode = signal<boolean>(false);
  activeNotification = signal<SystemNotification | null>(null);

  notificationForm: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(150)]],
    category: ['Operational Update', Validators.required],
    type: ['alert', Validators.required],
    severity: ['Normal', Validators.required],
    status: ['Active', Validators.required],
    target: ['All Operations Directorate', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(1000)]]
  });

  // Metrics
  totalCount = computed(() => this.notifications().length);
  unreadCount = computed(() => this.notifications().filter(n => n.unread).length);
  criticalCount = computed(() => this.notifications().filter(n => n.severity === 'Critical' || n.severity === 'High').length);
  completedCount = computed(() => this.notifications().filter(n => n.status === 'Completed').length);

  // Filtered list
  filteredNotifications = computed(() => {
    return this.notifications().filter(n => {
      const matchSeverity = this.selectedSeverity() === 'All' || n.severity === this.selectedSeverity();
      const matchStatus = this.selectedStatus() === 'All' || n.status === this.selectedStatus();
      return matchSeverity && matchStatus;
    });
  });

  categoryOptions = [
    { label: 'Operational Update', value: 'Operational Update' },
    { label: 'Payment Confirmation', value: 'Payment Confirmation' },
    { label: 'VIP Guest Arrival', value: 'VIP Guest Arrival' },
    { label: 'Critical Alert', value: 'Critical Alert' },
    { label: 'System Dispatch', value: 'System Dispatch' }
  ];

  typeOptions = [
    { label: 'System Alert (Send)', value: 'alert' },
    { label: 'Payment Event (Wallet)', value: 'payment' },
    { label: 'VIP Concierge (Compass)', value: 'vip' },
    { label: 'Booking Record (Calendar)', value: 'booking' }
  ];

  severityOptions = [
    { label: 'Critical', value: 'Critical' },
    { label: 'High', value: 'High' },
    { label: 'Normal', value: 'Normal' },
    { label: 'Low', value: 'Low' }
  ];

  statusOptions = [
    { label: 'Active', value: 'Active' },
    { label: 'Completed', value: 'Completed' },
    { label: 'Archived', value: 'Archived' }
  ];

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.notificationService.loadNotifications().subscribe({
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Fetch Error',
          detail: 'Unable to synchronize notifications from backend API.'
        });
      }
    });
  }

  openNotificationDialog(type: 'add' | 'edit', notification?: SystemNotification): void {
    const isEdit = type === 'edit';
    this.isEditMode.set(isEdit);
    this.activeNotification.set(isEdit && notification ? notification : null);
    if (isEdit && notification) {
      this.notificationForm.patchValue({
        title: notification.title,
        category: notification.category,
        type: notification.type,
        severity: notification.severity,
        status: notification.status,
        target: notification.target || 'All Operations Directorate',
        description: notification.description
      });
    } else {
      this.notificationForm.reset({
        title: '',
        category: 'Operational Update',
        type: 'alert',
        severity: 'Normal',
        status: 'Active',
        target: 'All Operations Directorate',
        description: ''
      });
    }
    const ref = this.dialogService.open(NotificationDispatchDialogComponent, {
      width: '95%',
      style: { 'max-width': '560px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: { form: this.notificationForm }
    });
    ref?.onClose.subscribe((res: any) => {
      if (res?.save) this.onSaveNotification();
    });
  }

  openDetailsDialog(notification: SystemNotification): void {
    this.activeNotification.set(notification);
    if (notification.unread) {
      this.notificationService.markAsRead(notification.id).subscribe();
    }
    this.dialogService.open(NotificationDetailsDialogComponent, {
      width: '95%',
      style: { 'max-width': '480px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        notification: notification,
        severityBadge: this.getSeverityBadge(notification.severity),
        statusBadge: this.getStatusBadge(notification.status)
      }
    });
  }

  confirmDelete(notification: SystemNotification): void {
    this.activeNotification.set(notification);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        header: 'Confirm Alert Deletion',
        title: 'Delete Alert?',
        message: 'Are you sure you want to delete this alert? This operational record will be permanently purged from the backend database.',
        confirmLabel: 'Delete Permanently',
        confirmSeverity: 'danger'
      }
    });
    ref?.onClose.subscribe((confirmed: boolean) => {
      if (confirmed) this.onDeleteConfirmed();
    });
  }

  toggleRead(notification: SystemNotification, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.notificationService.toggleRead(notification).subscribe({
      next: (updated) => {
        this.messageService.add({
          severity: 'info',
          summary: updated.unread ? 'Marked Unread' : 'Marked Read',
          detail: updated.title
        });
      }
    });
  }

  markAllAsRead(): void {
    this.notificationService.markAllAsRead();
    this.messageService.add({
      severity: 'success',
      summary: 'Acknowledged',
      detail: 'All system notifications marked as read.'
    });
  }

  onSaveNotification(): void {
    if (this.notificationForm.invalid) {
      this.notificationForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    const formVal = this.notificationForm.value;

    if (this.isEditMode() && this.activeNotification()) {
      this.notificationService.updateNotification(this.activeNotification()!.id, formVal)
        .pipe(finalize(() => this.saving.set(false)))
        .subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Notification Updated',
              detail: 'Operational alert broadcast details modified.'
            });
          },
          error: () => {
            this.messageService.add({
              severity: 'error',
              summary: 'Update Failed',
              detail: 'Could not update alert on server.'
            });
          }
        });
    } else {
      this.notificationService.createNotification(formVal)
        .pipe(finalize(() => this.saving.set(false)))
        .subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Alert Broadcasted',
              detail: 'Notification successfully dispatched to operations roster.'
            });
          },
          error: () => {
            this.messageService.add({
              severity: 'error',
              summary: 'Dispatch Error',
              detail: 'Failed to create broadcast notification.'
            });
          }
        });
    }
  }

  onDeleteConfirmed(): void {
    const active = this.activeNotification();
    if (!active) return;

    this.saving.set(true);
    this.notificationService.deleteNotification(active.id)
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => {
          this.messageService.add({
            severity: 'warn',
            summary: 'Alert Purged',
            detail: `Notification #${active.id} deleted from logs.`
          });
          this.activeNotification.set(null);
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Delete Failed',
            detail: 'Unable to remove record from backend.'
          });
        }
      });
  }

  getSeverityBadge(sev: NotificationSeverity): 'danger' | 'warn' | 'success' | 'secondary' {
    switch (sev) {
      case 'Critical': return 'danger';
      case 'High': return 'warn';
      case 'Normal': return 'success';
      case 'Low': return 'secondary';
      default: return 'secondary';
    }
  }

  getStatusBadge(st: NotificationStatus): 'success' | 'info' | 'secondary' {
    switch (st) {
      case 'Active': return 'success';
      case 'Completed': return 'info';
      case 'Archived': return 'secondary';
      default: return 'secondary';
    }
  }
}
