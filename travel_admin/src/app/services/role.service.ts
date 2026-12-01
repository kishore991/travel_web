import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Role } from '../models/role.model';
import { API_URL } from '../core/constants/api-url.const';
import { ensureSlug } from '../core/utils';

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  private http = inject(HttpClient);
  private apiUrl = API_URL.roles;

  getRoles(): Observable<Role[]> {
    return this.http.get<Role[]>(this.apiUrl);
  }

  getRoleById(id: string): Observable<Role> {
    return this.http.get<Role>(`${this.apiUrl}/${id}`);
  }

  createRole(role: Omit<Role, 'id'>): Observable<Role> {
    const newRole: Role = {
      ...role,
      id: `role-${Date.now()}`,
      slug: ensureSlug(role.slug, role.name),
      badgeColor: role.badgeColor || 'purple',
      isSystem: false,
      permissions: role.permissions || []
    };
    return this.http.post<Role>(this.apiUrl, newRole);
  }

  updateRole(id: string, updates: Partial<Role>): Observable<Role> {
    return this.http.patch<Role>(`${this.apiUrl}/${id}`, updates);
  }

  deleteRole(id: string): Observable<boolean> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      map(() => true)
    );
  }
}

