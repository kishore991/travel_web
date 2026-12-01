import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { InputText } from 'primeng/inputtext';
import { Password } from 'primeng/password';
import { Button } from 'primeng/button';
import { MessageService } from 'primeng/api';

import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    InputText,
    Password,
    Button
  ],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss'
})
export class ForgotPasswordComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private messageService = inject(MessageService);


  currentStep = signal<number>(1);
  loading = signal<boolean>(false);


  emailForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]]
  });

  otpForm: FormGroup = this.fb.group({
    otp: ['749201', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]]
  });

  passwordForm: FormGroup = this.fb.group({
    newPassword: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required]]
  });

  onSendEmail(): void {
    if (this.emailForm.invalid) {
      this.emailForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    const email = this.emailForm.value.email;

    this.authService.forgotPassword(email).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.currentStep.set(2);
        this.messageService.add({
          severity: 'success',
          summary: 'Verification Code Dispatched',
          detail: res.message
        });
      },
      error: (err) => {
        this.loading.set(false);
        this.messageService.add({
          severity: 'error',
          summary: 'Email Not Found',
          detail: err?.message || 'This email address is not registered with us.',
          life: 4000
        });
      }
    });
  }

  onVerifyOtp(): void {
    if (this.otpForm.invalid) {
      this.otpForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    const email = this.emailForm.value.email;
    const otp = this.otpForm.value.otp;

    this.authService.verifyOtp(email, otp).subscribe({
      next: () => {
        this.loading.set(false);
        this.currentStep.set(3);
        this.messageService.add({
          severity: 'success',
          summary: 'Identity Verified',
          detail: 'Enter your new private access passphrase.'
        });
      },
      error: (err) => {
        this.loading.set(false);
        this.messageService.add({
          severity: 'error',
          summary: 'Invalid Code',
          detail: err.message || 'Please verify the 6-digit code.'
        });
      }
    });
  }

  onResetPassword(): void {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    const { newPassword, confirmPassword } = this.passwordForm.value;
    if (newPassword !== confirmPassword) {
      this.messageService.add({
        severity: 'error',
        summary: 'Password Mismatch',
        detail: 'New password and confirmation do not match.'
      });
      return;
    }

    this.loading.set(true);
    const email = this.emailForm.value.email;

    this.authService.resetPassword(email, newPassword).subscribe({
      next: () => {
        this.loading.set(false);
        this.currentStep.set(4);
        this.messageService.add({
          severity: 'success',
          summary: 'Password Updated',
          detail: 'Your access credentials have been securely reset.'
        });
      },
      error: (err) => {
        this.loading.set(false);
        this.messageService.add({
          severity: 'error',
          summary: 'Reset Failed',
          detail: err?.message || 'Failed to reset password. Please try again.',
          life: 4000
        });
      }
    });
  }
}
