import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { TravelArticle } from '../../../models/article.model';

@Component({
  selector: 'app-article-preview-dialog',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './article-preview-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ArticlePreviewDialogComponent {
  private readonly ref = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);

  readonly article: TravelArticle | null = this.config.data?.article ?? null;

  onClose(): void {
    this.ref.close();
  }
}
