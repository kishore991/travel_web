import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { DestinationCardComponent } from '../../../shared/components/destination-card/destination-card.component';
import { DestinationService } from '../../../core/services/destination.service';
import { CategoryService } from '../../../core/services/category.service';
import { Destination } from '../../../core/models/destination.model';

// PrimeNG 21 Imports
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { Button } from 'primeng/button';
import { ProgressSpinner } from 'primeng/progressspinner';

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DestinationCardComponent,
    InputText,
    Select,
    Button,
    ProgressSpinner
  ],
  templateUrl: './destinations.component.html',
  styleUrl: './destinations.component.scss'
})
export class DestinationsComponent implements OnInit {
  destinations = signal<Destination[]>([]);
  filteredDestinations = signal<Destination[]>([]);
  loading = signal<boolean>(false);

  searchQuery: string = '';
  selectedCategory: string = 'All Categories';
  selectedRegion: string = 'All Regions';

  categoryOptions = [
    { label: 'All Categories', value: 'All Categories' },
    { label: 'Beach & Island', value: 'Beach' },
    { label: 'Mountain & Alpine', value: 'Mountain' },
    { label: 'Cultural & Historic', value: 'Cultural' },
    { label: 'Wildlife Safari', value: 'Adventure' },
    { label: 'Ultra Luxury', value: 'Luxury' }
  ];

  regionOptions = [
    { label: 'All Regions', value: 'All Regions' },
    { label: 'Europe', value: 'Europe' },
    { label: 'Asia-Pacific', value: 'Asia' },
    { label: 'Americas', value: 'Americas' },
    { label: 'Africa', value: 'Africa' }
  ];

  private destinationService = inject(DestinationService);
  private categoryService = inject(CategoryService);
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.loadDestinations();
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe(cats => {
      if (cats && cats.length) {
        this.categoryOptions = [
          { label: 'All Categories', value: 'All Categories' },
          ...cats.filter(c => c.active).map(c => ({
            label: c.name,
            value: c.name
          }))
        ];
      }
    });
  }

  loadDestinations(): void {
    this.loading.set(true);
    this.destinationService.getDestinations().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (data) => {
        this.destinations.set(data);
        
        // Read URL query parameters (if navigated from home search)
        this.route.queryParams.subscribe(params => {
          if (params['search']) {
            this.searchQuery = params['search'];
          }
          if (params['category']) {
            this.selectedCategory = params['category'];
          }
          if (params['region']) {
            this.selectedRegion = params['region'];
          }
          this.applyFilters();
        });
      }
    });
  }

  applyFilters(): void {
    let result = this.destinations();

    if (this.searchQuery && this.searchQuery.trim() !== '') {
      const q = this.searchQuery.toLowerCase().trim();
      result = result.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q)
      );
    }

    if (this.selectedCategory !== 'All Categories') {
      result = result.filter(d => d.category === this.selectedCategory);
    }

    if (this.selectedRegion !== 'All Regions') {
      result = result.filter(d => d.region === this.selectedRegion);
    }

    this.filteredDestinations.set(result);
  }

  setCategory(cat: string): void {
    this.selectedCategory = cat;
    this.applyFilters();
  }

  setRegion(region: string): void {
    this.selectedRegion = region;
    this.applyFilters();
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedCategory = 'All Categories';
    this.selectedRegion = 'All Regions';
    this.filteredDestinations.set(this.destinations());
  }
}
