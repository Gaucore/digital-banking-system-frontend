import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonService } from '../../../core/globals/common.service';
import { CustomerPortalService } from '../dashboard/customer-portal.service';
import { ActivatedRoute } from '@angular/router';
import { Account, StatementRow } from '../../../core/models/response';
import { Statement_url_api } from '../../../core/globals/global-api';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, Subscription } from 'rxjs';

type Mode = 'mini' | 'monthly' | 'range';

// local date, not toISOString(), which shifts the day in IST
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;


@Component({
  selector: 'app-statement',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DatePipe,
  ],
  templateUrl: './statment.html',
  styleUrls: ['./statement.scss'],
})

export class Statement {
  private api = inject(CommonService);
  private portal = inject(CustomerPortalService);
  private route = inject(ActivatedRoute);
  private request?: Subscription;

  readonly modes: { id: Mode; label: string }[] = [
    { id: 'mini', label: 'Mini' },
    { id: 'monthly', label: 'Monthly' },
    { id: 'range', label: 'Date range' },
  ];
  readonly today = iso(new Date());

  mode = signal<Mode>('mini');
  accounts = signal<Account[]>([]);
  rows = signal<StatementRow[] | null>(null); // null = not requested yet
  loading = signal(false);
  downloading = signal<'pdf' | 'excel' | null>(null);
  error = signal('');

  moneyIn = computed(() => this.sum(true));
  moneyOut = computed(() => this.sum(false));

  accountNumber = '';
  month = this.today.slice(0, 7);
  fromDate = this.today.slice(0, 8) + '01';
  toDate = this.today;

  ngOnInit() {
    this.portal.accounts().subscribe({
      next: (list) => {
        this.accounts.set(list); // only the logged-in customer's accounts
        const asked = this.route.snapshot.queryParamMap.get('account');
        const match = list.find((a) => a.accountNumber === asked);
        this.accountNumber = match?.accountNumber ?? list[0]?.accountNumber ?? '';
        if (match) this.view(); // came from "Mini statement" on My accounts
      },
      error: () => this.error.set('Your accounts could not load. Refresh the page.'),
    });
  }

  setMode(mode: Mode) {
    this.mode.set(mode);
    this.reset();
  }

  reset() {
    this.request?.unsubscribe(); // drop a late reply for the old selection
    this.loading.set(false);
    this.rows.set(null);
    this.error.set('');
  }

  view() {
    this.reset();
    const call = this.statementCall();
    if (!call) return;
    this.loading.set(true);
    this.request = call.subscribe({
      next: (rows) => {
        this.rows.set(rows);
        this.loading.set(false);
      },
      error: (e) => {
        this.loading.set(false);
        this.error.set(e.error?.message ?? 'Statement could not load. Try again.');
      },
    });
  }

  download(type: 'pdf' | 'excel') {
    this.error.set('');
    const period = this.period();
    if (!period) return;
    const { fromDate, toDate } = period;
    this.downloading.set(type);
    this.api
      .postBlob(Statement_url_api[type], { accountNumber: this.accountNumber, ...period })
      .subscribe({
        next: (blob) => {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `statement_${fromDate}_to_${toDate}.${type === 'pdf' ? 'pdf' : 'xlsx'}`;
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          this.downloading.set(null);
        },
        error: async (e: HttpErrorResponse) => {
          this.downloading.set(null);
          let message = 'Download failed. Try again.';
          try {
            message = JSON.parse(await e.error.text()).message ?? message;
          } catch {}
          this.error.set(message);
        },
      });
  }

  isCredit = (r: StatementRow) => Number(r.currentBalance) > Number(r.previousBalance);
  label = (s: string) => s.replace(/_/g, ' ').toLowerCase();
  inr = (v: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(v);

  private sum(credit: boolean) {
    return (this.rows() ?? [])
      .filter((r) => this.isCredit(r) === credit)
      .reduce((total, r) => total + Number(r.amount), 0);
  }

  private statementCall(): Observable<StatementRow[]> | null {
    if (!this.accountNumber) return this.fail('Choose an account.');
    if (this.mode() === 'mini') {
      return this.api.get<StatementRow[]>(Statement_url_api.mini(this.accountNumber));
    }
    const period = this.period();
    if (!period) return null;
    if (this.mode() === 'monthly') {
      const [year, month] = this.month.split('-').map(Number);
      const body = { accountNumber: this.accountNumber, year, month };
      return this.api.post<StatementRow[]>(Statement_url_api.monthly, body);
    }
    const body = { accountNumber: this.accountNumber, ...period };
    return this.api.post<StatementRow[]>(Statement_url_api.dateRange, body);
  }

  private period(): { fromDate: string; toDate: string } | null {
    if (!this.accountNumber) return this.fail('Choose an account.');
    if (this.mode() === 'monthly') {
      if (!/^\d{4}-\d{2}$/.test(this.month)) return this.fail('Choose a month.');
      const [y, m] = this.month.split('-').map(Number);
      return { fromDate: `${this.month}-01`, toDate: iso(new Date(y, m, 0)) };
    }
    if (!this.fromDate || !this.toDate) return this.fail('Choose both dates.');
    if (this.fromDate > this.toDate) return this.fail('From date must be before To date.');
    return { fromDate: this.fromDate, toDate: this.toDate };
  }

  private fail(message: string): null {
    this.error.set(message);
    return null;
  }
}
