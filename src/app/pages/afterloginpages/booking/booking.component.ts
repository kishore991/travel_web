import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PackageService } from '../../../core/services/package.service';
import { BookingService } from '../../../core/services/booking.service';
import { AuthService } from '../../../core/services/auth.service';
import { TourPackage } from '../../../core/models/package.model';
import { Booking } from '../../../core/models/booking.model';

// PrimeNG 21 Imports
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { DatePicker } from 'primeng/datepicker';
import { InputNumber } from 'primeng/inputnumber';
import { Textarea } from 'primeng/textarea';
import { RadioButton } from 'primeng/radiobutton';
import { Checkbox } from 'primeng/checkbox';
import { Button } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { Tag } from 'primeng/tag';
import { MessageService } from 'primeng/api';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    InputText,
    Select,
    DatePicker,
    InputNumber,
    Textarea,
    RadioButton,
    Checkbox,
    Button,
    Dialog,
    Tag
  ],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.scss'
})
export class BookingComponent implements OnInit {
  bookingForm!: FormGroup;
  selectedPackage = signal<TourPackage | undefined>(undefined);
  allPackages = signal<TourPackage[]>([]);

  packageOptions: { label: string; value: string; price: number }[] = [];

  activeStep = signal<number>(1);
  submitting = signal<boolean>(false);
  successModalVisible = signal<boolean>(false);
  confirmedBooking = signal<Booking | null>(null);

  // Reservation Tracker
  trackingModalVisible = signal<boolean>(false);
  trackBookingCode: string = '';
  trackedBooking = signal<Booking | null>(null);
  trackingLoading = signal<boolean>(false);
  trackError = signal<string>('');

  // Dynamic pricing calculations
  basePrice = () => this.selectedPackage()?.price || 2450;
  travelersCount = signal<number>(2);

  subtotal = () => this.basePrice() * this.travelersCount();
  taxesAndFees = () => Math.round(this.subtotal() * 0.10);
  groupDiscount = () => (this.travelersCount() >= 4 ? Math.round(this.subtotal() * 0.08) : 0);
  grandTotal = () => this.subtotal() + this.taxesAndFees() - this.groupDiscount();

  constructor(
    private fb: FormBuilder,
    private packageService: PackageService,
    private bookingService: BookingService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private messageService: MessageService
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.packageService.getPackages().subscribe(packages => {
      this.allPackages.set(packages);
      this.packageOptions = packages.map(p => ({
        label: `${p.title} ($${p.price.toLocaleString()})`,
        value: p.id,
        price: p.price
      }));

      this.route.queryParams.subscribe(params => {
        const pkgId = params['packageId'] || (packages[0] ? packages[0].id : '');
        if (pkgId) {
          this.bookingForm.patchValue({ packageId: pkgId });
          const found = packages.find(p => p.id === pkgId);
          if (found) this.selectedPackage.set(found);
        }
      });
    });

    this.bookingForm.get('packageId')?.valueChanges.subscribe(id => {
      const found = this.allPackages().find(p => p.id === id);
      if (found) {
        this.selectedPackage.set(found);
      }
    });

    this.bookingForm.get('travelersCount')?.valueChanges.subscribe(count => {
      if (count && count > 0) {
        this.travelersCount.set(count);
      }
    });
  }

  private initForm(): void {
    const user = this.authService.currentUser();
    const names = user?.name ? user.name.trim().split(' ') : ['Arthur', 'Sterling'];
    const firstName = names[0] || 'Arthur';
    const lastName = names.slice(1).join(' ') || 'Sterling';

    this.bookingForm = this.fb.group({
      packageId: ['', Validators.required],
      travelDate: [new Date('2026-07-20'), Validators.required],
      travelersCount: [2, [Validators.required, Validators.min(1), Validators.max(12)]],

      firstName: [firstName, [Validators.required, Validators.minLength(2)]],
      lastName: [lastName, [Validators.required, Validators.minLength(2)]],
      email: [user?.email || 'sterling@voyagecraft.com', [Validators.required, Validators.email]],
      phone: [user?.phone || '+1 (555) 234-8900', [Validators.required, Validators.minLength(7)]],
      passportNumber: [user?.passportNumber || ''],
      specialRequests: [''],

      paymentMethod: ['CreditCard', Validators.required],
      cardNumber: ['4242 •••• •••• 4242', Validators.required],
      cardExpiry: ['08/28', Validators.required],
      cardCvv: ['888', Validators.required],
      cardHolder: [user?.name || 'Arthur Sterling', Validators.required],
      termsAccepted: [true, Validators.requiredTrue]
    });
  }

  goToStep(step: number): void {
    this.activeStep.set(step);
  }

  isFieldInvalid(fieldName: string): boolean {
    const ctrl = this.bookingForm.get(fieldName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  submitBooking(): void {
    if (this.bookingForm.invalid) {
      this.bookingForm.markAllAsTouched();
      this.messageService.add({
        severity: 'error',
        summary: 'Form Incomplete',
        detail: 'Please fill in all required fields marked with *.'
      });
      return;
    }

    const formVal = this.bookingForm.value;
    const pkg = this.selectedPackage();
    const user = this.authService.currentUser();

    const newBooking: Omit<Booking, 'id' | 'bookingCode' | 'createdAt'> = {
      packageId: formVal.packageId,
      customerId: user?.id,
      packageTitle: pkg?.title || 'VoyageCraft Expedition',
      destinationName: pkg?.destinationName || 'World Heritage',
      customerName: `${formVal.firstName} ${formVal.lastName}`.trim(),
      customerEmail: formVal.email,
      customerPhone: formVal.phone,
      travelDate: formVal.travelDate instanceof Date ? formVal.travelDate.toISOString().split('T')[0] : String(formVal.travelDate),
      travelersCount: formVal.travelersCount,
      totalAmount: this.grandTotal(),
      paymentMethod: formVal.paymentMethod,
      paymentStatus: 'Paid',
      bookingStatus: 'Confirmed',
      specialRequests: formVal.specialRequests
    };

    this.submitting.set(true);
    this.bookingService.createBooking(newBooking).pipe(
      finalize(() => this.submitting.set(false))
    ).subscribe({
      next: (booking) => {
        this.confirmedBooking.set(booking);
        this.successModalVisible.set(true);
        this.messageService.add({
          severity: 'success',
          summary: 'Booking Confirmed',
          detail: `Reference: ${booking.bookingCode}`
        });
      }
    });
  }

  refreshConfirmedBooking(): void {
    const current = this.confirmedBooking();
    if (!current) return;

    this.bookingService.getBookingById(current.id).subscribe(updated => {
      if (updated) {
        this.confirmedBooking.set(updated);
        this.messageService.add({
          severity: 'info',
          summary: 'Status Refreshed',
          detail: `Current Status: ${updated.bookingStatus}`
        });
      }
    });
  }

  openTracker(): void {
    this.trackingModalVisible.set(true);
    this.trackError.set('');
  }

  searchBooking(): void {
    if (!this.trackBookingCode || !this.trackBookingCode.trim()) {
      this.trackError.set('Please enter a booking reference code.');
      return;
    }

    this.trackingLoading.set(true);
    this.trackError.set('');
    this.trackedBooking.set(null);

    const code = this.trackBookingCode.trim();
    this.bookingService.getBookingById(code).subscribe({
      next: (found) => {
        this.trackingLoading.set(false);
        if (found) {
          this.trackedBooking.set(found);
        } else {
          this.trackError.set(`No reservation found matching "${code}". Please check the reference code.`);
        }
      },
      error: () => {
        this.trackingLoading.set(false);
        this.trackError.set('Failed to connect to reservation service.');
      }
    });
  }
}
