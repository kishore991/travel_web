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
import { BannerService } from '../../../services/banner.service';
import { HeroBanner } from '../../../models/banner.model';
import { CommonTableComponent, TableColumn } from '../../../shared/components/common-table';
import { CommonPageHeaderComponent, CommonKpiCardComponent, CommonSearchComponent } from '../../../shared/components';
import { BannerFormDialogComponent, BannerPreviewDialogComponent, ConfirmDialogComponent } from '../../../dialogs';

@Component({
  selector: 'app-admin-banners',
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
  templateUrl: './banners.component.html',
  styleUrl: './banners.component.scss'
})
export class BannersComponent implements OnInit {
  banners = signal<HeroBanner[]>([]);
  activeCount = computed(() => this.banners().filter(b => b.status === 'Active').length);
  loading = signal<boolean>(false);
  saving = signal<boolean>(false);
  globalFilter: string = '';

  bannerColumns: TableColumn[] = [
    { field: 'order', header: 'Order', width: '70px', align: 'center', sortable: false, format: (v) => '#' + v },
    { field: 'imageUrl', header: 'Slide Visual', type: 'image', width: '120px', sortable: false },
    { field: 'title', header: 'Headline & Content', type: 'mediaText', subField: 'subtitle', sortable: false },
    { field: 'badge', header: 'Badge & CTA', width: '160px', sortable: false, format: (v: unknown, item?: unknown) => `${v || ''} (${(item as Record<string, unknown>)?.['ctaText'] || ''})` },
    { field: 'status', header: 'Status', type: 'badge', width: '100px', align: 'center', sortable: false }
  ];

  isEditMode = signal<boolean>(false);
  activeBanner = signal<HeroBanner | null>(null);

  // Services
  private fb = inject(FormBuilder);
  private bannerService = inject(BannerService);
  private messageService = inject(MessageService);
  private dialogService = inject(DialogService);

  // Form initialized immediately to avoid NG01052
  bannerForm: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(120)]],
    subtitle: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(250)]],
    badge: ['Curated For The Modern Connoisseur', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
    imageUrl: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=85', Validators.required],
    ctaText: ['Explore Private Tours', [Validators.required, Validators.minLength(2), Validators.maxLength(40)]],
    ctaLink: ['/packages', [Validators.required, Validators.minLength(1), Validators.maxLength(200)]],
    order: [1, [Validators.required, Validators.min(1), Validators.max(100)]],
    status: ['Active', Validators.required]
  });

  ngOnInit(): void {
    this.loadBanners();
  }

  loadBanners(): void {
    this.loading.set(true);
    this.bannerService.getBanners().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (data) => {
        this.banners.set(data);
      }
    });
  }

  openBannerDialog(type: 'add' | 'edit', banner?: HeroBanner): void {
    const isEdit = type === 'edit';
    this.isEditMode.set(isEdit);
    this.activeBanner.set(isEdit && banner ? banner : null);

    if (isEdit && banner) {
      this.bannerForm.patchValue(banner);
    } else {
      const nextOrder = (this.banners().length > 0 ? Math.max(...this.banners().map(b => b.order)) : 0) + 1;
      this.bannerForm.reset({
        title: '',
        subtitle: '',
        badge: 'Curated For The Modern Connoisseur',
        imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=85',
        ctaText: 'Explore Private Tours',
        ctaLink: '/packages',
        order: nextOrder,
        status: 'Active'
      });
    }

    const ref = this.dialogService.open(BannerFormDialogComponent, {
      width: '95%',
      style: { 'max-width': '620px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        form: this.bannerForm,
        isEditMode: isEdit
      }
    });

    ref?.onClose.subscribe(res => {
      if (res?.save) {
        this.saveBanner();
      }
    });
  }

  previewBanner(banner: HeroBanner): void {
    this.activeBanner.set(banner);
    this.dialogService.open(BannerPreviewDialogComponent, {
      width: '95%',
      style: { 'max-width': '640px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        banner
      }
    });
  }

  deleteBanner(banner: HeroBanner): void {
    this.activeBanner.set(banner);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        title: 'Delete Slide?',
        message: `Are you sure you want to remove "${banner.title}"?`,
        confirmSeverity: 'danger',
        confirmLabel: 'Yes, Delete Slide'
      }
    });

    ref?.onClose.subscribe(res => {
      if (res?.confirmed) {
        this.confirmDelete();
      }
    });
  }

  toggleStatus(banner: HeroBanner): void {
    const newStatus = banner.status === 'Active' ? 'Inactive' : 'Active';
    this.bannerService.updateBanner(banner.id, { status: newStatus }).subscribe({
      next: (updated) => {
        this.banners.update(list => list.map(b => b.id === updated.id ? { ...b, status: newStatus } : b));
        this.messageService.add({
          severity: 'info',
          summary: 'Status Updated',
          detail: `Banner "${banner.title}" is now ${newStatus}.`
        });
      }
    });
  }

  saveBanner(): void {
    if (this.bannerForm.invalid) {
      this.bannerForm.markAllAsTouched();
      return;
    }

    const payload = this.bannerForm.value;
    this.saving.set(true);

    if (this.isEditMode() && this.activeBanner()) {
      this.bannerService.updateBanner(this.activeBanner()!.id, payload).pipe(
        finalize(() => this.saving.set(false))
      ).subscribe({
        next: (updated) => {
          this.banners.update(list =>
            list.map(b => b.id === updated.id ? updated : b).sort((a, b) => a.order - b.order)
          );
          this.messageService.add({
            severity: 'success',
            summary: 'Banner Updated',
            detail: `Hero slider banner "${updated.title}" updated successfully.`
          });
        }
      });
    } else {
      this.bannerService.createBanner(payload).pipe(
        finalize(() => this.saving.set(false))
      ).subscribe({
        next: (created) => {
          this.banners.update(list => [...list, created].sort((a, b) => a.order - b.order));
          this.messageService.add({
            severity: 'success',
            summary: 'Banner Created',
            detail: `New hero slider banner added at position #${created.order}.`
          });
        }
      });
    }
  }

  confirmDelete(): void {
    const banner = this.activeBanner();
    if (!banner) return;

    this.saving.set(true);
    this.bannerService.deleteBanner(banner.id).pipe(
      finalize(() => this.saving.set(false))
    ).subscribe({
      next: () => {
        this.banners.update(list => list.filter(b => b.id !== banner.id));
        this.messageService.add({
          severity: 'info',
          summary: 'Banner Deleted',
          detail: `"${banner.title}" removed from website rotation.`
        });
        this.activeBanner.set(null);
      }
    });
  }
}
