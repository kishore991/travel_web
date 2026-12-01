import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { Customer } from '../models/customer.model';
import { API_URL } from '../core/constants/api-url.const';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private http = inject(HttpClient);
  private apiUrl = API_URL.customers;

  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(this.apiUrl);
  }

  getCustomerById(id: string): Observable<Customer> {
    return this.http.get<Customer>(`${this.apiUrl}/${id}`);
  }

  toggleVipStatus(id: string): Observable<Customer> {
    return this.getCustomerById(id).pipe(
      switchMap(cust => this.http.patch<Customer>(`${this.apiUrl}/${id}`, { vipStatus: !cust.vipStatus }))
    );
  }

  updateCustomer(id: string, updates: Partial<Customer>): Observable<Customer> {
    return this.http.patch<Customer>(`${this.apiUrl}/${id}`, updates);
  }
}
