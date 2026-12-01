import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { Button } from 'primeng/button';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, InputText, Button],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  newsletterEmail = signal<string>('');
  subscribed = signal<boolean>(false);

  constructor(private messageService: MessageService) {}

  onSubscribe(): void {
    if (!this.newsletterEmail() || !this.newsletterEmail().includes('@')) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Invalid Email',
        detail: 'Please provide a valid email address to subscribe.'
      });
      return;
    }

    this.subscribed.set(true);
    this.messageService.add({
      severity: 'success',
      summary: 'Subscribed Successfully',
      detail: 'Welcome to VoyageCraft Private Gazette!'
    });
    this.newsletterEmail.set('');
  }
}
