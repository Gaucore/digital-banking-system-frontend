import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonService } from '../../../core/globals/common.service';
import { Account_url_api, Cust_url, Loan_url } from '../../../core/globals/global-api';
import { ICustomerResponse, LoanDashboardResponse } from '../../../core/models/response';

@Component({
  selector: 'app-employee-dashboard',
  imports: [RouterLink],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.scss',
})
export class EmployeeDashboard implements OnInit {
  private api = inject(CommonService);
  customers = signal<ICustomerResponse[] | null>(null);
  accounts = signal<number | null>(null);
  loans = signal<LoanDashboardResponse | null>(null);
  error = signal('');

  actions = [
    { label: 'Add customer', icon: 'person_add', route: '/employee/customers/add' },
    { label: 'Customer list', icon: 'groups', route: '/employee/customers' },
    { label: 'Internet banking', icon: 'lock_open', route: '/employee/internetbaking' },
    { label: 'Loan center', icon: 'request_quote', route: '/employee/loans' },
  ];

  ngOnInit() {
    const fail = () => this.error.set('Some figures could not load. Refresh to try again.');
    this.api.get<ICustomerResponse[]>(Cust_url.ListCustomer).subscribe({ next: (r) => this.customers.set(r), error: fail });
    this.api.get<unknown[]>(Account_url_api.listAccount).subscribe({ next: (r) => this.accounts.set(r.length), error: fail });
    this.api.get<LoanDashboardResponse>(Loan_url.dashboard).subscribe({ next: (r) => this.loans.set(r), error: fail });
  }
}
