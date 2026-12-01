import { Injectable, inject } from '@angular/core';
import { MessageService } from 'primeng/api';

export interface ToastOptions {
  summary?: string;
  detail: string;
  life?: number;
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private readonly messageService = inject(MessageService);

  success(detailOrOptions: string | ToastOptions, summary: string = 'Success', life: number = 3500): void {
    if (typeof detailOrOptions === 'object' && detailOrOptions !== null) {
      this.messageService.add({
        severity: 'success',
        summary: detailOrOptions.summary || 'Success',
        detail: detailOrOptions.detail,
        life: detailOrOptions.life || life
      });
      return;
    }
    this.messageService.add({
      severity: 'success',
      summary,
      detail: detailOrOptions,
      life
    });
  }

  error(errorOrOptions: unknown, summary: string = 'Error', life: number = 5000): void {
    if (this.isToastOptions(errorOrOptions)) {
      this.messageService.add({
        severity: 'error',
        summary: errorOrOptions.summary || summary,
        detail: errorOrOptions.detail,
        life: errorOrOptions.life || life
      });
      return;
    }
    const detail = this.resolveErrorMessage(errorOrOptions);
    this.messageService.add({
      severity: 'error',
      summary,
      detail,
      life
    });
  }

  warn(detailOrOptions: string | ToastOptions, summary: string = 'Warning', life: number = 4000): void {
    if (typeof detailOrOptions === 'object' && detailOrOptions !== null) {
      this.messageService.add({
        severity: 'warn',
        summary: detailOrOptions.summary || 'Warning',
        detail: detailOrOptions.detail,
        life: detailOrOptions.life || life
      });
      return;
    }
    this.messageService.add({
      severity: 'warn',
      summary,
      detail: detailOrOptions,
      life
    });
  }

  info(detailOrOptions: string | ToastOptions, summary: string = 'Information', life: number = 3500): void {
    if (typeof detailOrOptions === 'object' && detailOrOptions !== null) {
      this.messageService.add({
        severity: 'info',
        summary: detailOrOptions.summary || 'Information',
        detail: detailOrOptions.detail,
        life: detailOrOptions.life || life
      });
      return;
    }
    this.messageService.add({
      severity: 'info',
      summary,
      detail: detailOrOptions,
      life
    });
  }

  clear(): void {
    this.messageService.clear();
  }

  private isToastOptions(obj: unknown): obj is ToastOptions {
    return typeof obj === 'object' && obj !== null && 'detail' in obj && typeof (obj as ToastOptions).detail === 'string';
  }

  private resolveErrorMessage(err: unknown): string {
    if (typeof err === 'string' && err.trim().length > 0) {
      return err;
    }
    if (err instanceof Error && err.message) {
      return err.message;
    }
    if (err && typeof err === 'object') {
      const candidate = err as { error?: { message?: string } | string; message?: string };
      if (typeof candidate.error === 'string' && candidate.error.trim().length > 0) {
        return candidate.error;
      }
      if (candidate.error && typeof candidate.error === 'object' && candidate.error.message) {
        return candidate.error.message;
      }
      if (candidate.message && candidate.message.trim().length > 0) {
        return candidate.message;
      }
    }
    return 'An unexpected error occurred. Please try again.';
  }
}
