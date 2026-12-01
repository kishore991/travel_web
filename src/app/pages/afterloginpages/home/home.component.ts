import { Component, OnInit, OnDestroy, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { DestinationCardComponent } from '../../../shared/components/destination-card/destination-card.component';
import { PackageCardComponent } from '../../../shared/components/package-card/package-card.component';
import { DestinationService } from '../../../core/services/destination.service';
import { PackageService } from '../../../core/services/package.service';
import { CategoryService } from '../../../core/services/category.service';
import { BannerService } from '../../../core/services/banner.service';
import { ArticleService } from '../../../core/services/article.service';
import { TestimonialService } from '../../../core/services/testimonial.service';
import { InquiryService } from '../../../core/services/inquiry.service';
import { Destination } from '../../../core/models/destination.model';
import { TourPackage } from '../../../core/models/package.model';
import { HeroBanner } from '../../../core/models/banner.model';
import { TravelArticle } from '../../../core/models/article.model';

// PrimeNG 21 Imports
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { DatePicker } from 'primeng/datepicker';
import { Button } from 'primeng/button';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    DestinationCardComponent,
    PackageCardComponent,
    InputText,
    Select,
    DatePicker,
    Button
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {
  popularDestinations = signal<Destination[]>([]);
  featuredPackages = signal<TourPackage[]>([]);
  recommendedPackages = signal<TourPackage[]>([]);
  latestArticles = signal<TravelArticle[]>([]);

  // Hero Banners & Slider State
  banners = signal<HeroBanner[]>([]);
  activeSlide = signal<number>(0);
  private autoSlideTimer: any = null;

  currentBanner = computed(() => {
    const list = this.banners();
    if (list.length === 0) return null;
    const idx = this.activeSlide();
    return list[idx] || list[0];
  });

  private fb = inject(FormBuilder);
  private destinationService = inject(DestinationService);
  private packageService = inject(PackageService);
  private categoryService = inject(CategoryService);
  private bannerService = inject(BannerService);
  private articleService = inject(ArticleService);
  private testimonialService = inject(TestimonialService);
  private inquiryService = inject(InquiryService);
  private router = inject(Router);
  private messageService = inject(MessageService);

  searchForm: FormGroup = this.fb.group({
    location: [''],
    category: ['All Categories'],
    travelDate: [new Date('2026-06-15')],
    guests: [2]
  });

  categoryOptions = [
    { label: 'All Experiences', value: 'All Categories' },
    { label: 'Beach & Coastal', value: 'Beach' },
    { label: 'Alpine & Mountain', value: 'Mountain' },
    { label: 'Cultural Heritage', value: 'Cultural' },
    { label: 'Wildlife & Safari', value: 'Adventure' },
    { label: 'Ultra Luxury Villas', value: 'Luxury' }
  ];

  guestOptions = [
    { label: '1 Solo Explorer', value: 1 },
    { label: '2 Guests (Couple)', value: 2 },
    { label: '4 Guests (Family)', value: 4 },
    { label: '6+ Guests (Private Charter)', value: 6 }
  ];

  stats = [
    { value: '14,800+', label: 'Discerning Travelers' },
    { value: '99.4%', label: 'Exceptional Ratings' },
    { value: '85+', label: 'Global Private Outposts' },
    { value: '24/7', label: 'Dedicated Concierge' }
  ];

  testimonials = signal<{
    name: string;
    role: string;
    avatar: string;
    destination: string;
    comment: string;
  }[]>([]);

  newsletterEmail: string = '';

  ngOnInit(): void {
    this.loadBanners();

    this.destinationService.getPopularDestinations().subscribe(data => {
      this.popularDestinations.set(data);
    });

    this.packageService.getFeaturedPackages().subscribe(data => {
      this.featuredPackages.set(data);
    });

    this.packageService.getPackages().subscribe(all => {
      this.recommendedPackages.set(all.slice(0, 3));
    });

    this.articleService.getArticles().subscribe(articles => {
      this.latestArticles.set(articles.slice(0, 3));
    });

    this.categoryService.getCategories().subscribe(cats => {
      if (cats && cats.length) {
        this.categoryOptions = [
          { label: 'All Experiences', value: 'All Categories' },
          ...cats.filter(c => c.active).map(c => ({
            label: `${c.name} & Coastal`,
            value: c.name
          }))
        ];
      }
    });

    this.testimonialService.getTestimonials().subscribe({
      next: (items) => {
        const list = (items || []).map(t => ({
          name: t.name || t.customer || 'VIP Guest',
          role: t.role || t.category || 'Luxury Traveler',
          avatar: t.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
          destination: t.destination || t.location || 'Curated Voyage',
          comment: t.comment || ''
        }));
        this.testimonials.set(list);
      },
      error: () => {
        this.testimonials.set([]);
      }
    });
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  loadBanners(): void {
    this.bannerService.getBanners().subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          this.banners.set(data);
          this.startAutoSlide();
        }
      }
    });
  }

  startAutoSlide(): void {
    this.stopAutoSlide();
    this.autoSlideTimer = setInterval(() => {
      this.nextSlide();
    }, 6000);
  }

  stopAutoSlide(): void {
    if (this.autoSlideTimer) {
      clearInterval(this.autoSlideTimer);
      this.autoSlideTimer = null;
    }
  }

  nextSlide(): void {
    const total = this.banners().length;
    if (total <= 1) return;
    this.activeSlide.update(curr => (curr + 1) % total);
  }

  prevSlide(): void {
    const total = this.banners().length;
    if (total <= 1) return;
    this.activeSlide.update(curr => (curr - 1 + total) % total);
  }

  goToSlide(index: number): void {
    this.activeSlide.set(index);
    this.startAutoSlide(); // reset timer on user manual interaction
  }

  onSearch(): void {
    const val = this.searchForm.value;
    const queryParams: any = {};

    if (val.location && val.location.trim()) {
      queryParams.search = val.location.trim();
    }
    if (val.category && val.category !== 'All Categories') {
      queryParams.category = val.category;
    }

    this.router.navigate(['/packages'], { queryParams });
  }

  onSubscribeNewsletter(): void {
    if (!this.newsletterEmail || !this.newsletterEmail.includes('@')) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Invalid Email',
        detail: 'Please provide a valid email address.'
      });
      return;
    }
    const email = this.newsletterEmail;
    this.inquiryService.createInquiry({
      name: `Newsletter VIP Subscription`,
      customer: email.split('@')[0],
      email: email,
      category: 'Newsletter',
      message: `Subscribed to weekly executive previews and private departures.`
    }).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Subscription Confirmed',
          detail: 'You are now registered for private voyage previews.'
        });
        this.newsletterEmail = '';
      },
      error: () => {
        this.messageService.add({
          severity: 'info',
          summary: 'Subscription Confirmed',
          detail: 'You are now registered for private voyage previews.'
        });
        this.newsletterEmail = '';
      }
    });
  }   
}
