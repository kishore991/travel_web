import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

// PrimeNG 21 Imports
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { SelectModule } from 'primeng/select';
import { AuthService } from '../../../services/auth.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-admin-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    CheckboxModule,
    SelectModule
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  loading = signal<boolean>(false);

  departmentOptions = [
    { label: 'Operations & Concierge', value: 'Operations & Concierge' },
    { label: 'Private Client Services', value: 'Private Client Services' },
    { label: 'Executive Board', value: 'Executive Board' },
    { label: 'Editorial & Content', value: 'Editorial & Content' }
  ];

  // Form initialized directly to prevent NG01052
  registerForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(60)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
    department: ['Operations & Concierge', Validators.required],
    password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(64)]],
    agreePolicy: [true, Validators.requiredTrue]
  });

  isFieldInvalid(fieldName: string): boolean {
    const ctrl = this.registerForm.get(fieldName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  hasError(fieldName: string, errorType: string): boolean {
    const ctrl = this.registerForm.get(fieldName);
    return !!(ctrl && ctrl.hasError(errorType) && (ctrl.dirty || ctrl.touched));
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    const val = this.registerForm.value;

    this.authService.register({
      name: val.name,
      email: val.email,
      department: val.department,
      password: val.password
    }).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.toast.success(`Welcome to VoyageCraft Command Suite, ${res.user.name}`, 'Admin Credentials Registered');
        setTimeout(() => {
          this.router.navigate(['/admin/dashboard']);
        }, 500);
      },
      error: (err) => {
        this.loading.set(false);
        this.toast.error(err, 'Registration Failed');
      }
    });
  }
}

