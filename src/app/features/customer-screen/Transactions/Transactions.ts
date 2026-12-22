import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { CustomerPortalService } from '../dashboard/customer-portal.service';

import { Account, Transaction, TransactionFilter } from '../../../core/models/response';

@Component({
  selector: 'app-my-transactions',
  standalone: true,
  imports: [DatePipe, FormsModule],
  templateUrl: './transactions.html',
  styleUrl: './transactions.scss',
})
export class MyTransactionsComponent implements OnInit {
  private service = inject(CustomerPortalService);
  private route = inject(ActivatedRoute);

  accounts = signal<Account[]>([]);
  txns = signal<Transaction[]>([]);

  loading = signal(true);
  error = signal('');

  filter: TransactionFilter = {
    accountNumber: '',
    transactionType: '',
    fromDate: '',
    toDate: '',
  };

  types = [
    ['', 'All'],
    ['DEPOSIT', 'Deposit'],
    ['WITHDRAW', 'Withdraw'],
    ['TRANSFER', 'Transfer'],
    ['LOAN_REPAYMENT', 'Loan Repayment'],
  ];

  moneyIn = computed(() => this.sum(true));
  moneyOut = computed(() => this.sum(false));

  days = computed(() => {
    const map = new Map<string, Transaction[]>();

    for (const t of this.txns()) {
      map.set(t.transactionDate, [...(map.get(t.transactionDate) ?? []), t]);
    }

    return [...map].map(([date, items]) => ({
      date,
      items,
    }));
  });

  ngOnInit(): void {
    this.filter.accountNumber = this.route.snapshot.queryParamMap.get('accountNumber') ?? '';

    this.service.accounts().subscribe({
      next: (res) => this.accounts.set(res),
      error: () => this.error.set('Account list could not load.'),
    });

    this.load();
  }

  load(): void {
    const { fromDate, toDate } = this.filter;

    if (fromDate && toDate && fromDate > toDate) {
      this.error.set('From Date cannot be greater than To Date.');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.service.transactions(this.filter).subscribe({
      next: (res) => {
        this.txns.set(res);
        this.loading.set(false);
      },
      error: () => {
        this.txns.set([]);
        this.loading.set(false);
        this.error.set('Transactions could not load.');
      },
    });
  }

  clear(): void {
    this.filter = {
      accountNumber: '',
      transactionType: '',
      fromDate: '',
      toDate: '',
    };

    this.load();
  }

  setType(type: string): void {
    this.filter.transactionType = type;
    this.load();
  }

  isCredit(t: Transaction): boolean {
    return Number(t.currentBalance) > Number(t.previousBalance);
  }

  private sum(credit: boolean): number {
    return this.txns()
      .filter((t) => this.isCredit(t) === credit)
      .reduce((sum, t) => sum + Number(t.amount), 0);
  }

  inr(value: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(value);
  }
}
