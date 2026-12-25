import { DatePipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonService } from '../../../../core/globals/common.service';
import { Cust_url } from '../../../../core/globals/global-api';
import { ICustomerResponse } from '../../../../core/models/response';

@Component({
  selector: 'app-customer-list',
  imports: [DatePipe, RouterLink],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.scss',
})
export class CustomerList implements OnInit {
  private api = inject(CommonService);
  customers = signal<ICustomerResponse[]>([]);
  query = signal('');
  limit = signal(20);
  state = signal('Loading customers');
  rows = computed(() => {
    const q = this.query().toLowerCase();
    return this.customers().filter((c) => `${c.customerCode} ${c.firstName} ${c.lastName} ${c.email} ${c.phone}`.toLowerCase().includes(q));
  });

  ngOnInit() {
    this.api.get<ICustomerResponse[]>(Cust_url.ListCustomer).subscribe({
      next: (r) => { this.customers.set(r); this.state.set('No customers found.'); },
      error: (e) => this.state.set(`Customers could not load (error ${e.status}).`),
    });
  }
}
