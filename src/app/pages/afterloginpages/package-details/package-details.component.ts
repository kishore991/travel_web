import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { PackageService } from '../../../core/services/package.service';
import { ReviewService } from '../../../core/services/review.service';
import { TourPackage } from '../../../core/models/package.model';
import { Review } from '../../../core/models/review.model';

// PrimeNG 21 Imports
import { Button } from 'primeng/button';
import { Rating } from 'primeng/rating';
import { Tag } from 'primeng/tag';
import { ProgressSpinner } from 'primeng/progressspinner';

@Component({
  selector: 'app-package-details',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, Button, Rating, Tag, ProgressSpinner],
  templateUrl: './package-details.component.html',
  styleUrl: './package-details.component.scss'
})
export class PackageDetailsComponent implements OnInit {
  package = signal<TourPackage | undefined>(undefined);
  reviews = signal<Review[]>([]);
  activeImage = signal<string>('');
  loading = signal<boolean>(false);

  constructor(
    private route: ActivatedRoute,
    private packageService: PackageService,
    private reviewService: ReviewService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id') || 'pkg-1';
      this.loading.set(true);
      this.packageService.getPackageById(id).subscribe({
        next: (pkg) => {
          if (pkg) {
            this.package.set(pkg);
            this.activeImage.set(pkg.thumbnail);
          }
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
        }
      });

      this.reviewService.getReviewsByPackage(id).subscribe(revs => {
        this.reviews.set(revs);
      });
    });
  }

  setImage(url: string): void {
    this.activeImage.set(url);
  }
}
