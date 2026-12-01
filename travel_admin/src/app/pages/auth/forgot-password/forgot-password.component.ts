import { Component, signal, OnDestroy, inject } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputOtpModule } from 'primeng/inputotp';
import { PasswordModule } from 'primeng/password';
import { ToastModule } from 'primeng/toast';
import { AuthService } from '../../../services/auth.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    ButtonModule,
    InputTextModule,
    InputOtpModule,
    PasswordModule,
    ToastModule
  ],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss'
})
export class ForgotPasswordComponent implements OnDestroy {
  // 1 = Email, 2 = OTP Verification, 3 = Reset Password, 4 = Success
  currentStep = signal<number>(1);
  loading = signal<boolean>(false);

  // Step 1: Email
  email = signal<string>('admin@voyagecraft.com');
  emailError = signal<string>('');

  // Step 2: OTP
  otp = signal<string>('482910');
  otpError = signal<string>('');
  resendCountdown = signal<number>(30);
  private countdownTimer: any = null;

  // Step 3: Password Reset
  newPassword = signal<string>('');
  confirmPassword = signal<string>('');
  passwordError = signal<string>('');

  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  private readonly authService = inject(AuthService);

  ngOnDestroy(): void {
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
    }
  }

  // --- Step 1: Send OTP ---
  sendOtp(): void {
    const emailVal = this.email().trim();
    if (!emailVal || !emailVal.includes('@') || !emailVal.includes('.')) {
      this.emailError.set('Please enter a valid administrator email address.');
      return;
    }
    if (emailVal.length > 100) {
      this.emailError.set('Email cannot exceed 100 characters.');
      return;
    }
    this.emailError.set('');
    this.loading.set(true);

    this.authService.forgotPassword(emailVal).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.otp.set(res.otpHint || '482910');
        this.currentStep.set(2);
        this.startCountdown();
        this.toast.success(res.message || `6-digit verification code sent to ${emailVal}`, 'Security Code Dispatched');
      },
      error: (err) => {
        this.loading.set(false);
        this.emailError.set(err.message || 'Could not verify administrator email.');
        this.toast.error(err, 'Dispatch Failed');
      }
    });
  }

  // --- Step 2: Verify OTP ---
  verifyOtp(): void {
    const enteredOtp = this.otp().trim();
    if (!enteredOtp || enteredOtp.length !== 6) {
      this.otpError.set('Please enter the complete 6-digit verification code.');
      return;
    }

    this.otpError.set('');
    this.loading.set(true);

    this.authService.verifyOtp(this.email().trim(), enteredOtp).subscribe({
      next: () => {
        this.loading.set(false);
        this.currentStep.set(3);
        this.toast.success('Please configure your new administrative password.', 'Identity Verified');
      },
      error: (err) => {
        this.loading.set(false);
        this.otpError.set(err.message || 'Invalid verification code.');
        this.toast.error(err, 'Verification Failed');
      }
    });
  }

  fillDemoOtp(): void {
    this.otp.set('482910');
    this.otpError.set('');
  }

  resendOtp(): void {
    if (this.resendCountdown() > 0) return;
    this.sendOtp();
  }

  private startCountdown(): void {
    this.resendCountdown.set(30);
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
    }
    this.countdownTimer = setInterval(() => {
      if (this.resendCountdown() > 0) {
        this.resendCountdown.update(v => v - 1);
      } else {
        clearInterval(this.countdownTimer);
      }
    }, 1000);
  }

  // --- Step 3: Reset Password ---
  resetPassword(): void {
    const pwd = this.newPassword().trim();
    const confirm = this.confirmPassword().trim();

    if (!pwd || pwd.length < 6) {
      this.passwordError.set('New password must contain at least 6 characters.');
      return;
    }

    if (pwd.length > 64) {
      this.passwordError.set('Password cannot exceed 64 characters.');
      return;
    }

    if (pwd !== confirm) {
      this.passwordError.set('Passwords do not match. Please verify.');
      return;
    }

    this.passwordError.set('');
    this.loading.set(true);

    this.authService.resetPassword(this.email().trim(), pwd).subscribe({
      next: () => {
        this.loading.set(false);
        this.currentStep.set(4);
        this.toast.success('Your administrator password has been successfully reset.', 'Credentials Updated');

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },
      error: (err) => {
        this.loading.set(false);
        this.passwordError.set(err.message || 'Password reset failed.');
        this.toast.error(err, 'Reset Failed');
      }
    });
  }

  goToStep(step: number): void {
    this.currentStep.set(step);
    this.emailError.set('');
    this.otpError.set('');
    this.passwordError.set('');
  }
}
