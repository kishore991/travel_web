import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface CustomerInquiry {
  id?: string;
  name: string;
  customer: string;
  email: string;
  phone?: string;
  category: string;
  message: string;
  date?: string;
  status?: string;
}

@Injectable({
  providedIn: 'root'
})
export class InquiryService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/inquiries`;

  getInquiries(): Observable<CustomerInquiry[]> {
    return this.http.get<CustomerInquiry[]>(this.apiUrl);
  }

  createInquiry(inquiry: CustomerInquiry): Observable<CustomerInquiry> {
    const payload: CustomerInquiry = {
      ...inquiry,
      id: `INQ-${Date.now()}`,
      date: 'Just now',
      status: 'Pending'
    };
    return this.http.post<CustomerInquiry>(this.apiUrl, payload);
  }
}

