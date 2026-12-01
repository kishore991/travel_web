import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TourPackage } from '../models/package.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PackageService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/packages`;

  getPackages(): Observable<TourPackage[]> {
    return this.http.get<TourPackage[]>(this.apiUrl).pipe(
      map(pkgs => pkgs.filter(p => !p.status || p.status === 'Active'))
    );
  }

  getAllPackages(): Observable<TourPackage[]> {
    return this.http.get<TourPackage[]>(this.apiUrl);
  }

  getFeaturedPackages(): Observable<TourPackage[]> {
    return this.http.get<TourPackage[]>(this.apiUrl).pipe(
      map(pkgs => pkgs.filter(p => p.featured && p.status === 'Active'))
    );
  }

  getBestSellerPackages(): Observable<TourPackage[]> {
    return this.http.get<TourPackage[]>(this.apiUrl).pipe(
      map(pkgs => pkgs.filter(p => p.bestSeller && p.status === 'Active'))
    );
  }

  getPackageById(id: string): Observable<TourPackage> {
    return this.http.get<TourPackage>(`${this.apiUrl}/${id}`);
  }

  getPackagesByDestination(destinationId: string): Observable<TourPackage[]> {
    return this.http.get<TourPackage[]>(this.apiUrl).pipe(
      map(pkgs => pkgs.filter(p => p.destinationId === destinationId && p.status === 'Active'))
    );
  }

  createPackage(pkg: Omit<TourPackage, 'id'>): Observable<TourPackage> {
    const newPkg: TourPackage = {
      ...pkg,
      id: `pkg-${Date.now()}`,
      rating: pkg.rating ?? 4.9,
      reviewsCount: pkg.reviewsCount ?? 15,
      status: pkg.status || 'Active',
      featured: pkg.featured ?? false,
      bestSeller: pkg.bestSeller ?? false,
      gallery: pkg.gallery && pkg.gallery.length ? pkg.gallery : [pkg.thumbnail],
      included: pkg.included && pkg.included.length ? pkg.included : [
        '5-Star Luxury Sanctuary Suite',
        'Private Chauffeur Airport Transfers',
        'Daily Curated Breakfast & Dinners',
        'Dedicated VIP Host & Concierge'
      ],
      excluded: pkg.excluded && pkg.excluded.length ? pkg.excluded : [
        'International Flight Tickets',
        'Personal Expenses',
        'Travel Insurance'
      ],
      itinerary: pkg.itinerary && pkg.itinerary.length ? pkg.itinerary : [
        {
          day: 1,
          title: 'VIP Arrival & Sunset Welcome',
          description: 'Private chauffeur transfer to resort, chilled champagne check-in, and bespoke dinner.',
          meals: ['Dinner'],
          hotel: 'Luxury Sanctuary'
        },
        {
          day: 2,
          title: 'Curated Heritage & Scenic Excursion',
          description: 'Full-day private guided exploration of secret landmarks followed by gourmet dining.',
          meals: ['Breakfast', 'Lunch'],
          hotel: 'Luxury Sanctuary'
        }
      ],
      startDates: pkg.startDates && pkg.startDates.length ? pkg.startDates : ['2026-06-15', '2026-07-20', '2026-09-10']
    };
    return this.http.post<TourPackage>(this.apiUrl, newPkg);
  }

  addPackage(pkg: Omit<TourPackage, 'id'>): Observable<TourPackage> {
    return this.createPackage(pkg);
  }

  updatePackage(id: string, updates: Partial<TourPackage>): Observable<TourPackage> {
    return this.http.patch<TourPackage>(`${this.apiUrl}/${id}`, updates);
  }

  deletePackage(id: string): Observable<boolean> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      map(() => true)
    );
  }
}
