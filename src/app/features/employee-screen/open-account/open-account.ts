import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonService } from '../../../core/globals/common.service';
import { Account_url_api, Cust_url } from '../../../core/globals/global-api';
import { GlobalMessage } from '../../../core/globals/global-message.';
import { IAccountResponse, ICustomerResponse } from '../../../core/models/response';

@Component({
  selector: 'app-open-account',
  imports: [ReactiveFormsModule],
  templateUrl: './open-account.html',
  styleUrl: './open-account.scss',
})
export class OpenAccount implements OnInit {
  private api = inject(CommonService);
  private message = inject(GlobalMessage);
  customers = signal<ICustomerResponse[]>([]);
  accounts = signal<IAccountResponse[]>([]);
  saving = signal(false);

  form = new FormGroup({
    customerCode: new FormControl('', { nonNullable: true, validators: Validators.required }),
    accountType: new FormControl('SAVINGS', { nonNullable: true }),
  });

  ngOnInit() {
    this.api.get<ICustomerResponse[]>(Cust_url.ListCustomer).subscribe({
      next: (r) => this.customers.set(r),
      error: () => this.message.Show_error('Unable to load customers'),
    });
    this.load();
  }

  load() {
    this.api.get<IAccountResponse[]>(Account_url_api.listAccount).subscribe({
      next: (r) => this.accounts.set(r),
      error: () => this.message.Show_error('Unable to load accounts'),
    });
  }

  holder() {
    const c = this.customers().find((x) => x.customerCode === this.form.value.customerCode);
    return c ? `${c.firstName} ${c.lastName}` : 'Select a customer';
  }

  submit() {
    if (this.form.invalid || this.saving()) return this.form.markAllAsTouched();
    this.saving.set(true);
    this.api.post(Account_url_api.openAccount, this.form.getRawValue()).subscribe({
      next: () => {
        this.saving.set(false);
        this.form.reset();
        this.load();
        this.message.Show_message('Account opened successfully');
      },
      error: (e) => { this.saving.set(false); this.message.Show_error(e.error?.message ?? 'Unable to open account'); },
    });
  }
}
