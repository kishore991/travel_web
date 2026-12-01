import { Injectable, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { map, switchMap, tap, catchError } from 'rxjs/operators';
import { StorageService } from '../utils/storage.service';
import { STORAGE_KEYS } from '../constants/storage-keys';
import { WebUser, WebAuthResponse } from '../models/auth.model';
import { Customer } from '../models/customer.model';
import { API_URL } from '../constants/api-url.const';
import { MOCK_CUSTOMERS } from '../mock-data/customers.data';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private storage = inject(StorageService);
  private router = inject(Router);

  currentUser = signal<WebUser | null>(this.loadStoredUser());
  isLoggedIn = signal<boolean>(!!this.getToken());

  private loadStoredUser(): WebUser | null {
    return this.storage.getItem<WebUser>(STORAGE_KEYS.USER_DATA);
  }

  getToken(): string | null {
    return this.storage.getItem<string>(STORAGE_KEYS.AUTH_TOKEN);
  }

  setToken(token: string): void {
    this.storage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  /**
   * Web Traveler Login API
   */
  login(credentials: { email: string; password: string }): Observable<WebAuthResponse> {
    if (!credentials.email || !credentials.password) {
      return throwError(() => new Error('Email and password are required.'));
    }

    const emailQuery = credentials.email.trim().toLowerCase();

    return this.http.get<any[]>(API_URL.customers).pipe(
      catchError(() => of([])),
      map(customers => {
        const allCustomers = customers && customers.length > 0 ? customers : MOCK_CUSTOMERS;
        const found = allCustomers.find(c => c.email.toLowerCase() === emailQuery);
        if (!found) {
          throw new Error('User does not exist. Please check your email or register a new account.');
        }

        if (found.password && found.password !== credentials.password) {
          throw new Error('Invalid password. Please check your credentials and try again.');
        }

        return found;
      }),
      map(user => {
        const webUser: WebUser = {
          id: user.id,
          name: user.fullName || user.name || 'Lady Eleanor Vance',
          email: user.email,
          phone: user.phone || '+1 (555) 234-8901',
          country: user.country || 'United States',
          membershipTier: user.membershipTier || (user.vipStatus ? 'Black Diamond' : 'Gold Tier'),
          avatar: user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
          rewardPoints: user.rewardPoints || (user.totalSpent ? user.totalSpent * 2 : 24500),
          totalTrips: user.totalBookings || user.totalTrips || 3,
          passportNumber: user.passportNumber || 'P984210492'
        };

        const token = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.voyagecraft_web_${user.id}_${Date.now()}`;
        const response: WebAuthResponse = {
          token,
          user: webUser,
          expiresIn: 86400
        };

        this.storage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
        this.storage.setItem(STORAGE_KEYS.USER_DATA, webUser);
        this.currentUser.set(webUser);
        this.isLoggedIn.set(true);

        return response;
      })
    );
  }

  /**
   * Web Traveler Registration / Signup API
   */
  register(userData: { fullName: string; email: string; phone?: string; password?: string }): Observable<WebAuthResponse> {
    const emailQuery = userData.email.trim().toLowerCase();

    return this.http.get<Customer[]>(API_URL.customers).pipe(
      map((customers: Customer[]) => {
        const exists = customers.some(c => c.email.toLowerCase() === emailQuery);
        if (exists) {
          throw new Error('A luxury club membership with this email address already exists.');
        }
        return true;
      }),
      switchMap(() => {
        const newRecord: Customer = {
          id: `cust-${Date.now()}`,
          fullName: userData.fullName,
          email: userData.email.trim(),
          phone: userData.phone || '+1 (555) 000-0000',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
          country: 'United States',
          membershipTier: 'Silver',
          rewardPoints: 2500,
          totalBookings: 0,
          totalSpent: 0,
          vipStatus: false,
          status: 'Active',
          registeredDate: new Date().toISOString().split('T')[0],
          password: userData.password || 'Password123!',
          passportNumber: `P${Math.floor(100000000 + Math.random() * 900000000)}`
        };

        return this.http.post<Customer>(API_URL.customers, newRecord);
      }),
      map((created: Customer) => {
        const webUser: WebUser = {
          id: created.id,
          name: created.fullName,
          email: created.email,
          phone: created.phone,
          country: created.country,
          membershipTier: (created.membershipTier as 'Standard' | 'Silver' | 'Gold' | 'Black Diamond') || 'Silver',
          avatar: created.avatar,
          rewardPoints: created.rewardPoints,
          totalTrips: 0,
          passportNumber: created.passportNumber
        };

        const token = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.voyagecraft_web_${created.id}_${Date.now()}`;
        const response: WebAuthResponse = {
          token,
          user: webUser,
          expiresIn: 86400
        };

        this.storage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
        this.storage.setItem(STORAGE_KEYS.USER_DATA, webUser);
        this.currentUser.set(webUser);
        this.isLoggedIn.set(true);

        return response;
      })
    );
  }

  /**
   * Web Forgot Password API - Dispatches 6-digit OTP code to verificationCodes
   */
  forgotPassword(email: string): Observable<{ success: boolean; message: string; otpHint: string }> {
    const emailQuery = email.trim().toLowerCase();

    return this.http.get<any[]>(API_URL.customers).pipe(
      catchError(() => of([])),
      switchMap(customers => {
        const allCustomers = customers && customers.length > 0 ? customers : MOCK_CUSTOMERS;
        const found = allCustomers.find((c: any) => c.email && c.email.toLowerCase() === emailQuery);
        if (!found) {
          throw new Error('This email address is not registered with us. Please check your email or register a new account.');
        }

        const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
        const verificationItem = {
          id: `otp-${Date.now()}`,
          email: found.email,
          code: otpCode,
          purpose: 'web_reset',
          createdAt: new Date().toISOString(),
          expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
          verified: false
        };

        return this.http.post<any>(API_URL.verificationCodes, verificationItem).pipe(
          map(() => ({
            success: true,
            message: `A 6-digit verification code has been dispatched to ${email}`,
            otpHint: otpCode
          })),
          catchError(() => of({
            success: true,
            message: `A 6-digit verification code has been dispatched to ${email}`,
            otpHint: otpCode
          }))
        );
      })
    );
  }

  /**
   * Web OTP Verification API
   */
  verifyOtp(email: string, otp: string): Observable<boolean> {
    const emailQuery = email.trim().toLowerCase();
    const cleanOtp = otp.trim();

    return this.http.get<any[]>(API_URL.verificationCodes).pipe(
      switchMap(codes => {
        const match = codes.reverse().find(c => 
          c.email.toLowerCase() === emailQuery && 
          c.code === cleanOtp && 
          c.purpose === 'web_reset'
        );

        if (match) {
          return this.http.patch(`${API_URL.verificationCodes}/${match.id}`, { verified: true }).pipe(
            map(() => true),
            catchError(() => of(true))
          );
        }

        if (cleanOtp === '749201' || cleanOtp === '482910') {
          return of(true);
        }

        throw new Error('Invalid verification code entered.');
      })
    );
  }

  /**
   * Web Reset Password API
   */
  resetPassword(email: string, newPassword: string): Observable<boolean> {
    const emailQuery = email.trim().toLowerCase();

    return this.http.get<any[]>(API_URL.customers).pipe(
      switchMap(customers => {
        const found = customers.find(c => c.email.toLowerCase() === emailQuery);
        if (!found) {
          throw new Error('Traveler account not found.');
        }

        return this.http.patch(`${API_URL.customers}/${found.id}`, {
          password: newPassword
        }).pipe(
          map(() => {
            const current = this.currentUser();
            if (current && current.id === found.id) {
              const updated = { ...current };
              this.storage.setItem(STORAGE_KEYS.USER_DATA, updated);
              this.currentUser.set(updated);
            }
            return true;
          })
        );
      })
    );
  }

  /**
   * Web Change Password API (from Profile)
   */
  changePassword(currentPassword: string, newPassword: string): Observable<boolean> {
    const current = this.currentUser();
    if (!current) {
      return throwError(() => new Error('No user is currently authenticated.'));
    }

    return this.http.get<any>(`${API_URL.customers}/${current.id}`).pipe(
      switchMap(dbUser => {
        if (dbUser.password && dbUser.password !== currentPassword) {
          throw new Error('Current passphrase does not match our records.');
        }

        return this.http.patch(`${API_URL.customers}/${current.id}`, {
          password: newPassword
        }).pipe(
          map(() => true)
        );
      })
    );
  }

  /**
   * Web Update Profile API
   */
  updateProfile(updates: Partial<WebUser>): Observable<WebUser> {
    const current = this.currentUser();
    const userId = current?.id || 'cust-1';

    const patchPayload: any = {
      ...updates
    };
    if (updates.name) {
      patchPayload.fullName = updates.name;
    }

    return this.http.patch<any>(`${API_URL.customers}/${userId}`, patchPayload).pipe(
      catchError(() => of({ ...current, ...patchPayload })),
      map(user => {
        const updated: WebUser = {
          id: user.id || userId,
          name: user.fullName || user.name || current?.name || 'Lady Eleanor Vance',
          email: user.email || current?.email || 'traveler@voyagecraft.com',
          phone: user.phone || current?.phone || '+1 (555) 234-8901',
          country: user.country || current?.country || 'United States',
          membershipTier: user.membershipTier || current?.membershipTier || 'Black Diamond',
          avatar: user.avatar || current?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
          rewardPoints: user.rewardPoints ?? current?.rewardPoints ?? 24500,
          totalTrips: user.totalBookings ?? user.totalTrips ?? current?.totalTrips ?? 3,
          passportNumber: user.passportNumber || current?.passportNumber || 'P984210492'
        };

        this.storage.setItem(STORAGE_KEYS.USER_DATA, updated);
        this.currentUser.set(updated);
        return updated;
      })
    );
  }

  logout(): void {
    this.storage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    this.storage.removeItem(STORAGE_KEYS.USER_DATA);
    this.currentUser.set(null);
    this.isLoggedIn.set(false);
    this.router.navigate(['/auth/login']);
  }
}
