import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { SystemNotification, CreateNotificationDto } from '../models/notification.model';
import { API_URL } from '../core/constants/api-url.const';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private http = inject(HttpClient);
  private apiUrl = API_URL.notifications;

  // Reactive state shared across Header Panel and Admin Page
  notifications = signal<SystemNotification[]>([]);
  unreadCount = signal<number>(0);
  loading = signal<boolean>(false);

  loadNotifications(): Observable<SystemNotification[]> {
    this.loading.set(true);
    return this.http.get<SystemNotification[]>(this.apiUrl).pipe(
      tap({
        next: (items) => {
          this.notifications.set(items);
          this.unreadCount.set(items.filter(n => n.unread).length);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
        }
      })
    );
  }

  getNotificationById(id: string): Observable<SystemNotification> {
    return this.http.get<SystemNotification>(`${this.apiUrl}/${id}`);
  }

  createNotification(dto: CreateNotificationDto): Observable<SystemNotification> {
    const typeIconMap: Record<string, { icon: string; color: string }> = {
      payment: { icon: 'pi pi-wallet', color: 'green' },
      alert: { icon: 'pi pi-send', color: 'blue' },
      vip: { icon: 'pi pi-compass', color: 'teal' },
      booking: { icon: 'pi pi-calendar-check', color: 'teal' }
    };

    const resolvedMeta = typeIconMap[dto.type] || { icon: 'pi pi-bell', color: 'blue' };

    const newNotification: SystemNotification = {
      id: `notif-${Date.now()}`,
      title: dto.title,
      category: dto.category || 'Operational Update',
      type: dto.type || 'alert',
      description: dto.description,
      date: 'Just now',
      timestamp: new Date().toISOString(),
      status: dto.status || 'Active',
      unread: true,
      severity: dto.severity || 'Normal',
      icon: dto.icon || resolvedMeta.icon,
      color: dto.color || resolvedMeta.color,
      target: dto.target || 'All Operations'
    };

    return this.http.post<SystemNotification>(this.apiUrl, newNotification).pipe(
      tap((created) => {
        this.notifications.update(list => [created, ...list]);
        this.unreadCount.update(c => c + 1);
      })
    );
  }

  updateNotification(id: string, updates: Partial<SystemNotification>): Observable<SystemNotification> {
    return this.http.patch<SystemNotification>(`${this.apiUrl}/${id}`, updates).pipe(
      tap((updated) => {
        this.notifications.update(list => list.map(item => item.id === id ? { ...item, ...updated } : item));
        this.unreadCount.set(this.notifications().filter(n => n.unread).length);
      })
    );
  }

  toggleRead(notification: SystemNotification): Observable<SystemNotification> {
    const newStatus = !notification.unread;
    return this.updateNotification(notification.id, { unread: newStatus });
  }

  markAsRead(id: string): Observable<SystemNotification> {
    return this.updateNotification(id, { unread: false });
  }

  markAllAsRead(): void {
    const unreadItems = this.notifications().filter(n => n.unread);
    unreadItems.forEach(item => {
      this.http.patch<SystemNotification>(`${this.apiUrl}/${item.id}`, { unread: false }).subscribe();
    });

    this.notifications.update(list => list.map(n => ({ ...n, unread: false })));
    this.unreadCount.set(0);
  }

  deleteNotification(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.notifications.update(list => list.filter(item => item.id !== id));
        this.unreadCount.set(this.notifications().filter(n => n.unread).length);
      })
    );
  }
}

