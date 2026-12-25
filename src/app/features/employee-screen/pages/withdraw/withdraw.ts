import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators as V } from '@angular/forms';
import { CommonService } from '../../../../core/globals/common.service';
import { Account_url_api, Transaction_url_api } from '../../../../core/globals/global-api';
import { GlobalMessage } from '../../../../core/globals/global-message.';
import { IAccountResponse } from '../../../../core/models/response';

@Component({
  selector: 'app-withdraw',
  imports: [ReactiveFormsModule],
  templateUrl: './withdraw.html',
  styleUrl: './withdraw.scss',
})
export class Withdraw implements OnInit {
  private api = inject(CommonService);
  private message = inject(GlobalMessage);
  accounts = signal<IAccountResponse[]>([]);
  saving = signal(false);
  quick = [500, 1000, 5000, 10000];

  form = new FormGroup({
    accountNumber: new FormControl('', { nonNullable: true, validators: V.required }),
    amount: new FormControl<number | null>(null, [V.required, V.min(1)]),
    remarks: new FormControl('', { nonNullable: true, validators: [V.required, V.maxLength(200)] }),
  });

  ngOnInit() {
    this.load();
  }

  load() {
    this.api.get<IAccountResponse[]>(Account_url_api.listAccount).subscribe({
      next: (r) => this.accounts.set(r),
      error: () => this.message.Show_error('Unable to load accounts'),
    });
  }

  account() {
    return this.accounts().find((a) => a.accountNumber === this.form.value.accountNumber);
  }

  after() {
    return Number(this.account()?.balance ?? 0) - Number(this.form.value.amount ?? 0);
  }

  short() {
    return !!this.account() && this.after() < 0;
  }

  inr = (v: unknown) => '₹' + Number(v ?? 0).toLocaleString('en-IN');

  submit() {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.short() || this.saving()) return;
    this.saving.set(true);
    this.api.post(Transaction_url_api.withdraw, this.form.getRawValue()).subscribe({
      next: () => {
        this.saving.set(false);
        this.form.reset();
        this.load();
        this.message.Show_message('Amount withdrawn successfully');
      },
      error: (e) => {
        this.saving.set(false);
        this.message.Show_error(e.error?.message ?? 'Withdrawal not confirmed. Check the account balance before retrying.');
      },
    });
  }
}
