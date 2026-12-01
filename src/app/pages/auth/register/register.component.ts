import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

// PrimeNG 21 Imports
import { InputText } from 'primeng/inputtext';
import { Password } from 'primeng/password';
import { Button } from 'primeng/button';
import { Checkbox } from 'primeng/checkbox';
import { MessageService } from 'primeng/api';
import { CommonPhoneInputComponent } from '../../../shared';

// Services
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    InputText,
    Password,
    Button,
    Checkbox,
    CommonPhoneInputComponent
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private messageService = inject(MessageService);
  private authService = inject(AuthService);

  loading = signal<boolean>(false);

  // Form initialized directly to prevent NG01052
  registerForm: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    terms: [true, Validators.requiredTrue]
  });

  isFieldInvalid(fieldName: string): boolean {
    const ctrl = this.registerForm.get(fieldName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  onRegister(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    const val = this.registerForm.value;
    const phoneVal = typeof val.phone === 'object' && val.phone
      ? (val.phone.internationalNumber || val.phone.e164Number || val.phone.number || '')
      : (val.phone || '');

    this.authService.register({
      fullName: val.fullName,
      email: val.email,
      phone: phoneVal,
      password: val.password
    }).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.messageService.add({
          severity: 'success',
          summary: 'Membership Activated',
          detail: `Welcome to VoyageCraft Private Club, ${res.user.name}`
        });
        setTimeout(() => {
          this.router.navigate(['/profile']);
        }, 500);
      },
      error: () => {
        this.loading.set(false);
        this.messageService.add({
          severity: 'error',
          summary: 'Registration Error',
          detail: 'Could not create traveler account.'
        });
      }
    });
  }
}

