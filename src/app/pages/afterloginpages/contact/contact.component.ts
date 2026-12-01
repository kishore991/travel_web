import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

// PrimeNG 21 Imports
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { Select } from 'primeng/select';
import { Button } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { InquiryService } from '../../../core/services/inquiry.service';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputText,
    Textarea,
    Select,
    Button
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  contactForm: FormGroup;
  loading = signal<boolean>(false);

  topicOptions = [
    { label: 'Bespoke Private Expedition Inquiry', value: 'Expedition' },
    { label: 'Private Jet or Yacht Charter', value: 'Aviation' },
    { label: 'Ultra Luxury Villa Booking', value: 'Villas' },
    { label: 'Corporate VIP Retreat', value: 'Corporate' },
    { label: 'Media & Partnerships', value: 'Media' }
  ];

  constructor(
    private fb: FormBuilder,
    private messageService: MessageService,
    private inquiryService: InquiryService
  ) {
    this.contactForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      topic: ['Expedition', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const ctrl = this.contactForm.get(fieldName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    const formVal = this.contactForm.value;

    this.inquiryService.createInquiry({
      name: `${formVal.topic} Inquiry: ${formVal.fullName}`,
      customer: formVal.fullName,
      email: formVal.email,
      phone: formVal.phone,
      category: formVal.topic,
      message: formVal.message
    }).pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Inquiry Dispatched',
          detail: 'Our Senior Private Concierge will reach out within 2 hours.'
        });
        this.contactForm.reset({ topic: 'Expedition' });
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Dispatch Error',
          detail: 'Could not transmit inquiry. Please contact us via direct telephone.'
        });
      }
    });
  }
}

