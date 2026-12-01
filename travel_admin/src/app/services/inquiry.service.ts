import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL, buildItemUrl } from '../core/constants/api-url.const';

export interface InquiryItem {
  id: string;
  name: string;
  customer: string;
  category: string;
  date: string;
  status: string;
  email?: string;
  message?: string;
  reply?: string;
}

@Injectable({
  providedIn: 'root'
})
export class InquiryService {
  private http = inject(HttpClient);
  private apiUrl = API_URL.inquiries;

  getInquiries(): Observable<InquiryItem[]> {
    return this.http.get<InquiryItem[]>(this.apiUrl);
  }

  getInquiryById(id: string): Observable<InquiryItem> {
    return this.http.get<InquiryItem>(buildItemUrl('inquiries', id));
  }

  updateStatus(id: string, status: string): Observable<InquiryItem> {
    return this.http.patch<InquiryItem>(buildItemUrl('inquiries', id), { status });
  }

  sendReply(id: string, replyText: string, status: string): Observable<InquiryItem> {
    return this.http.patch<InquiryItem>(buildItemUrl('inquiries', id), {
      reply: replyText,
      status,
      repliedAt: new Date().toISOString()
    });
  }

  deleteInquiry(id: string): Observable<void> {
    return this.http.delete<void>(buildItemUrl('inquiries', id));
  }
}
