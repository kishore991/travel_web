import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { FaqItem } from '../models/faq.model';
import { API_URL } from '../core/constants/api-url.const';

@Injectable({
  providedIn: 'root'
})
export class FaqService {
  private http = inject(HttpClient);
  private apiUrl = API_URL.faqs;

  getFaqs(): Observable<FaqItem[]> {
    return this.http.get<FaqItem[]>(this.apiUrl).pipe(
      map(faqs => faqs.sort((a, b) => a.order - b.order))
    );
  }

  getFaqById(id: string): Observable<FaqItem> {
    return this.http.get<FaqItem>(`${this.apiUrl}/${id}`);
  }

  createFaq(faq: Omit<FaqItem, 'id'>): Observable<FaqItem> {
    const newFaq: FaqItem = {
      ...faq,
      id: `faq-${Date.now()}`
    };
    return this.http.post<FaqItem>(this.apiUrl, newFaq);
  }

  updateFaq(id: string, updates: Partial<FaqItem>): Observable<FaqItem> {
    return this.http.patch<FaqItem>(`${this.apiUrl}/${id}`, updates);
  }

  deleteFaq(id: string): Observable<boolean> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      map(() => true)
    );
  }
}

