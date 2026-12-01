import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { PackageCardComponent } from '../../../shared/components/package-card/package-card.component';
import { PackageService } from '../../../core/services/package.service';
import { DestinationService } from '../../../core/services/destination.service';
import { CategoryService } from '../../../core/services/category.service';
import { TourPackage } from '../../../core/models/package.model';
import { Destination } from '../../../core/models/destination.model';

// PrimeNG 21 Imports
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { Slider } from 'primeng/slider';
import { Button } from 'primeng/button';
import { ProgressSpinner } from 'primeng/progressspinner';

@Component({
  selector: 'app-packages',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    PackageCardComponent,
    InputText,
    Select,
    Slider,
    Button,
    ProgressSpinner
  ],
  templateUrl: './packages.component.html',
  styleUrl: './packages.component.scss'
})
export class PackagesComponent implements OnInit {
  allPackages = signal<TourPackage[]>([]);
  filteredPackages = signal<TourPackage[]>([]);
  destinationsList = signal<Destination[]>([]);
  loading = signal<boolean>(false);

  // Filter States
  searchQuery: string = '';
  selectedCategory: string = 'All Categories';
  selectedDestination: string = 'All Destinations';
  maxPrice: number = 5000;
  maxDuration: number = 14;
  sortBy: string = 'featured';

  categoryOptions: { label: string; value: string }[] = [
    { label: 'All Categories', value: 'All Categories' }
  ];

  destinationOptions: { label: string; value: string }[] = [];

  sortOptions = [
    { label: 'Featured First', value: 'featured' },
    { label: 'Price: Low to High', value: 'price-low' },
    { label: 'Price: High to Low', value: 'price-high' },
    { label: 'Highest Rated', value: 'rating' },
    { label: 'Duration: Longest', value: 'duration' }
  ];

  private packageService = inject(PackageService);
  private destinationService = inject(DestinationService);
  private categoryService = inject(CategoryService);
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.categoryService.getCategories().subscribe(categories => {
      this.categoryOptions = [
        { label: 'All Categories', value: 'All Categories' },
        ...categories.map(c => ({ label: c.name, value: c.name }))
      ];
    });

    this.destinationService.getDestinations().subscribe(dests => {
      this.destinationsList.set(dests);
      this.destinationOptions = [
        { label: 'All Destinations', value: 'All Destinations' },
        ...dests.map(d => ({ label: `${d.name} (${d.country})`, value: d.id }))
      ];
    });

    this.loading.set(true);
    this.packageService.getPackages().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (pkgs) => {
        this.allPackages.set(pkgs);

        this.route.queryParams.subscribe(params => {
          if (params['destination']) {
            this.selectedDestination = params['destination'];
          }
          if (params['category']) {
            this.selectedCategory = params['category'];
          }
          if (params['search']) {
            this.searchQuery = params['search'];
          }
          this.applyFilters();
        });
      }
    });
  }

  applyFilters(): void {
    let result = this.allPackages();

    if (this.searchQuery && this.searchQuery.trim() !== '') {
      const q = this.searchQuery.toLowerCase().trim();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.destinationName.toLowerCase().includes(q) ||
        p.country.toLowerCase().includes(q)
      );
    }

    if (this.selectedCategory !== 'All Categories') {
      result = result.filter(p => p.category === this.selectedCategory);
    }

    if (this.selectedDestination !== 'All Destinations') {
      result = result.filter(p => p.destinationId === this.selectedDestination);
    }

    result = result.filter(p => p.price <= this.maxPrice);
    result = result.filter(p => p.durationDays <= this.maxDuration);

    switch (this.sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'duration':
        result.sort((a, b) => b.durationDays - a.durationDays);
        break;
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    this.filteredPackages.set(result);
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedCategory = 'All Categories';
    this.selectedDestination = 'All Destinations';
    this.maxPrice = 5000;
    this.maxDuration = 14;
    this.sortBy = 'featured';
    this.applyFilters();
  }
}
