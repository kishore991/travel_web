import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs/operators';

// PrimeNG Imports
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';

// Services & Models
import { BookingService } from '../../../services/booking.service';
import { PackageService } from '../../../services/package.service';
import { Booking } from '../../../models/booking.model';
import { TourPackage } from '../../../models/package.model';
import { CommonTableComponent, TableColumnDirective, TableEmptyDirective, TableColumn } from '../../../shared/components/common-table';
import { CommonSearchComponent } from '../../../shared/components';
import { BookingFormDialogComponent, BookingDetailsDialogComponent, ConfirmDialogComponent } from '../../../dialogs';

@Component({
  selector: 'app-admin-bookings',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    TableModule,
    ButtonModule,
    TagModule,
    InputTextModule,
    SelectModule,
    ToastModule,
    TooltipModule,
    CommonTableComponent,
    TableColumnDirective,
    TableEmptyDirective,
    CommonSearchComponent
  ],
  templateUrl: './bookings.component.html',
  styleUrl: './bookings.component.scss'
})
export class BookingsComponent implements OnInit {
  private bookingService = inject(BookingService);
  private packageService = inject(PackageService);
  private messageService = inject(MessageService);
  private dialogService = inject(DialogService);
  private fb = inject(FormBuilder);

  bookings = signal<Booking[]>([]);

  bookingColumns: TableColumn[] = [
    { field: 'bookingCode', header: 'Ref Code', sortable: true, width: '8rem' },
    { field: 'customerName', header: 'Lead Guest', sortable: true },
    { field: 'packageTitle', header: 'Expedition Package', sortable: true },
    { field: 'travelDate', header: 'Departure', sortable: true, width: '8.5rem' },
    { field: 'party', header: 'Party', sortable: false, width: '6rem' },
    { field: 'totalAmount', header: 'Total', sortable: true, width: '8rem', type: 'currency' },
    { field: 'paymentStatus', header: 'Payment', sortable: true, width: '8rem' },
    { field: 'bookingStatus', header: 'Status', sortable: true, width: '8.5rem' }
  ];
  packages = signal<TourPackage[]>([]);
  loading = signal<boolean>(false);
  saving = signal<boolean>(false);
  globalFilter: string = '';

  selectedStatus = signal<string>('All');
  selectedPaymentStatus = signal<string>('All');

  isEditMode = signal<boolean>(false);
  activeBooking = signal<Booking | null>(null);

  bookingForm: FormGroup = this.fb.group({
    customerName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
    customerEmail: ['', [Validators.required, Validators.email, Validators.minLength(5), Validators.maxLength(100)]],
    customerPhone: ['', [Validators.required, Validators.minLength(7), Validators.maxLength(25)]],
    packageId: [''],
    packageTitle: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(120)]],
    destinationName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    travelDate: ['2026-07-20', Validators.required],
    travelersCount: [2, [Validators.required, Validators.min(1), Validators.max(50)]],
    totalAmount: [4900, [Validators.required, Validators.min(1), Validators.max(1000000)]],
    paymentMethod: ['CreditCard', Validators.required],
    paymentStatus: ['Paid', Validators.required],
    bookingStatus: ['Confirmed', Validators.required],
    specialRequests: ['', [Validators.maxLength(500)]]
  });

  // Computed Metrics
  totalCount = computed(() => this.bookings().length);
  confirmedCount = computed(() => this.bookings().filter(b => b.bookingStatus === 'Confirmed').length);
  pendingCount = computed(() => this.bookings().filter(b => b.bookingStatus === 'Pending').length);
  totalRevenue = computed(() => 
    this.bookings()
      .filter(b => b.paymentStatus === 'Paid')
      .reduce((sum, b) => sum + (b.totalAmount || 0), 0)
  );

  // Filtered List
  filteredBookings = computed(() => {
    return this.bookings().filter(b => {
      const matchStatus = this.selectedStatus() === 'All' || b.bookingStatus === this.selectedStatus();
      const matchPayment = this.selectedPaymentStatus() === 'All' || b.paymentStatus === this.selectedPaymentStatus();
      return matchStatus && matchPayment;
    });
  });

  statusOptions = [
    { label: 'Confirmed', value: 'Confirmed' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Completed', value: 'Completed' },
    { label: 'Cancelled', value: 'Cancelled' }
  ];

  paymentStatusOptions = [
    { label: 'Paid', value: 'Paid' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Refunded', value: 'Refunded' }
  ];

  paymentMethodOptions = [
    { label: 'Credit Card (AMEX/Visa)', value: 'CreditCard' },
    { label: 'Bank Wire Transfer', value: 'BankTransfer' },
    { label: 'PayPal VIP', value: 'PayPal' },
    { label: 'Crypto Sovereign', value: 'Crypto' }
  ];

  ngOnInit(): void {
    this.loadBookings();
    this.loadPackages();
  }

  loadBookings(): void {
    this.loading.set(true);
    this.bookingService.getBookings()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (data) => {
          this.bookings.set(data);
        },
        error: () => {
          this.messageService.add({ 
            severity: 'error', 
            summary: 'Error', 
            detail: 'Failed to synchronize bookings from backend API.' 
          });
        }
      });
  }

  loadPackages(): void {
    this.packageService.getPackages().subscribe({
      next: (pkgs) => this.packages.set(pkgs),
      error: () => {}
    });
  }

  onPackageSelect(pkgId: string): void {
    const pkg = this.packages().find(p => p.id === pkgId);
    if (pkg) {
      const travelers = this.bookingForm.get('travelersCount')?.value || 1;
      this.bookingForm.patchValue({
        packageTitle: pkg.title,
        destinationName: pkg.destinationName,
        totalAmount: pkg.price * travelers
      });
    }
  }

  openBookingDialog(type: 'add' | 'edit', b?: Booking): void {
    const isEdit = type === 'edit';
    this.isEditMode.set(isEdit);
    this.activeBooking.set(isEdit && b ? b : null);
    if (isEdit && b) {
      this.bookingForm.patchValue({
        customerName: b.customerName,
        customerEmail: b.customerEmail,
        customerPhone: b.customerPhone || '',
        packageId: b.packageId || '',
        packageTitle: b.packageTitle,
        destinationName: b.destinationName,
        travelDate: b.travelDate,
        travelersCount: b.travelersCount,
        totalAmount: b.totalAmount,
        paymentMethod: b.paymentMethod,
        paymentStatus: b.paymentStatus,
        bookingStatus: b.bookingStatus,
        specialRequests: b.specialRequests || ''
      });
    } else {
      const firstPkg = this.packages()[0];
      this.bookingForm.reset({
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        packageId: firstPkg?.id || '',
        packageTitle: firstPkg?.title || '',
        destinationName: firstPkg?.destinationName || '',
        travelDate: '2026-08-15',
        travelersCount: 2,
        totalAmount: firstPkg ? firstPkg.price * 2 : 4900,
        paymentMethod: 'CreditCard',
        paymentStatus: 'Paid',
        bookingStatus: 'Confirmed',
        specialRequests: ''
      });
    }
    const ref = this.dialogService.open(BookingFormDialogComponent, {
      width: '95%',
      style: { 'max-width': '680px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        form: this.bookingForm,
        isEditMode: isEdit,
        packages: this.packages(),
        paymentMethodOptions: this.paymentMethodOptions,
        paymentStatusOptions: this.paymentStatusOptions,
        statusOptions: this.statusOptions
      }
    });
    ref?.onClose.subscribe((res: any) => {
      if (res?.save) this.saveBooking();
    });
  }

  viewDetails(b: Booking): void {
    this.activeBooking.set(b);
    const ref = this.dialogService.open(BookingDetailsDialogComponent, {
      width: '95%',
      style: { 'max-width': '640px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        booking: b,
        paymentStatusSeverity: this.getPaymentStatusSeverity(b.paymentStatus),
        bookingStatusSeverity: this.getBookingStatusSeverity(b.bookingStatus)
      }
    });

    ref?.onClose.subscribe((res: any) => {
      if (res?.action === 'edit' && res.booking) {
        this.openBookingDialog('edit', res.booking);
      } else if (res?.action === 'status' && res.booking && res.status) {
        this.updateStatus(res.booking, res.status);
      }
    });
  }

  confirmDelete(b: Booking): void {
    this.activeBooking.set(b);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        header: 'Confirm Reservation Deletion',
        title: 'Delete Reservation?',
        message: 'Are you sure you want to delete this reservation? Reservation will be permanently purged from the database ledger.',
        itemName: b.bookingCode,
        confirmLabel: 'Delete Permanently',
        confirmSeverity: 'danger'
      }
    });
    ref?.onClose.subscribe((confirmed: boolean) => {
      if (confirmed) this.deleteConfirmed();
    });
  }

  saveBooking(): void {
    if (this.bookingForm.invalid) {
      this.bookingForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    const formVal = this.bookingForm.value;

    if (this.isEditMode() && this.activeBooking()) {
      const id = this.activeBooking()!.id;
      this.bookingService.updateBooking(id, formVal)
        .pipe(finalize(() => this.saving.set(false)))
        .subscribe({
          next: (updated) => {
            this.bookings.update(list => list.map(item => item.id === id ? { ...item, ...updated } : item));
            if (this.activeBooking()?.id === id) {
              this.activeBooking.set({ ...this.activeBooking()!, ...updated });
            }
            this.messageService.add({
              severity: 'success',
              summary: 'Reservation Updated',
              detail: `Booking ${this.activeBooking()?.bookingCode || id} modified successfully.`
            });
          },
          error: () => {
            this.messageService.add({
              severity: 'error',
              summary: 'Update Failed',
              detail: 'Unable to update booking on server.'
            });
          }
        });
    } else {
      this.bookingService.createBooking(formVal)
        .pipe(finalize(() => this.saving.set(false)))
        .subscribe({
          next: (created) => {
            this.bookings.update(list => [created, ...list]);
            this.messageService.add({
              severity: 'success',
              summary: 'Booking Dispatched',
              detail: `New reservation ${created.bookingCode} registered.`
            });
          },
          error: () => {
            this.messageService.add({
              severity: 'error',
              summary: 'Creation Failed',
              detail: 'Could not register new booking.'
            });
          }
        });
    }
  }

  deleteConfirmed(): void {
    const active = this.activeBooking();
    if (!active) return;

    this.saving.set(true);
    this.bookingService.deleteBooking(active.id)
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => {
          this.bookings.update(list => list.filter(item => item.id !== active.id));
          this.messageService.add({
            severity: 'warn',
            summary: 'Booking Removed',
            detail: `Reservation ${active.bookingCode} purged from ledger.`
          });
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Delete Failed',
            detail: 'Failed to remove booking.'
          });
        }
      });
  }

  updateStatus(b: Booking, status: Booking['bookingStatus']): void {
    this.saving.set(true);
    const paymentStatus: Booking['paymentStatus'] = status === 'Cancelled' ? 'Refunded' : 'Paid';

    this.bookingService.updateBookingStatus(b.id, status, paymentStatus)
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: (updated) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Status Synchronized',
            detail: `Booking ${b.bookingCode} updated to ${status}`
          });
          this.bookings.update(list => list.map(item => item.id === updated.id ? updated : item));
          if (this.activeBooking()?.id === b.id) {
            this.activeBooking.set(updated);
          }
        },
        error: () => {
          this.messageService.add({ 
            severity: 'error', 
            summary: 'Update Failed', 
            detail: 'Could not update booking status.' 
          });
        }
      });
  }

  getBookingStatusSeverity(st: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
    switch (st) {
      case 'Confirmed': return 'success';
      case 'Completed': return 'info';
      case 'Pending': return 'warn';
      case 'Cancelled': return 'danger';
      default: return 'secondary';
    }
  }

  getPaymentStatusSeverity(st: string): 'success' | 'warn' | 'danger' | 'secondary' {
    switch (st) {
      case 'Paid': return 'success';
      case 'Pending': return 'warn';
      case 'Refunded': return 'danger';
      default: return 'secondary';
    }
  }
}
