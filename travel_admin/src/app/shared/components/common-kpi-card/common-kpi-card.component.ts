import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-common-kpi-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './common-kpi-card.component.html',
  styleUrl: './common-kpi-card.component.scss'
})
export class CommonKpiCardComponent {
  label = input.required<string>();
  value = input.required<string | number>();
  icon = input<string>('pi pi-chart-bar');
  color = input<string>('teal');
}
