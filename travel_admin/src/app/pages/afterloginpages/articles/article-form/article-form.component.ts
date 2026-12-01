import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { MessageService } from 'primeng/api';

import { CommonPageHeaderComponent } from '../../../../shared/components';
import { ArticleService } from '../../../../services/article.service';
import { TravelArticle } from '../../../../models/article.model';
import { generateSlug, ensureSlug } from '../../../../core/utils';

@Component({
  selector: 'app-article-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    CommonPageHeaderComponent
  ],
  templateUrl: './article-form.component.html',
  styleUrl: './article-form.component.scss'
})
export class ArticleFormComponent implements OnInit {
  // publishedAt  = new Date().toISOString().split('T')[0]
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private articleService = inject(ArticleService);
  private messageService = inject(MessageService);

  isEditMode = signal<boolean>(false);
  articleId = signal<string | null>(null);
  pageType = signal<'guide' | 'blog'>('guide');
  loading = signal<boolean>(false);
  saving = signal<boolean>(false);

  categoryOptions = [
    { label: 'Destination Guides', value: 'Destination Guides' },
    { label: 'Concierge Journal', value: 'Concierge Journal' },
    { label: 'Curated Itineraries', value: 'Curated Itineraries' },
    { label: 'Wildlife & Safari', value: 'Wildlife & Safari' },
    { label: 'Culinary Expeditions', value: 'Culinary Expeditions' }
  ];

  statusOptions = [
    { label: 'Published', value: 'Published' },
    { label: 'Draft', value: 'Draft' }
  ];

  articleForm: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(150)]],
    slug: [''],
    category: ['Destination Guides', Validators.required],
    summary: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(500)]],
    content: ['', [Validators.required, Validators.minLength(50), Validators.maxLength(20000)]],
    coverImage: ['https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1600&q=85', Validators.required],
    readTime: ['6 min read', [Validators.required, Validators.minLength(3), Validators.maxLength(30)]],
    authorName: ['Helena Vane', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
    authorRole: ['Mediterranean Concierge Lead', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    authorAvatar: ['https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'],
    tagsText: ['Luxury, Itinerary, Guide', [Validators.maxLength(200)]],
    featured: [false],
    status: ['Published', Validators.required]
  });

  headerTitle = computed(() => {
    if (this.isEditMode()) {
      return this.pageType() === 'blog' ? 'Edit Blog Post' : 'Edit Luxury Travel Guide';
    }
    return this.pageType() === 'blog' ? 'Create New Blog' : 'Publish New Luxury Travel Guide';
  });

  headerSubtitle = computed(() => {
    if (this.pageType() === 'blog') {
      return 'Draft and publish engaging travel articles, personal reflections, and insider tips';
    }
    return 'Curate destination itineraries, concierge highlights, and bespoke luxury travel guides';
  });

  headerBreadcrumb = computed(() => {
    const section = this.pageType() === 'blog' ? 'Blog' : 'Travel Guides';
    const action = this.isEditMode() ? 'Edit' : 'Create';
    return `Content Management / ${section} / ${action}`;
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    const typeParam = this.route.snapshot.queryParamMap.get('type');

    if (typeParam === 'blog') {
      this.pageType.set('blog');
      this.articleForm.patchValue({ category: 'Concierge Journal' });
    }

    if (id) {
      this.isEditMode.set(true);
      this.articleId.set(id);
      this.loadExistingArticle(id);
    } else {
      this.articleForm.get('title')?.valueChanges.subscribe(title => {
        if (!this.isEditMode() && title) {
          const slug = generateSlug(title);
          this.articleForm.patchValue({ slug }, { emitEvent: false });
        }
      });
    }
  }

  loadExistingArticle(id: string): void {
    this.loading.set(true);
    this.articleService.getArticleById(id).pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (article: TravelArticle) => {
         console.log('1. Raw API Response:', article);
        if (article.category === 'Concierge Journal') {
          this.pageType.set('blog');
        }

        this.articleForm.patchValue({
          title: article.title,
          slug: article.slug,
          category: article.category,
          summary: article.summary,
          content: article.content,
          coverImage: article.coverImage,
          readTime: article.readTime,
          authorName: article.author?.name || '',
          authorRole: article.author?.role || '',
          authorAvatar: article.author?.avatar || '',
          tagsText: (article.tags || []).join(', '),
          featured: article.featured,
          status: article.status
        });
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to load article details.'
        });
        this.router.navigate(['/admin/blogs']);
      }
    });
  }

  isInvalid(controlName: string): boolean {
    const ctrl = this.articleForm.get(controlName);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  hasError(controlName: string, errorName: string): boolean {
    const ctrl = this.articleForm.get(controlName);
    return !!(ctrl && ctrl.hasError(errorName) && (ctrl.dirty || ctrl.touched));
  }

  onSubmit(): void {
    if (this.articleForm.invalid) {
      this.articleForm.markAllAsTouched();
      return;
    }

    const val = this.articleForm.value;
    const tags = (val.tagsText || '')
      .split(',')
      .map((t: string) => t.trim())
      .filter((t: string) => t.length > 0);

    const payload = {
      title: val.title,
      slug: ensureSlug(val.slug, val.title),
      category: val.category,
      summary: val.summary,
      content: val.content,
      coverImage: val.coverImage,
      readTime: val.readTime,
      author: {
        name: val.authorName,
        role: val.authorRole,
        avatar: val.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
      },
      tags,
      featured: !!val.featured,
      status: val.status as 'Published' | 'Draft',
      publishedAt: new Date().toISOString().split('T')[0]
    };

    this.saving.set(true);

    if (this.isEditMode() && this.articleId()) {
      this.articleService.updateArticle(this.articleId()!, payload).pipe(
        finalize(() => this.saving.set(false))
      ).subscribe({
        next: (updated) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Updated Successfully',
            detail: `"${updated.title}" has been updated.`
          });
          this.router.navigate(['/admin/blogs']);
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Update Failed',
            detail: 'Failed to save changes.'
          });
        }
      });
    } else {
      this.articleService.createArticle(payload).pipe(
        finalize(() => this.saving.set(false))
      ).subscribe({
        next: (created) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Published Successfully',
            detail: `"${created.title}" has been created.`
          });
          this.router.navigate(['/admin/blogs']);
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Creation Failed',
            detail: 'Failed to publish new article.'
          });
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/admin/blogs']);
  }
}
