import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Destination } from '../models/destination.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DestinationService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/destinations`;

  getDestinations(): Observable<Destination[]> {
    return this.http.get<Destination[]>(this.apiUrl).pipe(
      map(list => list.filter(d => !d.status || d.status === 'Active'))
    );
  }

  getFeaturedDestinations(): Observable<Destination[]> {
    return this.http.get<Destination[]>(this.apiUrl).pipe(
      map(list => list.filter(d => d.featured && d.status === 'Active'))
    );
  }

  getPopularDestinations(): Observable<Destination[]> {
    return this.http.get<Destination[]>(this.apiUrl).pipe(
      map(list => list.filter(d => d.popular && d.status === 'Active'))
    );
  }

  getDestinationById(id: string): Observable<Destination> {
    return this.http.get<Destination>(`${this.apiUrl}/${id}`);
  }

  createDestination(destination: Omit<Destination, 'id'>): Observable<Destination> {
    const newDest: Destination = {
      ...destination,
      id: `dest-${Date.now()}`,
      gallery: destination.gallery && destination.gallery.length ? destination.gallery : [destination.image],
      rating: destination.rating ?? 4.9,
      reviewCount: destination.reviewCount ?? 12,
      packagesCount: destination.packagesCount ?? 1,
      popular: destination.popular ?? false,
      featured: destination.featured ?? false,
      status: destination.status || 'Active',
      bestTimeToVisit: destination.bestTimeToVisit || 'Year-round',
      weather: destination.weather || '24°C / Pleasant'
    };
    return this.http.post<Destination>(this.apiUrl, newDest);
  }

  addDestination(destination: Omit<Destination, 'id'>): Observable<Destination> {
    return this.createDestination(destination);
  }

  updateDestination(id: string, updates: Partial<Destination>): Observable<Destination> {
    return this.http.patch<Destination>(`${this.apiUrl}/${id}`, updates);
  }

  deleteDestination(id: string): Observable<boolean> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      map(() => true)
    );
  }
}
