import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { HeroBanner } from '../models/banner.model';
import { API_URL } from '../core/constants/api-url.const';

@Injectable({
  providedIn: 'root'
})
export class BannerService {
  private http = inject(HttpClient);
  private apiUrl = API_URL.banners;

  getBanners(): Observable<HeroBanner[]> {
    return this.http.get<HeroBanner[]>(this.apiUrl).pipe(
      map(banners => banners.sort((a, b) => a.order - b.order))
    );
  }

  getActiveBanners(): Observable<HeroBanner[]> {
    return this.http.get<HeroBanner[]>(this.apiUrl).pipe(
      map(banners => banners.filter(b => b.status === 'Active').sort((a, b) => a.order - b.order))
    );
  }

  getBannerById(id: string): Observable<HeroBanner> {
    return this.http.get<HeroBanner>(`${this.apiUrl}/${id}`);
  }

  createBanner(banner: Omit<HeroBanner, 'id'>): Observable<HeroBanner> {
    const newBanner: HeroBanner = {
      ...banner,
      id: `banner-${Date.now()}`,
      status: banner.status || 'Active',
      order: banner.order ?? 1
    };
    return this.http.post<HeroBanner>(this.apiUrl, newBanner);
  }

  updateBanner(id: string, updates: Partial<HeroBanner>): Observable<HeroBanner> {
    return this.http.patch<HeroBanner>(`${this.apiUrl}/${id}`, updates);
  }

  deleteBanner(id: string): Observable<boolean> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      map(() => true)
    );
  }
}

