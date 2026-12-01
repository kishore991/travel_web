import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface TestimonialItem {
  id?: string;
  name?: string;
  customer?: string;
  role?: string;
  category?: string;
  avatar?: string;
  destination?: string;
  location?: string;
  comment?: string;
  rating?: number;
  status?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TestimonialService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/testimonials`;

  getTestimonials(): Observable<TestimonialItem[]> {
    return this.http.get<TestimonialItem[]>(this.apiUrl);
  }
}

