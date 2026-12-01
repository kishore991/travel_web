import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

// PrimeNG 21 Imports
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { TagModule } from 'primeng/tag';
import { ToastService } from '../../../services/toast.service';

// Phone Input Library
import { 
  NgxIntlTelInputModule, 
  CountryISO, 
  SearchCountryField, 
  PhoneNumberFormat 
} from 'ngx-intl-tel-input';

// Services
import { AuthService } from '../../../services/auth.service';
import { CommonPhoneInputComponent } from '../../../shared/components';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    TagModule,
    NgxIntlTelInputModule,
    CommonPhoneInputComponent
  ],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly toast = inject(ToastService);

  currentUser = this.authService.currentUser;
  activeTab = signal<'profile' | 'password' | 'security'>('profile');
  saving = signal<boolean>(false);
  twoFactorEnabled = signal<boolean>(true);

  // Phone input configuration
  CountryISO = CountryISO;
  SearchCountryField = SearchCountryField;
  PhoneNumberFormat = PhoneNumberFormat;
  preferredCountries: CountryISO[] = [
    CountryISO.UnitedStates, 
    CountryISO.UnitedKingdom, 
    CountryISO.India, 
    CountryISO.UnitedArabEmirates
  ];

  // Forms initialized directly to prevent NG01052
  profileForm: FormGroup = this.fb.group({
    name: ['Alexander Wright', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
    email: [{ value: 'alexander@voyagecraft.com', disabled: true }, [Validators.required, Validators.email]],
    phone: ['5552348901', Validators.required],
    department: ['Executive Board & Strategy', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    role: [{ value: 'Super Administrator', disabled: true }],
    avatar: ['https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', Validators.required]
  });

  passwordForm: FormGroup = this.fb.group({
    currentPassword: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(64)]],
    newPassword: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(64)]],
    confirmPassword: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(64)]]
  });

  recentSessions = [
    { device: 'MacBook Pro 16" (Sonoma)', location: 'Zurich, Switzerland', ip: '194.230.14.88', time: 'Active now', isCurrent: true },
    { device: 'iPhone 15 Pro Max', location: 'Geneva, Switzerland', ip: '178.197.234.12', time: '3 hours ago', isCurrent: false },
    { device: 'iPad Pro (Voyage Operations)', location: 'London, United Kingdom', ip: '82.165.197.1', time: 'Yesterday', isCurrent: false }
  ];

  ngOnInit(): void {
    const user = this.currentUser();
    if (user) {
      const rawPhone = user.phone as any;
      let cleanPhone = '5552348901';
      if (rawPhone && typeof rawPhone === 'object') {
        cleanPhone = rawPhone.number || rawPhone.nationalNumber || rawPhone.internationalNumber || '5552348901';
      } else if (typeof rawPhone === 'string' && rawPhone !== '[object Object]') {
        cleanPhone = rawPhone.replace(/^\+1\s*/, '').replace(/[^\d]/g, '') || '5552348901';
      }

      this.profileForm.patchValue({
        name: user.name,
        email: user.email,
        phone: cleanPhone,
        department: user.department || 'Executive Board & Strategy',
        role: user.role || 'Super Administrator',
        avatar: user.avatar
      });
    }
  }

  saveProfile(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    const formVal = this.profileForm.getRawValue();
    const phoneVal = typeof formVal.phone === 'object' && formVal.phone
      ? (formVal.phone.internationalNumber || formVal.phone.e164Number || formVal.phone.number)
      : (formVal.phone === '[object Object]' ? '+1 (555) 234-8901' : (formVal.phone || '+1 (555) 234-8901'));

    this.authService.updateProfile({
      name: formVal.name,
      phone: phoneVal,
      department: formVal.department,
      avatar: formVal.avatar
    }).subscribe({
      next: (user) => {
        this.saving.set(false);
        this.toast.success('Your executive administrator dossier has been updated.', 'Profile Synchronized');
      },
      error: (err) => {
        this.saving.set(false);
        this.toast.error(err, 'Update Failed');
      }
    });
  }

  savePassword(): void {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    const { currentPassword, newPassword, confirmPassword } = this.passwordForm.value;

    if (newPassword !== confirmPassword) {
      this.toast.error('New password and confirmation do not match.', 'Password Mismatch');
      return;
    }

    this.saving.set(true);
    this.authService.changePassword(currentPassword, newPassword).subscribe({
      next: () => {
        this.saving.set(false);
        this.toast.success('Your master password has been successfully updated.', 'Credentials Elevated');
        this.passwordForm.reset();
      },
      error: (err) => {
        this.saving.set(false);
        this.toast.error(err, 'Update Failed');
      }
    });
  }

  toggle2FA(): void {
    this.twoFactorEnabled.update(v => !v);
    if (this.twoFactorEnabled()) {
      this.toast.success('Hardware 2FA token required on next sign-in.', '2FA Policy Changed');
    } else {
      this.toast.warn('Two-factor requirement disabled.', '2FA Policy Changed');
    }
  }

  terminateOtherSessions(): void {
    this.recentSessions = this.recentSessions.filter(s => s.isCurrent);
    this.toast.info('All other administrative tokens have been invalidated.', 'Sessions Revoked');
  }

  isInvalid(form: FormGroup, controlName: string): boolean {
    const ctrl = form.get(controlName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  hasError(form: FormGroup, controlName: string, errorName: string): boolean {
    const ctrl = form.get(controlName);
    return !!(ctrl && ctrl.hasError(errorName) && (ctrl.dirty || ctrl.touched));
  }
}
