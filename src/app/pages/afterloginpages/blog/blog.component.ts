import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

// PrimeNG 21 Imports
import { InputText } from 'primeng/inputtext';
import { Button } from 'primeng/button';
import { MessageService } from 'primeng/api';

// Services & Models
import { ArticleService } from '../../../core/services/article.service';
import { TravelArticle } from '../../../core/models/article.model';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, InputText, Button],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.scss'
})
export class BlogComponent implements OnInit {
  private articleService = inject(ArticleService);
  private messageService = inject(MessageService);

  articles = signal<TravelArticle[]>([]);
  loading = signal<boolean>(true);
  selectedCategory = signal<string>('All');
  searchQuery = signal<string>('');
  gazetteEmail = signal<string>('');
  subscribed = signal<boolean>(false);

  categories = [
    'All',
    'Destination Guides',
    'Curated Itineraries',
    'Concierge Journal',
    'Wildlife & Safari',
    'Culinary Expeditions'
  ];

  featuredArticle = computed(() => {
    const list = this.articles();
    return list.find(a => a.featured) || list[0] || null;
  });

  filteredArticles = computed(() => {
    const list = this.articles();
    const cat = this.selectedCategory();
    const query = this.searchQuery().toLowerCase().trim();

    return list.filter(item => {
      const matchCat = cat === 'All' || item.category === cat;
      const matchQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        (item.tags && item.tags.some(t => t.toLowerCase().includes(query))) ||
        (item.author && item.author.name.toLowerCase().includes(query));
      return matchCat && matchQuery;
    });
  });

  ngOnInit(): void {
    this.articleService.getArticles().subscribe({
      next: (data) => {
        this.articles.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  selectCategory(cat: string): void {
    this.selectedCategory.set(cat);
  }

  clearFilters(): void {
    this.selectedCategory.set('All');
    this.searchQuery.set('');
  }

  onSubscribeGazette(): void {
    const email = this.gazetteEmail().trim();
    if (!email || !email.includes('@')) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Invalid Email',
        detail: 'Please provide a valid email address.'
      });
      return;
    }
    this.subscribed.set(true);
    this.gazetteEmail.set('');
    this.messageService.add({
      severity: 'success',
      summary: 'Subscribed to Gazette',
      detail: 'You are now subscribed to our private travel dispatches!'
    });
  }
}
