import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PlatformSettings } from '../models/settings.model';
import { API_URL } from '../core/constants/api-url.const';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private http = inject(HttpClient);
  private apiUrl = API_URL.settings;

  getSettings(): Observable<PlatformSettings> {
    return this.http.get<PlatformSettings>(this.apiUrl);
  }

  updateSettings(updates: Partial<PlatformSettings>): Observable<PlatformSettings> {
    const payload = {
      ...updates,
      updatedAt: new Date().toISOString()
    };
    return this.http.patch<PlatformSettings>(this.apiUrl, payload);
  }
}

