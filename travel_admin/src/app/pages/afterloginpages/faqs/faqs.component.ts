import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { finalize } from 'rxjs/operators';

// PrimeNG 21 Imports
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';

// Services & Models
import { FaqService } from '../../../services/faq.service';
import { FaqItem } from '../../../models/faq.model';
import { CommonTableComponent, TableColumn } from '../../../shared/components/common-table';
import { CommonPageHeaderComponent, CommonKpiCardComponent, CommonSearchComponent } from '../../../shared/components';
import { FaqFormDialogComponent, FaqPreviewDialogComponent, ConfirmDialogComponent } from '../../../dialogs';

@Component({
  selector: 'app-admin-faqs',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TableModule,
    ButtonModule,
    TagModule,
    InputTextModule,
    SelectModule,
    TooltipModule,
    CommonTableComponent,
    CommonPageHeaderComponent,
    CommonKpiCardComponent,
    CommonSearchComponent
  ],
  templateUrl: './faqs.component.html',
  styleUrl: './faqs.component.scss'
})
export class FaqsComponent implements OnInit {
  faqs = signal<FaqItem[]>([]);
  loading = signal<boolean>(false);
  saving = signal<boolean>(false);
  globalFilter: string = '';
  selectedCategory = signal<string>('All');

  faqColumns: TableColumn[] = [
    { field: 'order', header: 'Order', width: '70px', align: 'center', sortable: false, format: (v) => '#' + v },
    { field: 'question', header: 'Question & Policy Details', type: 'mediaText', subField: 'answer', sortable: false },
    { field: 'category', header: 'Category', width: '200px', sortable: false },
    { field: 'popular', header: 'Highlight', type: 'badge', format: (v) => v ? 'Popular' : 'Regular', width: '100px', align: 'center', sortable: false },
    { field: 'status', header: 'Status', type: 'badge', width: '100px', align: 'center', sortable: false }
  ];

  isEditMode = signal<boolean>(false);
  activeFaq = signal<FaqItem | null>(null);

  // Computed metrics
  totalFaqs = computed(() => this.faqs().length);
  activeCount = computed(() => this.faqs().filter(f => f.status === 'Active').length);
  popularCount = computed(() => this.faqs().filter(f => f.popular).length);

  categoryOptions = [
    { label: 'Travel Insurance', value: 'Travel Insurance' },
    { label: 'VIP Visas & Passports', value: 'VIP Visas & Passports' },
    { label: 'Booking Rules & Cancellation', value: 'Booking Rules & Cancellation' },
    { label: 'Payment Policies & Currency', value: 'Payment Policies & Currency' },
    { label: 'Custom Charter Protocols', value: 'Custom Charter Protocols' }
  ];

  statusOptions = [
    { label: 'Active', value: 'Active' },
    { label: 'Inactive', value: 'Inactive' }
  ];

  // Services
  private fb = inject(FormBuilder);
  private faqService = inject(FaqService);
  private messageService = inject(MessageService);
  private dialogService = inject(DialogService);

  // Form initialized directly to avoid NG01052
  faqForm: FormGroup = this.fb.group({
    question: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(250)]],
    answer: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]],
    category: ['Travel Insurance', Validators.required],
    order: [1, [Validators.required, Validators.min(1), Validators.max(500)]],
    popular: [false],
    status: ['Active', Validators.required]
  });

  filteredFaqs = computed(() => {
    const list = this.faqs();
    const cat = this.selectedCategory();
    if (cat === 'All') return list;
    return list.filter(f => f.category === cat);
  });

  ngOnInit(): void {
    this.loadFaqs();
  }

  loadFaqs(): void {
    this.loading.set(true);
    this.faqService.getFaqs().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (data) => {
        this.faqs.set(data);
      }
    });
  }

  openFaqDialog(type: 'add' | 'edit', faq?: FaqItem): void {
    const isEdit = type === 'edit';
    this.isEditMode.set(isEdit);
    this.activeFaq.set(isEdit && faq ? faq : null);

    if (isEdit && faq) {
      this.faqForm.patchValue(faq);
    } else {
      const nextOrder = (this.faqs().length > 0 ? Math.max(...this.faqs().map(f => f.order)) : 0) + 1;
      this.faqForm.reset({
        question: '',
        answer: '',
        category: 'Travel Insurance',
        order: nextOrder,
        popular: false,
        status: 'Active'
      });
    }

    const ref = this.dialogService.open(FaqFormDialogComponent, {
      width: '95%',
      style: { 'max-width': '600px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        form: this.faqForm,
        isEditMode: isEdit,
        categoryOptions: this.categoryOptions
      }
    });

    ref?.onClose.subscribe(res => {
      if (res?.save) {
        this.saveFaq();
      }
    });
  }

  previewFaq(faq: FaqItem): void {
    this.activeFaq.set(faq);
    this.dialogService.open(FaqPreviewDialogComponent, {
      width: '95%',
      style: { 'max-width': '600px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        faq
      }
    });
  }

  deleteFaq(faq: FaqItem): void {
    this.activeFaq.set(faq);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        title: 'Delete FAQ?',
        message: 'Are you sure you want to delete this question? It will no longer appear on the website support section.',
        confirmSeverity: 'danger',
        confirmLabel: 'Yes, Delete FAQ'
      }
    });

    ref?.onClose.subscribe(res => {
      if (res?.confirmed) {
        this.confirmDelete();
      }
    });
  }

  toggleStatus(faq: FaqItem): void {
    const newStatus = faq.status === 'Active' ? 'Inactive' : 'Active';
    this.faqService.updateFaq(faq.id, { status: newStatus }).subscribe({
      next: (updated) => {
        this.faqs.update(list => list.map(f => f.id === updated.id ? { ...f, status: newStatus } : f));
        this.messageService.add({
          severity: 'info',
          summary: 'Status Updated',
          detail: `FAQ question marked as ${newStatus}.`
        });
      }
      
    });
  }

  togglePopular(faq: FaqItem): void {
    const newPopular = !faq.popular;
    this.faqService.updateFaq(faq.id, { popular: newPopular }).subscribe({
      next: (updated) => {
        this.faqs.update(list => list.map(f => f.id === updated.id ? { ...f, popular: newPopular } : f));
        this.messageService.add({
          severity: 'info',
          summary: 'Popularity Toggled',
          detail: `FAQ highlighted status updated.`
        });
      }
    });
  }

  saveFaq(): void {
    if (this.faqForm.invalid) {
      this.faqForm.markAllAsTouched();
      return;
    }

    const payload = this.faqForm.value;
    this.saving.set(true);

    if (this.isEditMode() && this.activeFaq()) {
      this.faqService.updateFaq(this.activeFaq()!.id, payload).pipe(
        finalize(() => this.saving.set(false))
      ).subscribe({
        next: (updated) => {
          this.faqs.update(list =>
            list.map(f => f.id === updated.id ? updated : f).sort((a, b) => a.order - b.order)
          );
          this.messageService.add({
            severity: 'success',
            summary: 'FAQ Saved',
            detail: 'Question and policy details updated successfully.'
          });
        }
      });
    } else {
      this.faqService.createFaq(payload).pipe(
        finalize(() => this.saving.set(false))
      ).subscribe({
        next: (created) => {
          this.faqs.update(list => [...list, created].sort((a, b) => a.order - b.order));
          this.messageService.add({
            severity: 'success',
            summary: 'FAQ Created',
            detail: 'New question added to policies and guides.'
          });
        }
      });
    }
  }

  confirmDelete(): void {
    const faq = this.activeFaq();
    if (!faq) return;

    this.saving.set(true);
    this.faqService.deleteFaq(faq.id).pipe(
      finalize(() => this.saving.set(false))
    ).subscribe({
      next: () => {
        this.faqs.update(list => list.filter(f => f.id !== faq.id));
        this.messageService.add({
          severity: 'info',
          summary: 'FAQ Deleted',
          detail: 'Question removed from database.'
        });
        this.activeFaq.set(null);
      }
    });
  }
}

