import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { BookingRequestItem } from '../models/booking-request.model';
import { API_URL, buildItemUrl } from '../core/constants/api-url.const';

@Injectable({
  providedIn: 'root'
})
export class BookingRequestService {
  private http = inject(HttpClient);
  private apiUrl = API_URL.bookingRequests;

  getBookingRequests(): Observable<BookingRequestItem[]> {
    return this.http.get<BookingRequestItem[]>(this.apiUrl);
  }

  getBookingRequestById(id: string): Observable<BookingRequestItem> {
    return this.http.get<BookingRequestItem>(buildItemUrl('bookingRequests', id));
  }

  updateStatus(id: string, status: string): Observable<BookingRequestItem> {
    return this.http.patch<BookingRequestItem>(buildItemUrl('bookingRequests', id), { status });
  }

  addBookingRequest(item: Partial<BookingRequestItem>): Observable<BookingRequestItem> {
    const newItem: BookingRequestItem = {
      id: `REQ-${Math.floor(1000 + Math.random() * 9000)}`,
      customer: item.customer || 'VIP Traveler',
      name: item.name || 'Custom Expedition',
      amount: item.amount || 15000,
      date: item.date || new Date().toISOString().split('T')[0],
      status: item.status || 'Pending',
      ...item
    };
    return this.http.post<BookingRequestItem>(this.apiUrl, newItem);
  }

  updateBookingRequest(id: string, updates: Partial<BookingRequestItem>): Observable<BookingRequestItem> {
    return this.http.patch<BookingRequestItem>(buildItemUrl('bookingRequests', id), updates);
  }

  deleteBookingRequest(id: string): Observable<boolean> {
    return this.http.delete<void>(buildItemUrl('bookingRequests', id)).pipe(
      map(() => true)
    );
  }
}
