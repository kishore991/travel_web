import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Booking } from '../models/booking.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/bookings`;

  getBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>(this.apiUrl);
  }

  getBookingById(idOrCode: string): Observable<Booking | undefined> {
    return this.http.get<Booking[]>(this.apiUrl).pipe(
      map(list => list.find(b => b.id === idOrCode || b.bookingCode === idOrCode))
    );
  }

  createBooking(booking: Omit<Booking, 'id' | 'bookingCode' | 'createdAt'>): Observable<Booking> {
    const newBooking: Booking = {
      ...booking,
      id: `bk-${Date.now()}`,
      bookingCode: `VYG-${Math.floor(10000 + Math.random() * 90000)}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    return this.http.post<Booking>(this.apiUrl, newBooking);
  }

  updateBooking(id: string, updates: Partial<Booking>): Observable<Booking> {
    return this.http.patch<Booking>(`${this.apiUrl}/${id}`, updates);
  }

  updateBookingStatus(id: string, bookingStatus: Booking['bookingStatus'], paymentStatus?: Booking['paymentStatus']): Observable<Booking> {
    const updates: Partial<Booking> = { bookingStatus };
    if (paymentStatus) {
      updates.paymentStatus = paymentStatus;
    }
    return this.http.patch<Booking>(`${this.apiUrl}/${id}`, updates);
  }

  deleteBooking(id: string): Observable<boolean> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      map(() => true)
    );
  }
}
