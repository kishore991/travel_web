import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { FaqItem } from '../models/faq.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FaqService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/faqs`;

  getFaqs(): Observable<FaqItem[]> {
    return this.http.get<FaqItem[]>(this.apiUrl).pipe(
      map(faqs =>
        faqs
          .filter(f => f.status === 'Active')
          .sort((a, b) => a.order - b.order)
      )
    );
  }

  getPopularFaqs(): Observable<FaqItem[]> {
    return this.getFaqs().pipe(
      map(faqs => faqs.filter(f => f.popular))
    );
  }
}

