import { Component, OnInit, signal, inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { ToastService } from '../../../services/toast.service';
import { 
  NgxIntlTelInputModule, 
  CountryISO, 
  SearchCountryField, 
  PhoneNumberFormat 
} from 'ngx-intl-tel-input';
import { SettingsService } from '../../../services/settings.service';
import { CommonPhoneInputComponent } from '../../../shared/components';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-admin-settings',
  standalone: true,
  imports: [
    FormsModule, 
    ReactiveFormsModule, 
    ButtonModule, 
    InputTextModule, 
    ToastModule,
    NgxIntlTelInputModule,
    CommonPhoneInputComponent
  ],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent implements OnInit {
  activeTab = signal<'general' | 'profile' | 'notifications'>('general');

  private fb = inject(FormBuilder);
  private readonly toast = inject(ToastService);
  private settingsService = inject(SettingsService);

  loading = signal<boolean>(false);
  savingGeneral = signal<boolean>(false);
  savingProfile = signal<boolean>(false);
  savingNotifications = signal<boolean>(false);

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

  generalForm: FormGroup = this.fb.group({
    companyName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    supportEmail: ['', [Validators.required, Validators.email, Validators.minLength(5), Validators.maxLength(100)]],
    hotline: ['', [Validators.required]],
    currency: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(10)]],
    timezone: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]]
  });

  profileForm: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
    email: [{ value: '', disabled: true }],
    role: [{ value: '', disabled: true }],
    phone: ['', Validators.required]
  });

  emailAlerts = signal<boolean>(true);
  smsAlerts = signal<boolean>(true);
  weeklyDigest = signal<boolean>(true);

  ngOnInit(): void {
    this.loadSettings();
  }

  loadSettings(): void {
    this.loading.set(true);
    this.settingsService.getSettings()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (settings) => {
          this.generalForm.patchValue({
            companyName: settings.companyName,
            supportEmail: settings.supportEmail,
            hotline: settings.hotline,
            currency: settings.currency,
            timezone: settings.timezone
          });

          this.profileForm.patchValue({
            fullName: settings.fullName,
            email: settings.email,
            role: settings.role,
            phone: settings.phone
          });

          this.emailAlerts.set(settings.emailAlerts);
          this.smsAlerts.set(settings.smsAlerts);
          this.weeklyDigest.set(settings.weeklyDigest);
        },
        error: (err) => {
          this.toast.error(err, 'Load Error');
        }
      });
  }

  setTab(tab: 'general' | 'profile' | 'notifications'): void {
    this.activeTab.set(tab);
  }

  saveGeneral(): void {
    if (this.generalForm.invalid) {
      this.generalForm.markAllAsTouched();
      return;
    }
    const val = this.generalForm.value;
    const hotlineVal = typeof val.hotline === 'object' && val.hotline 
      ? (val.hotline.internationalNumber || val.hotline.e164Number || val.hotline.number)
      : val.hotline;

    this.savingGeneral.set(true);
    this.settingsService.updateSettings({
      companyName: val.companyName,
      supportEmail: val.supportEmail,
      hotline: hotlineVal,
      currency: val.currency,
      timezone: val.timezone
    })
    .pipe(finalize(() => this.savingGeneral.set(false)))
    .subscribe({
      next: () => {
        this.toast.success('General configuration updated successfully.', 'Settings Saved');
      },
      error: (err) => {
        this.toast.error(err, 'Save Failed');
      }
    });
  }

  saveProfile(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }
    const val = this.profileForm.getRawValue();

    this.savingProfile.set(true);
    this.settingsService.updateSettings({
      fullName: val.fullName,
      phone: val.phone
    })
    .pipe(finalize(() => this.savingProfile.set(false)))
    .subscribe({
      next: () => {
        this.toast.success('Administrator profile information updated.', 'Profile Updated');
      },
      error: (err) => {
        this.toast.error(err, 'Update Failed');
      }
    });
  }

  saveNotifications(): void {
    this.savingNotifications.set(true);
    this.settingsService.updateSettings({
      emailAlerts: this.emailAlerts(),
      smsAlerts: this.smsAlerts(),
      weeklyDigest: this.weeklyDigest()
    })
    .pipe(finalize(() => this.savingNotifications.set(false)))
    .subscribe({
      next: () => {
        this.toast.success('System notification and dispatch preferences stored.', 'Preferences Saved');
      },
      error: (err) => {
        this.toast.error(err, 'Save Error');
      }
    });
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
