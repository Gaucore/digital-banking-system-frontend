import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators as V } from '@angular/forms';
import { CommonService } from '../../../../core/globals/common.service';
import { Account_url_api, Transaction_url_api } from '../../../../core/globals/global-api';
import { GlobalMessage } from '../../../../core/globals/global-message.';
import { IAccountResponse } from '../../../../core/models/response';

const text = (...v: any[]) => new FormControl('', { nonNullable: true, validators: [V.required, ...v] });

@Component({
  selector: 'app-transfer',
  imports: [ReactiveFormsModule],
  templateUrl: './transfer.html',
  styleUrl:'./transfer.scss',
})
export class Transfer implements OnInit {
  private api = inject(CommonService);
  private message = inject(GlobalMessage);
  accounts = signal<IAccountResponse[]>([]);
  saving = signal(false);

  form = new FormGroup({
    fromAccountNumber: text(),
    toAccountNumber: text(),
    amount: new FormControl<number | null>(null, [V.required, V.min(1)]),
    remarks: text(V.maxLength(200)),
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

  find(number?: string) {
    return this.accounts().find((a) => a.accountNumber === number);
  }

  problem() {
    const { fromAccountNumber, toAccountNumber, amount } = this.form.value;
    if (fromAccountNumber && fromAccountNumber === toAccountNumber) return 'Choose two different accounts.';
    const from = this.find(fromAccountNumber);
    return from && Number(amount ?? 0) > Number(from.balance) ? 'The amount is more than the available balance.' : '';
  }

  inr = (v: unknown) => '₹' + Number(v ?? 0).toLocaleString('en-IN');

  submit() {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.problem() || this.saving()) return;
    this.saving.set(true);
    this.api.post(Transaction_url_api.transfer, this.form.getRawValue()).subscribe({
      next: () => {
        this.saving.set(false);
        this.form.reset();
        this.load();
        this.message.Show_message('Amount transferred successfully');
      },
      error: (e) => {
        this.saving.set(false);
        this.message.Show_error(e.error?.message ?? 'Transfer not confirmed. Check both account balances before retrying.');
      },
    });
  }
}
