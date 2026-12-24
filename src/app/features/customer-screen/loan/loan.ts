import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonService } from '../../../core/globals/common.service';
import { ToastrService } from 'ngx-toastr';
import {
  LOAN_TYPES,
  LoanClosureCertificateResponse,
  LoanRepaymentResponse,
  LoanResponse,
  LoanStatus,
} from '../../../core/models/loanResponse';
import { CustomerLoan_url, CustomerPortal_url } from '../../../core/globals/global-api';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { CurrencyPipe, DatePipe } from '@angular/common';

type Mode = 'apply' | 'pay' | 'close' | 'history' | 'certificate';

@Component({
  selector: 'app-loan',
  imports: [CurrencyPipe, DatePipe, ReactiveFormsModule],
  templateUrl: './loan.html',
  styleUrl: './loan.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Loan {
  private api = inject(CommonService);
  private toastr = inject(ToastrService);
  private fb = inject(FormBuilder);

  readonly types = LOAN_TYPES;
  readonly filters: ('ALL' | LoanStatus)[] = [
    'ALL',
    'PENDING',
    'APPROVED',
    'DISBURSED',
    'CLOSED',
    'REJECTED',
  ];

  loans = signal<LoanResponse[]>([]);
  filter = signal<'ALL' | LoanStatus>('ALL');
  visible = computed(() =>
    this.loans().filter((l) => this.filter() === 'ALL' || l.status === this.filter()),
  );
  active = computed(() => this.loans().filter((l) => l.status === 'DISBURSED'));
  outstanding = computed(() => this.active().reduce((sum, l) => sum + (l.remainingAmount ?? 0), 0));

  loading = signal(true);
  loadError = signal('');
  busy = signal(false);
  mode = signal<Mode | null>(null);
  selected = signal<LoanResponse | null>(null);
  accounts = signal<{ accountNumber: string }[]>([]);
  history = signal<LoanRepaymentResponse[] | null>(null);
  certificate = signal<LoanClosureCertificateResponse | null>(null);

  applyForm = this.fb.group({
    loanType: ['', Validators.required],
    loanAmount: [null as number | null, [Validators.required, Validators.min(1000)]],
    tenureMonths: [
      null as number | null,
      [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)],
    ],
  });
  account = new FormControl('', { nonNullable: true, validators: Validators.required });

  ngOnInit(): void {
    this.load();
    this.api.get<{ accountNumber: string }[]>(CustomerPortal_url.accounts).subscribe({
      next: (list) => this.accounts.set(Array.isArray(list) ? list : []),
      error: () => this.accounts.set([]),
    });
  }

  load(): void {
    this.loading.set(true);
    this.loadError.set('');
    this.api.get<LoanResponse[]>(CustomerLoan_url.list).subscribe({
      next: (list) => {
        this.loans.set(list);
        this.loading.set(false);
      },
      error: (e) => {
        this.loadError.set(e.error?.message ?? 'Your loans could not be loaded.');
        this.loading.set(false);
      },
    });
  }

  // open(mode: Mode, loan: LoanResponse | null = null): void {
  //   this.mode.set(mode);
  //   this.selected.set(loan);
  //   this.account.reset();
  //   this.applyForm.reset({ loanType: '' });
  //   this.history.set(null);
  //   this.certificate.set(null);

  //   if (!loan) return;
  //   if (mode === 'history') {
  //     this.api
  //       .get<LoanRepaymentResponse[]>(CustomerLoan_url.repayments(loan.loanNumber))
  //       .subscribe({
  //         next: (rows) => this.history.set(rows),
  //         error: (e) => this.fail(e),
  //       });
  //   }
  //   if (mode === 'certificate') {
  //     this.api
  //       .get<LoanClosureCertificateResponse>(CustomerLoan_url.certificate(loan.loanNumber))
  //       .subscribe({
  //         next: (c) => this.certificate.set(c),
  //         error: (e) => this.fail(e),
  //       });
  //   }
  // }

  open(mode: Mode, loan: LoanResponse | null = null): void {
    document.body.classList.add('loan-popup-open');

    this.mode.set(mode);
    this.selected.set(loan);
    this.account.reset();
    this.applyForm.reset({ loanType: '' });
    this.history.set(null);
    this.certificate.set(null);

    if (!loan) return;

    if (mode === 'history') {
      this.api
        .get<LoanRepaymentResponse[]>(CustomerLoan_url.repayments(loan.loanNumber))
        .subscribe({
          next: (rows) => this.history.set(rows),
          error: (e) => this.fail(e),
        });
    }

    if (mode === 'certificate') {
      this.api
        .get<LoanClosureCertificateResponse>(CustomerLoan_url.certificate(loan.loanNumber))
        .subscribe({
          next: (c) => this.certificate.set(c),
          error: (e) => this.fail(e),
        });
    }
  }

  // close(): void {
  //   if (!this.busy()) this.mode.set(null);
  // }

  close(): void {
    if (this.busy()) return;

    document.body.classList.remove('loan-popup-open');
    this.mode.set(null);
  }

  apply(): void {
    if (this.applyForm.invalid) {
      this.applyForm.markAllAsTouched();
      return;
    }
    this.send(CustomerLoan_url.apply, this.applyForm.getRawValue(), 'Loan application submitted');
  }

  confirmPayment(): void {
    const loan = this.selected();
    if (!loan || this.account.invalid) {
      this.account.markAsTouched();
      return;
    }
    const closing = this.mode() === 'close';
    this.send(
      closing ? CustomerLoan_url.preClose : CustomerLoan_url.payEmi,
      { loanNumber: loan.loanNumber, accountNumber: this.account.value },
      closing ? 'Loan pre-closed' : 'EMI paid',
    );
  }

  private send(url: string, body: unknown, done: string): void {
    if (this.busy()) return;
    this.busy.set(true);
    this.api.post<LoanResponse>(url, body).subscribe({
      // next: () => {
      //   this.busy.set(false);
      //   this.mode.set(null);
      //   this.toastr.success(done);
      //   this.load();
      // },
      next: () => {
        this.busy.set(false);
        document.body.classList.remove('loan-popup-open');
        this.mode.set(null);
        this.toastr.success(done);
        this.load();
      },
      error: (e) => {
        this.busy.set(false);
        this.toastr.error(e.error?.message ?? 'Request failed');
      },
    });
  }

  // private fail(e: { error?: { message?: string } }): void {
  //   this.mode.set(null);
  //   this.toastr.error(e.error?.message ?? 'Request failed');
  // }
  private fail(e: { error?: { message?: string } }): void {
    document.body.classList.remove('loan-popup-open');
    this.mode.set(null);
    this.toastr.error(e.error?.message ?? 'Request failed');
  }
}
