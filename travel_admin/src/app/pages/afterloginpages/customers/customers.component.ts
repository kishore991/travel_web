import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { InputTextModule } from 'primeng/inputtext';
import { MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';
import { CustomerService } from '../../../services/customer.service';
import { Customer } from '../../../models/customer.model';
import { CommonTableComponent, TableColumnDirective, TableCaptionDirective, TableColumn, CommonSearchComponent } from '../../../shared/components';
import { CustomerDetailsDialogComponent } from '../../../dialogs';

@Component({
  selector: 'app-admin-customers',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    TagModule,
    InputTextModule,
    ToastModule,
    CommonTableComponent,
    TableColumnDirective,
    TableCaptionDirective,
    CommonSearchComponent
  ],
  templateUrl: './customers.component.html',
  styleUrl: './customers.component.scss'
})
export class CustomersComponent implements OnInit {
  customers = signal<Customer[]>([]);
  globalFilter: string = '';
  activeCustomer = signal<Customer | null>(null);

  customerColumns: TableColumn[] = [
    { field: 'fullName', header: 'Traveler', sortable: false },
    { field: 'country', header: 'Country', sortable: true },
    { field: 'totalBookings', header: 'Bookings', sortable: true },
    { field: 'totalSpent', header: 'Lifetime Spend', sortable: true, type: 'currency' },
    { field: 'vipStatus', header: 'VIP Privilege', sortable: true },
    { field: 'registeredDate', header: 'Member Since', sortable: true }
  ];

  private customerService = inject(CustomerService);
  private messageService = inject(MessageService);
  private dialogService = inject(DialogService);

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.customerService.getCustomers().subscribe(data => this.customers.set(data));
  }

  openDetails(cust: Customer): void {
    this.activeCustomer.set(cust);
    const ref = this.dialogService.open(CustomerDetailsDialogComponent, {
      width: '95%',
      style: { 'max-width': '480px' },
      showHeader: false,
      closable: false,
      modal: true,
      data: { customer: cust }
    });
    ref?.onClose.subscribe((res: any) => {
      if (res?.toggleVip && res.customer) {
        this.toggleVip(res.customer);
      }
    });
  }

  toggleVip(cust: Customer): void {
    this.customerService.toggleVipStatus(cust.id).subscribe(updated => {
      this.messageService.add({
        severity: 'info',
        summary: 'VIP Status Changed',
        detail: `${cust.fullName} is now ${updated.vipStatus ? 'VIP' : 'Standard'}`
      });
      this.loadCustomers();
      if (this.activeCustomer()?.id === cust.id) {
        this.activeCustomer.set(updated);
      }
    });
  }
}
