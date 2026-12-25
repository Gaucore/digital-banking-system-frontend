import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CommonService } from '../../../../core/globals/common.service';
import { Loan_url } from '../../../../core/globals/global-api';
import { LoanResponse } from '../../../../core/models/request';
import { LoanDashboardResponse } from '../../../../core/models/response';

type Stage = 'PENDING' | 'APPROVED' | 'DISBURSED' | 'CLOSED' | 'REJECTED';
type Action = 'approve' | 'disburse'; // the only actions your backend has

@Component({
  selector: 'app-loan-center',
  imports: [ReactiveFormsModule],
  templateUrl: './loan-center.html',
  styleUrl: './loan-center.scss',
})
export class LoanCenter implements OnInit {
  private api = inject(CommonService);
  private route = inject(ActivatedRoute);

  stages: { key: Stage; label: string; actions: Action[] }[] = [
    { key: 'PENDING', label: 'Pending', actions: ['approve'] },
    { key: 'APPROVED', label: 'Approved', actions: ['disburse'] },
    { key: 'DISBURSED', label: 'Disbursed', actions: [] },
    { key: 'CLOSED', label: 'Closed', actions: [] },
    { key: 'REJECTED', label: 'Rejected', actions: [] },
  ];

  stage = signal(this.stages[0]);
  stats = signal<LoanDashboardResponse | null>(null);
  loans = signal<LoanResponse[]>([]);
  query = signal('');
  state = signal('');
  selected = signal<{ loan: LoanResponse; action: Action } | null>(null);
  saving = signal(false);
  message = signal('');

  rows = computed(() => {
    const q = this.query().toLowerCase();
    return this.loans().filter((l) => `${l.loanNumber} ${l.customerName} ${l.customerCode} ${l.loanType}`.toLowerCase().includes(q));
  });

  form = new FormGroup({
    approvedAmount: new FormControl(0, [Validators.required, Validators.min(1)]),
    interestRate: new FormControl(0, [Validators.required, Validators.min(0)]),
    remarks: new FormControl('', Validators.required),
  });

  ngOnInit() {
    const key = this.route.snapshot.data['stage'];
    this.open(this.stages.find((s) => s.key === key) ?? this.stage());
  }

  count(key: Stage) {
    const s = this.stats();
    return s ? { PENDING: s.pendingLoans, APPROVED: s.approvedLoans, DISBURSED: s.disbursedLoans, CLOSED: s.closedLoans, REJECTED: s.rejectedLoans }[key] : '-';
  }

  open(stage: (typeof this.stages)[number]) {
    this.stage.set(stage);
    this.loans.set([]);
    this.state.set('Loading loans');
    this.api.get<LoanDashboardResponse>(Loan_url.dashboard).subscribe((r) => this.stats.set(r));
    const url = stage.key === 'PENDING' ? Loan_url.pending : Loan_url.byStatus(stage.key);
    this.api.get<LoanResponse[]>(url).subscribe({
      next: (r) => {
        if (this.stage() !== stage) return;
        this.loans.set(r);
        this.state.set('No loans in this stage.');
      },
      error: (e) => this.state.set(`Loans could not load (error ${e.status}). Select the stage again to retry.`),
    });
  }

  start(loan: LoanResponse, action: Action) {
    this.message.set('');
    this.form.reset({ approvedAmount: loan.loanAmount, interestRate: loan.interestRate, remarks: '' });
    // only approval edits amount and rate; disabled fields are not sent
    for (const c of [this.form.controls.approvedAmount, this.form.controls.interestRate]) {
      action === 'approve' ? c.enable() : c.disable();
    }
    this.selected.set({ loan, action });
  }

  submit() {
    const s = this.selected();
    this.form.markAllAsTouched();
    if (!s || this.form.invalid || this.saving()) return;
    this.saving.set(true);
    // body fields must match ApproveLoanRequest and DisburseLoanRequest
    this.api.post(Loan_url[s.action], { loanNumber: s.loan.loanNumber, ...this.form.value }).subscribe({
      next: () => {
        this.saving.set(false);
        this.selected.set(null);
        this.open(this.stage());
      },
      error: (e) => {
        this.saving.set(false);
        this.message.set(e.error?.message ?? 'The action did not complete. Check the loan status before retrying.');
      },
    });
  }

  inr = (v?: number) => '₹' + Number(v ?? 0).toLocaleString('en-IN');
}