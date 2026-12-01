import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AdminUserRecord } from '../models/admin-user.model';
import { API_URL } from '../core/constants/api-url.const';

@Injectable({
  providedIn: 'root'
})
export class AdminUserService {
  private http = inject(HttpClient);
  private apiUrl = API_URL.adminUsers;

  getAdminUsers(): Observable<AdminUserRecord[]> {
    return this.http.get<AdminUserRecord[]>(this.apiUrl);
  }

  getAdminUserById(id: string): Observable<AdminUserRecord> {
    return this.http.get<AdminUserRecord>(`${this.apiUrl}/${id}`);
  }

  createAdminUser(user: Omit<AdminUserRecord, 'id' | 'createdAt'>): Observable<AdminUserRecord> {
    const newUser: AdminUserRecord = {
      ...user,
      id: `usr-${Date.now()}`,
      status: user.status || 'Active',
      lastLogin: 'Never logged in',
      createdAt: new Date().toISOString().split('T')[0],
      avatar: user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    };
    return this.http.post<AdminUserRecord>(this.apiUrl, newUser);
  }

  updateAdminUser(id: string, updates: Partial<AdminUserRecord>): Observable<AdminUserRecord> {
    return this.http.patch<AdminUserRecord>(`${this.apiUrl}/${id}`, updates);
  }

  deleteAdminUser(id: string): Observable<boolean> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      map(() => true)
    );
  }
}

