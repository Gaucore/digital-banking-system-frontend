import { Component, computed, ElementRef, inject, OnInit, signal, viewChild } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { CustomerPortalService } from '../dashboard/customer-portal.service';

import { Account, Transaction, TransactionFilter } from '../../../core/models/response';
import { CommonService } from '../../../core/globals/common.service';
import { Statement_url_api } from '../../../core/globals/global-api';

// local date, not toISOString(), which shifts the day in IST
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

@Component({
  selector: 'app-my-transactions',
  standalone: true,
  imports: [DatePipe, FormsModule],
  templateUrl: './transactions.html',
  styleUrl: './transactions.scss',
})
export class MyTransactionsComponent implements OnInit {
  private service = inject(CustomerPortalService);
  private api = inject(CommonService);
  private route = inject(ActivatedRoute);
  private sheet = viewChild.required<ElementRef<HTMLDialogElement>>('sheet');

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

  // statement download
  readonly today = iso(new Date());
  statement = { accountNumber: '', fromDate: '', toDate: '' };
  downloading = signal<'pdf' | 'excel' | null>(null);
  statementError = signal('');

  moneyIn = computed(() => this.sum(true));
  moneyOut = computed(() => this.sum(false));

  days = computed(() => {
    const map = new Map<string, Transaction[]>();

    for (const t of this.txns()) {
      const day = t.transactionDate.slice(0, 10); // one heading per day
      map.set(day, [...(map.get(day) ?? []), t]);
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

  openStatement(): void {
    const now = new Date();
    this.statement = {
      accountNumber: this.filter.accountNumber || (this.accounts()[0]?.accountNumber ?? ''),
      // default: from the 1st of the month, two months back
      fromDate: this.filter.fromDate || iso(new Date(now.getFullYear(), now.getMonth() - 2, 1)),
      toDate: this.filter.toDate || this.today,
    };
    this.statementError.set('');
    this.sheet().nativeElement.showModal();
  }

  closeStatement(): void {
    this.sheet().nativeElement.close();
  }

  download(type: 'pdf' | 'excel'): void {
    const request = { ...this.statement };
    const { accountNumber, fromDate, toDate } = request;

    if (!accountNumber) return this.statementError.set('Choose an account.');
    if (!fromDate || !toDate) return this.statementError.set('Choose both dates.');
    if (fromDate > toDate) return this.statementError.set('From date must be before To date.');

    this.statementError.set('');
    this.downloading.set(type);

    this.api.postBlob(Statement_url_api[type], request).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `statement_${fromDate}_to_${toDate}.${type === 'pdf' ? 'pdf' : 'xlsx'}`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        this.downloading.set(null);
        this.closeStatement();
      },
      error: async (e: HttpErrorResponse) => {
        this.downloading.set(null);
        let message = 'Download failed. Try again.';
        try {
          message = JSON.parse(await e.error.text()).message ?? message;
        } catch {}
        this.statementError.set(message);
      },
    });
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
