import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CustomerPortalService } from './customer-portal.service';

import {
  Profile,
  Account,
  Beneficiary,
  NewBeneficiary,
  Transaction,
  TransactionFilter,
} from '../../../core/models/response';

@Component({
  selector: 'app-customer-dashboard',
  imports: [DatePipe, FormsModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class CustomerDashboard implements OnInit {
  private service = inject(CustomerPortalService);

  profile = signal<Profile | null>(null);
  accounts = signal<Account[]>([]);
  txns = signal<Transaction[]>([]);
  beneficiaries = signal<Beneficiary[]>([]);
  total = computed(() => this.accounts().reduce((sum, a) => sum + Number(a.balance), 0));
  name = computed(() =>
    `${this.profile()?.firstName ?? ''} ${this.profile()?.lastName ?? ''}`.trim(),
  );
  showAll = signal(false);
  visible = computed(() => (this.showAll() ? this.txns() : this.txns().slice(0, 6)));
  error = signal('');
  message = signal('');
  loading = signal(true);
  saving = signal(false);

  filter: TransactionFilter = { accountNumber: '', transactionType: '', fromDate: '', toDate: '' };
  form: NewBeneficiary = { accountNumber: '', nickName: '' };

  actions = [
    { label: 'Transfer', icon: 'swap_horiz', route: '/customer/transfer' },
    { label: 'Accounts', icon: 'account_balance', route: '/customer/accounts' },
    { label: 'Deposits', icon: 'savings', route: '/customer/fd' },
    { label: 'Loan', icon: 'request_quote', route: '/customer/loans' },
  ];

  ngOnInit() {
    const fail = () =>
      this.error.set('Some details could not load. Refresh the page to try again.');
    this.service.profile().subscribe({ next: (r) => this.profile.set(r), error: fail });
    this.service.accounts().subscribe({ next: (r) => this.accounts.set(r), error: fail });
    this.loadTxns();
    this.loadBeneficiaries();
  }

  loadTxns() {
    this.loading.set(true);
    this.error.set('');
    this.service.transactions(this.filter).subscribe({
      next: (r) => {
        this.txns.set(r);
        this.loading.set(false);
      },
      error: () => {
        this.txns.set([]);
        this.loading.set(false);
        this.error.set('Transactions could not load. Try again.');
      },
    });
  }

  clearFilters() {
    this.filter = { accountNumber: '', transactionType: '', fromDate: '', toDate: '' };
    this.loadTxns();
  }

  loadBeneficiaries() {
    this.service.beneficiaries().subscribe({
      next: (r) => this.beneficiaries.set(r),
      error: () => this.error.set('Beneficiaries could not load.'),
    });
  }

  addBeneficiary() {
    this.saving.set(true);
    this.message.set('');
    this.service.addBeneficiary(this.form).subscribe({
      next: () => {
        this.saving.set(false);
        this.message.set('Beneficiary added');
        this.form = { accountNumber: '', nickName: '' };
        this.loadBeneficiaries();
      },
      error: (e) => {
        this.saving.set(false);
        this.message.set(
          e.error?.message ?? 'Beneficiary was not added. Check the account number.',
        );
      },
    });
  }

  isCredit = (t: Transaction) => Number(t.currentBalance) > Number(t.previousBalance);
  label = (type: string) => type.replace('_', ' ').toLowerCase();
  inr = (v: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(v);
}
