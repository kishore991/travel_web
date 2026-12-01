import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { ModuleConfig, ModuleItem } from '../models/module-view.model';
import { MODULE_REGISTRY } from '../mock-data/modules.data';
import { API_BASE_URL } from '../core/constants/api-url.const';

@Injectable({
  providedIn: 'root'
})
export class ModuleService {
  private http = inject(HttpClient);
  private apiUrl = API_BASE_URL;
  private registry = new Map<string, { config: ModuleConfig; items: ModuleItem[] }>();

  // Map module keys to backend endpoints
  private endpointMap: Record<string, string> = {
    'booking-requests': 'bookingRequests',
    'booking-calendar': 'bookings',
    'cancellations': 'cancellations',
    'inquiries': 'inquiries',
    'payments': 'payments',
    'coupons': 'coupons',
    'offers': 'offers',
    'testimonials': 'testimonials',
    'activities': 'activities',
    'hotels': 'hotels',
    'transportation': 'transportation',
    'guides': 'guides',
    'reports-revenue': 'payments',
    'reports-bookings': 'bookings',
    'reports-customers': 'customers'
  };

  constructor() {
    // Populate fallback memory from mock registry
    Object.entries(MODULE_REGISTRY).forEach(([key, val]) => {
      this.registry.set(key, {
        config: val.config,
        items: [...val.initialData]
      });
    });
  }

  private getEndpoint(key: string): string {
    return this.endpointMap[key] || key;
  }

  getModule(key: string): Observable<{ config: ModuleConfig; items: ModuleItem[] }> {
    const data = this.registry.get(key);
    const config = data?.config || {
      title: 'Management Module',
      subtitle: 'Operational luxury travel booking records',
      icon: 'pi pi-folder',
      breadcrumb: `Modules / ${key}`,
      entityName: 'Record',
      stats: [{ label: 'Total Records', value: '0', icon: 'pi pi-folder', color: 'teal' }],
      columns: [
        { field: 'name', header: 'Title', sortable: true, type: 'text' },
        { field: 'status', header: 'Status', type: 'badge', sortable: true }
      ],
      fields: [{ key: 'name', label: 'Title', type: 'text', required: true }]
    };

    const endpoint = this.getEndpoint(key);

    return this.http.get<ModuleItem[]>(`${this.apiUrl}/${endpoint}`).pipe(
      map(items => {
        // Normalize fields if needed (e.g. packageTitle -> name for bookings)
        const normalized = items.map(item => ({
          ...item,
          name: item.name || (item as any).packageTitle || (item as any).title || (item as any).customerName || 'Record',
          customer: item.customer || (item as any).customerName,
          amount: item.amount || (item as any).totalAmount
        }));
        if (data) {
          data.items = normalized;
        }
        return { config, items: normalized };
      }),
      catchError(() => {
        return of({ config, items: data ? [...data.items] : [] });
      })
    );
  }

  addItem(key: string, item: Partial<ModuleItem>): Observable<ModuleItem> {
    const endpoint = this.getEndpoint(key);
    const data = this.registry.get(key);

    const newItem: ModuleItem = {
      id: `${key.toUpperCase().slice(0, 3)}-${Math.floor(1000 + Math.random() * 9000)}`,
      name: item.name || item.customer || 'New Record',
      status: item.status || 'Active',
      ...item
    };

    return this.http.post<ModuleItem>(`${this.apiUrl}/${endpoint}`, newItem).pipe(
      tap(created => {
        if (data) {
          data.items = [created, ...data.items];
        }
      }),
      catchError(() => {
        if (data) {
          data.items = [newItem, ...data.items];
        }
        return of(newItem);
      })
    );
  }

  updateItem(key: string, id: string, updates: Partial<ModuleItem>): Observable<ModuleItem> {
    const endpoint = this.getEndpoint(key);
    const data = this.registry.get(key);

    return this.http.patch<ModuleItem>(`${this.apiUrl}/${endpoint}/${id}`, updates).pipe(
      tap(updated => {
        if (data) {
          const idx = data.items.findIndex(i => i.id === id);
          if (idx !== -1) {
            data.items[idx] = { ...data.items[idx], ...updated };
          }
        }
      }),
      catchError(() => {
        if (data) {
          const idx = data.items.findIndex(i => i.id === id);
          if (idx !== -1) {
            data.items[idx] = { ...data.items[idx], ...updates };
            return of(data.items[idx]);
          }
        }
        return of({ ...updates, id } as ModuleItem);
      })
    );
  }

  deleteItem(key: string, id: string): Observable<boolean> {
    const endpoint = this.getEndpoint(key);
    const data = this.registry.get(key);

    return this.http.delete<void>(`${this.apiUrl}/${endpoint}/${id}`).pipe(
      map(() => {
        if (data) {
          data.items = data.items.filter(i => i.id !== id);
        }
        return true;
      }),
      catchError(() => {
        if (data) {
          data.items = data.items.filter(i => i.id !== id);
        }
        return of(true);
      })
    );
  }
}
