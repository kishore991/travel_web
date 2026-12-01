import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-no-data-found',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="no-data-wrapper text-center py-6 px-4">
      <div class="empty-icon-circle w-4rem h-4rem border-round-circle surface-100 flex align-items-center justify-content-center mx-auto mb-3 text-400">
        <i [class]="icon() + ' text-2xl'"></i>
      </div>
      <h3 class="text-base font-bold text-900 mb-1 m-0">{{ title() }}</h3>
      <p class="text-xs text-500 m-0 line-height-3 max-w-24rem mx-auto">{{ message() }}</p>
    </div>
  `,
  styles: [`
    .no-data-wrapper {
      min-height: 180px;
    }
  `]
})
export class NoDataFoundComponent {
  icon = input<string>('pi pi-inbox');
  title = input<string>('No Data Found');
  message = input<string>('There are no records to display at this moment.');
}
