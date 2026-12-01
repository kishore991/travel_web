import { Component, OnInit, signal, inject } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { InputTextModule } from 'primeng/inputtext';
import { MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';
import { ReviewService } from '../../../services/review.service';
import { Review } from '../../../models/review.model';
import { CommonTableComponent, TableColumnDirective, TableCaptionDirective, TableColumn, CommonSearchComponent } from '../../../shared/components';
import { ReviewReplyDialogComponent } from '../../../dialogs';

@Component({
  selector: 'app-admin-reviews',
  standalone: true,
  imports: [
    FormsModule,
    TableModule,
    ButtonModule,
    TagModule,
    InputTextModule,
    ToastModule,
    CommonTableComponent,
    TableColumnDirective,
    TableCaptionDirective,
    CommonSearchComponent
  ],
  templateUrl: './reviews.component.html',
  styleUrl: './reviews.component.scss'
})
export class ReviewsComponent implements OnInit {
  reviews = signal<Review[]>([]);
  globalFilter: string = '';

  reviewColumns: TableColumn[] = [
    { field: 'traveler', header: 'Traveler' },
    { field: 'packageTitle', header: 'Expedition' },
    { field: 'rating', header: 'Rating' },
    { field: 'reviewDetails', header: 'Review Details' },
    { field: 'status', header: 'Status' },
    { field: 'date', header: 'Date' }
  ];

  activeReview = signal<Review | null>(null);
  replyText: string = '';

  private readonly reviewService = inject(ReviewService);
  private readonly messageService = inject(MessageService);
  private readonly dialogService = inject(DialogService);

  ngOnInit(): void {
    this.loadReviews();
  }

  loadReviews(): void {
    this.reviewService.getReviews().subscribe(data => this.reviews.set(data));
  }

  approve(r: Review): void {
    this.reviewService.updateReviewStatus(r.id, 'Approved').subscribe(() => {
      this.messageService.add({ severity: 'success', summary: 'Approved', detail: `Review by ${r.customerName} approved.` });
      this.loadReviews();
    });
  }

  flag(r: Review): void {
    this.reviewService.updateReviewStatus(r.id, 'Flagged').subscribe(() => {
      this.messageService.add({ severity: 'warn', summary: 'Flagged', detail: `Review by ${r.customerName} flagged.` });
      this.loadReviews();
    });
  }

  openReply(r: Review): void {
    this.activeReview.set(r);
    this.replyText = r.adminReply || 'Thank you for traveling with VoyageCraft! We look forward to guiding your next expedition.';

    const ref = this.dialogService.open(ReviewReplyDialogComponent, {
      width: '95%',
      style: { 'max-width': '560px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        review: r,
        replyText: this.replyText
      }
    });

    ref?.onClose.subscribe(res => {
      if (res?.save) {
        this.replyText = res.replyText;
        this.saveReply();
      }
    });
  }

  saveReply(): void {
    const r = this.activeReview();
    if (!r) return;

    this.reviewService.replyToReview(r.id, this.replyText).subscribe(() => {
      this.messageService.add({ severity: 'success', summary: 'Reply Saved', detail: 'Official concierge response published.' });
      this.loadReviews();
    });
  }
}
