import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

// PrimeNG 21 Imports
import { InputText } from 'primeng/inputtext';

// Services & Models
import { FaqService } from '../../../core/services/faq.service';
import { FaqItem } from '../../../core/models/faq.model';

@Component({
  selector: 'app-faqs',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, InputText],
  templateUrl: './faqs.component.html',
  styleUrl: './faqs.component.scss'
})
export class FaqsComponent implements OnInit {
  private faqService = inject(FaqService);

  faqs = signal<FaqItem[]>([]);
  loading = signal<boolean>(true);
  selectedCategory = signal<string>('All');
  searchQuery = signal<string>('');
  openFaqIds = signal<Set<string>>(new Set());

  categories = [
    'All',
    'Travel Insurance',
    'VIP Visas & Passports',
    'Booking Rules & Cancellation',
    'Payment Policies & Currency',
    'Custom Charter Protocols'
  ];

  filteredFaqs = computed(() => {
    const list = this.faqs();
    const cat = this.selectedCategory();
    const query = this.searchQuery().toLowerCase().trim();

    return list.filter(item => {
      const matchCat = cat === 'All' || item.category === cat;
      const matchQuery =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchCat && matchQuery;
    });
  });

  ngOnInit(): void {
    this.faqService.getFaqs().subscribe({
      next: (data) => {
        this.faqs.set(data);
        if (data.length > 0) {
          // Open the first question by default
          this.openFaqIds.set(new Set([data[0].id]));
        }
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

  isOpen(id: string): boolean {
    return this.openFaqIds().has(id);
  }

  toggleFaq(id: string): void {
    const current = new Set(this.openFaqIds());
    if (current.has(id)) {
      current.delete(id);
    } else {
      current.add(id);
    }
    this.openFaqIds.set(current);
  }
}

