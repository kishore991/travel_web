import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { BookingService } from '../../../core/services/booking.service';
import { Booking } from '../../../core/models/booking.model';
import { WebUser } from '../../../core/models/auth.model';

// PrimeNG 21 Imports
import { InputText } from 'primeng/inputtext';
import { Password } from 'primeng/password';
import { Button } from 'primeng/button';
import { Tag } from 'primeng/tag';
import { MessageService } from 'primeng/api';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    InputText,
    Password,
    Button,
    Tag
  ],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);
  private bookingService = inject(BookingService);
  private messageService = inject(MessageService);

  activeTab = signal<'dossier' | 'security' | 'bookings'>('dossier');
  savingProfile = signal<boolean>(false);
  changingPassword = signal<boolean>(false);
  loadingBookings = signal<boolean>(false);
  bookings = signal<Booking[]>([]);

  currentUser = this.authService.currentUser;

  profileForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: [{ value: '', disabled: true }, [Validators.required, Validators.email]],
    phone: ['', [Validators.required]],
    country: ['', [Validators.required]],
    passportNumber: [''],
    avatar: ['']
  });

  passwordForm: FormGroup = this.fb.group({
    currentPassword: ['', [Validators.required, Validators.minLength(6)]],
    newPassword: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required, Validators.minLength(6)]]
  });

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['tab'] === 'bookings') {
        this.activeTab.set('bookings');
      } else if (params['tab'] === 'security') {
        this.activeTab.set('security');
      }
    });

    this.populateUserData();
    this.loadBookings();
  }

  populateUserData(): void {
    const user = this.currentUser();
    if (user) {
      this.profileForm.patchValue({
        name: user.name,
        email: user.email,
        phone: user.phone || '+1 (555) 234-8901',
        country: user.country || 'United States',
        passportNumber: user.passportNumber || 'P984210492',
        avatar: user.avatar || ''
      });
    }
  }

  loadBookings(): void {
    this.loadingBookings.set(true);
    this.bookingService.getBookings().pipe(
      finalize(() => this.loadingBookings.set(false))
    ).subscribe({
      next: (list) => {
        const user = this.currentUser();
        if (!user) {
          this.bookings.set(list.slice(0, 3));
          return;
        }
        const userEmail = user.email?.toLowerCase().trim();
        const userName = user.name?.toLowerCase().trim();
        const filtered = list.filter(b => 
          (b.customerId && b.customerId === user.id) ||
          (b.customerEmail && userEmail && b.customerEmail.toLowerCase().trim() === userEmail) ||
          (b.customerName && userName && b.customerName.toLowerCase().trim() === userName)
        );
        this.bookings.set(filtered.length > 0 ? filtered : list.filter(b => b.customerEmail?.toLowerCase().includes('voyagecraft')));
      },
      error: () => {
        this.bookings.set([]);
      }
    });
  }

  isProfileInvalid(field: string): boolean {
    const ctrl = this.profileForm.get(field);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  isPasswordInvalid(field: string): boolean {
    const ctrl = this.passwordForm.get(field);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  onSaveProfile(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    this.savingProfile.set(true);
    const formVals = this.profileForm.getRawValue();

    this.authService.updateProfile({
      name: formVals.name,
      phone: formVals.phone,
      country: formVals.country,
      passportNumber: formVals.passportNumber,
      avatar: formVals.avatar
    }).pipe(
      finalize(() => this.savingProfile.set(false))
    ).subscribe({
      next: (user) => {
        this.messageService.add({
          severity: 'success',
          summary: 'Profile Updated',
          detail: 'Your VIP Traveler Dossier has been successfully updated.'
        });
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Update Failed',
          detail: err?.message || 'Could not update profile.'
        });
      }
    });
  }

  onChangePassword(): void {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    const { currentPassword, newPassword, confirmPassword } = this.passwordForm.value;
    if (newPassword !== confirmPassword) {
      this.messageService.add({
        severity: 'error',
        summary: 'Mismatch',
        detail: 'New password and confirmation password do not match.'
      });
      return;
    }

    this.changingPassword.set(true);
    this.authService.changePassword(currentPassword, newPassword).pipe(
      finalize(() => this.changingPassword.set(false))
    ).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Password Changed',
          detail: 'Your security password has been updated securely.'
        });
        this.passwordForm.reset();
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: err?.message || 'Failed to change password.'
        });
      }
    });
  }

  onLogout(): void {
    this.authService.logout();
    this.messageService.add({
      severity: 'info',
      summary: 'Logged Out',
      detail: 'You have been signed out of your VoyageCraft account.'
    });
  }
}

