import { Component, ChangeDetectionStrategy, inject, input, model, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './confirm-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ConfirmDialogComponent {
  private readonly ref = inject(DynamicDialogRef, { optional: true });
  private readonly config = inject(DynamicDialogConfig, { optional: true });

  visible = model<boolean>(false);
  headerInput = input<string>('Confirm Action', { alias: 'header' });
  titleInput = input<string>('Are you sure?', { alias: 'title' });
  messageInput = input<string>('This action cannot be undone.', { alias: 'message' });
  itemNameInput = input<string | undefined>(undefined, { alias: 'itemName' });
  iconInput = input<string>('pi pi-trash', { alias: 'icon' });
  iconBgClassInput = input<string>('bg-red-50 text-red-600', { alias: 'iconBgClass' });
  confirmLabelInput = input<string>('Yes, Proceed', { alias: 'confirmLabel' });
  confirmIconInput = input<string>('pi pi-trash', { alias: 'confirmIcon' });
  confirmSeverityInput = input<string>('danger', { alias: 'confirmSeverity' });
  cancelLabelInput = input<string>('Cancel', { alias: 'cancelLabel' });
  loadingInput = input<boolean>(false, { alias: 'loading' });

  confirmed = output<void>();
  cancelled = output<void>();

  get header(): string {
    return this.config?.data?.header ?? this.headerInput();
  }

  get title(): string {
    return this.config?.data?.title ?? this.titleInput();
  }

  get message(): string {
    return this.config?.data?.message ?? this.messageInput();
  }

  get itemName(): string | undefined {
    return this.config?.data?.itemName ?? this.itemNameInput();
  }

  get icon(): string {
    return this.config?.data?.icon ?? this.iconInput();
  }

  get iconBgClass(): string {
    return this.config?.data?.iconBgClass ?? this.iconBgClassInput();
  }

  get confirmLabel(): string {
    return this.config?.data?.confirmLabel ?? this.confirmLabelInput();
  }

  get confirmIcon(): string {
    return this.config?.data?.confirmIcon ?? this.confirmIconInput();
  }

  get confirmSeverity(): string {
    return this.config?.data?.confirmSeverity ?? this.confirmSeverityInput();
  }

  get cancelLabel(): string {
    return this.config?.data?.cancelLabel ?? this.cancelLabelInput();
  }

  get loading(): boolean {
    return this.config?.data?.loading ?? this.loadingInput();
  }

  onConfirm(): void {
    if (this.ref) {
      this.ref.close(true);
    } else {
      this.confirmed.emit();
    }
  }

  onCancel(): void {
    if (this.ref) {
      this.ref.close(false);
    } else {
      this.visible.set(false);
      this.cancelled.emit();
    }
  }
}
