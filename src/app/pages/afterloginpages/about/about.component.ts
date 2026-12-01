import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink, Button],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  milestones = [
    { year: '2014', title: 'The Genesis', desc: 'Founded by aviation and luxury hospitality pioneers to curate bespoke voyages for private collectors.' },
    { year: '2018', title: 'Global Concierge Network', desc: 'Expanded direct local outposts in 35 countries with private helicopter charters and villa portfolios.' },
    { year: '2022', title: 'Heritage Trust Award', desc: 'Recognized for philanthropic preservation of UNESCO heritage sanctuaries and carbon-neutral expeditions.' },
    { year: '2026', title: 'The VoyageCraft Standard', desc: 'Serving over 14,000 discerning travelers worldwide with 99.4% satisfaction and guaranteed escrow safety.' }
  ];
}
