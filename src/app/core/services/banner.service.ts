import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { HeroBanner } from '../models/banner.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BannerService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/banners`;

  getBanners(): Observable<HeroBanner[]> {
    return this.http.get<HeroBanner[]>(this.apiUrl).pipe(
      map(banners => banners.filter(b => b.status === 'Active').sort((a, b) => a.order - b.order))
    );
  }

  getBannerById(id: string): Observable<HeroBanner> {
    return this.http.get<HeroBanner>(`${this.apiUrl}/${id}`);
  }
}

