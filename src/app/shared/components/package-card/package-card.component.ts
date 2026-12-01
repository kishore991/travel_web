import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TourPackage } from '../../../core/models/package.model';
import { Tag } from 'primeng/tag';
import { Button } from 'primeng/button';
import { Rating } from 'primeng/rating';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-package-card',
  standalone: true,
  imports: [CommonModule, RouterLink, Tag, Button, Rating, FormsModule],
  templateUrl: './package-card.component.html',
  styleUrl: './package-card.component.scss'
})
export class PackageCardComponent {
  package = input.required<TourPackage>();
}
