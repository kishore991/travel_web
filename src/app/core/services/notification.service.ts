import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SystemNotification } from '../models/notification.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/notifications`;

  getNotifications(): Observable<SystemNotification[]> {
    return this.http.get<SystemNotification[]>(this.apiUrl);
  }

  getActiveAlerts(): Observable<SystemNotification[]> {
    return this.http.get<SystemNotification[]>(`${this.apiUrl}?status=Active`);
  }
}

