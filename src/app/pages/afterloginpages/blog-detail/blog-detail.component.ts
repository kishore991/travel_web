import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MessageService } from 'primeng/api';

// Services & Models
import { ArticleService } from '../../../core/services/article.service';
import { TravelArticle } from '../../../core/models/article.model';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './blog-detail.component.html',
  styleUrl: './blog-detail.component.scss'
})
export class BlogDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private articleService = inject(ArticleService);
  private messageService = inject(MessageService);

  article = signal<TravelArticle | null>(null);
  relatedArticles = signal<TravelArticle[]>([]);
  loading = signal<boolean>(true);

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idOrSlug = params.get('id');
      if (idOrSlug) {
        this.loadArticle(idOrSlug);
      }
    });
  }

  loadArticle(idOrSlug: string): void {
    this.loading.set(true);
    this.articleService.getArticles().subscribe({
      next: (articles) => {
        const found = articles.find(a => a.id === idOrSlug || a.slug === idOrSlug);
        if (found) {
          this.article.set(found);
          this.relatedArticles.set(
            articles.filter(a => a.id !== found.id && a.category === found.category).slice(0, 3)
          );
          if (this.relatedArticles().length === 0) {
            this.relatedArticles.set(articles.filter(a => a.id !== found.id).slice(0, 3));
          }
        }
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  copyShareLink(): void {
    if (typeof window !== 'undefined') {
      navigator.clipboard?.writeText(window.location.href);
      this.messageService.add({
        severity: 'info',
        summary: 'Link Copied',
        detail: 'Guide link copied to clipboard.'
      });
    }
  }

  formatContent(content: string): { type: 'heading' | 'paragraph'; text: string }[] {
    if (!content) return [];
    const rawBlocks = content.split(/\n{2,}/);
    const result: { type: 'heading' | 'paragraph'; text: string }[] = [];

    for (const block of rawBlocks) {
      const trimmed = block.trim();
      if (!trimmed) continue;

      if (trimmed.startsWith('#')) {
        const lines = trimmed.split('\n');
        const headingLine = lines[0].replace(/^#+\s*/, '').trim();
        if (headingLine) {
          result.push({ type: 'heading', text: headingLine });
        }
        const remaining = lines.slice(1).join('\n').trim();
        if (remaining) {
          result.push({ type: 'paragraph', text: remaining });
        }
      } else {
        result.push({ type: 'paragraph', text: trimmed });
      }
    }
    return result;
  }

  isHeading(paragraph: string): boolean {
    return paragraph.startsWith('### ') || paragraph.startsWith('## ');
  }

  getHeadingText(paragraph: string): string {
    return paragraph.replace(/^#+\s*/, '');
  }
}
