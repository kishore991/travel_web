/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';


import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';

import { ArticleService } from '../../../services/article.service';
import { TravelArticle } from '../../../models/article.model';
import { CommonTableComponent, TableColumn } from '../../../shared/components/common-table';
import { CommonPageHeaderComponent, CommonKpiCardComponent, CommonSearchComponent } from '../../../shared/components';
import { ArticlePreviewDialogComponent, ConfirmDialogComponent } from '../../../dialogs';

@Component({
  selector: 'app-admin-articles',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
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
  templateUrl: './articles.component.html',
  styleUrl: './articles.component.scss'
})
export class ArticlesComponent implements OnInit {
  articles = signal<TravelArticle[]>([]);
  loading = signal<boolean>(false);
  saving = signal<boolean>(false);
  globalFilter: string = '';

  articleColumns: TableColumn[] = [
    { field: 'coverImage', header: 'Cover Visual', type: 'image', width: '90px', sortable: false },
    { field: 'title', header: 'Article Title', sortable: true },
    { field: 'category', header: 'Category', sortable: true, width: '150px' },
    { field: 'author', header: 'Author', format: (_val: unknown, item?: unknown) => ((item as Record<string, unknown>)?.['author'] as { name?: string })?.name || 'Editorial Team', sortable: true, width: '160px' },
    { field: 'readTime', header: 'Read Time', sortable: false, width: '110px' },
    { field: 'publishedAt', header: 'Published Date', type: 'date', sortable: true, width: '130px' },
    { field: 'status', header: 'Status', type: 'badge', sortable: true, width: '110px', align: 'center' }
  ];

  activeArticle = signal<TravelArticle | null>(null);

  totalArticles = computed(() => this.articles().length);
  publishedCount = computed(() => this.articles().filter(a => a.status === 'Published').length);
  featuredCount = computed(() => this.articles().filter(a => a.featured).length);

  private router = inject(Router);
  private articleService = inject(ArticleService);
  private messageService = inject(MessageService);
  private dialogService = inject(DialogService);

  ngOnInit(): void {
    this.loadArticles();
  }

  loadArticles(): void {
    this.loading.set(true);
    this.articleService.getArticles().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (data) => {
        this.articles.set(data);
        // console.log(data[0]?.title)

     const   title =  this.articles().map(data =>({
          ...data,
          title: data.title || 'data ai',
         
        }));
        console.log(title,'title')
             
      }
    });
  }

  openArticle(type: 'add' | 'edit', article?: TravelArticle, kind: 'guide' | 'blog' = 'guide'): void {
    if (type === 'edit' && article) {
      this.router.navigate(['/admin/blogs/edit', article.id]);
    } else {
      this.router.navigate(['/admin/blogs/create'], { queryParams: { type: kind } });
    }
  }

  previewArticle(article: TravelArticle): void {
    this.activeArticle.set(article);
    this.dialogService.open(ArticlePreviewDialogComponent, {
      width: '95%',
      style: { 'max-width': '640px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        article
      }
    });
  }

  deleteArticle(article: TravelArticle): void {
    this.activeArticle.set(article);
    const ref = this.dialogService.open(ConfirmDialogComponent, {
      width: '95%',
      style: { 'max-width': '460px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: {
        title: 'Delete Travel Guide',
        message: `Are you sure you want to delete "${article.title}"?`,
        confirmSeverity: 'danger',
        confirmLabel: 'Delete'
      }
    });

    ref?.onClose.subscribe((res: { confirmed?: boolean } | undefined) => {
      if (res?.confirmed) {
        this.confirmDelete();
      }
    });
  }

  toggleStatus(article: TravelArticle): void {
    const newStatus = article.status === 'Published' ? 'Draft' : 'Published';
    this.articleService.updateArticle(article.id, { status: newStatus }).subscribe({
      next: (updated) => {
        this.articles.update(list => list.map(a => a.id === updated.id ? { ...a, status: newStatus } : a));
        this.messageService.add({
          severity: 'info',
          summary: 'Status Updated',
          detail: `Guide "${article.title}" is now marked as ${newStatus}.`
        });
      }
    });
  }

  toggleFeatured(article: TravelArticle): void {
    const newFeatured = !article.featured;
    this.articleService.updateArticle(article.id, { featured: newFeatured }).subscribe({
      next: (updated) => {
        this.articles.update(list => list.map(a => a.id === updated.id ? { ...a, featured: newFeatured } : a));
        this.messageService.add({
          severity: 'info',
          summary: 'Featured Toggled',
          detail: `"${article.title}" featured flag set to ${newFeatured}.`
        });
      }
    });
  }

  users = [
    { id: 1, name: 'Kishore', age: 25 },
    { id: 2, name: 'Rahul', age: 28 },
    { id: 3, name: 'Amit', age: 30 }
  ];

 updatedUsers = this.users.map(user =>({
  ...user ,age:user.age+1
  }));

 test =    console.log(this.updatedUsers);



  confirmDelete(): void {
    const article = this.activeArticle();
    if (!article) return;

    this.saving.set(true);
    this.articleService.deleteArticle(article.id).pipe(
      finalize(() => this.saving.set(false))
    ).subscribe({
      next: () => {
        this.articles.update(list => list.filter(a => a.id !== article.id));
        this.messageService.add({
          severity: 'info',
          summary: 'Guide Removed',
          detail: `"${article.title}" removed from travel guides.`
        });
        this.activeArticle.set(null);
      }
    });
  }
}

