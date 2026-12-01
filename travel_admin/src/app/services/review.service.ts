import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Review } from '../models/review.model';
import { API_URL } from '../core/constants/api-url.const';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private http = inject(HttpClient);
  private apiUrl = API_URL.reviews;

  getReviews(): Observable<Review[]> {
    return this.http.get<Review[]>(this.apiUrl);
  }

  getReviewsByPackage(packageId: string): Observable<Review[]> {
    return this.http.get<Review[]>(this.apiUrl).pipe(
      map(reviews => reviews.filter(r => r.packageId === packageId && r.status === 'Approved'))
    );
  }

  updateReviewStatus(id: string, status: Review['status']): Observable<Review> {
    return this.http.patch<Review>(`${this.apiUrl}/${id}`, { status });
  }

  replyToReview(id: string, adminReply: string): Observable<Review> {
    return this.http.patch<Review>(`${this.apiUrl}/${id}`, { adminReply });
  }
}
