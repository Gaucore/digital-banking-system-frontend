import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonService } from '../../../core/globals/common.service';
import { Cust_url } from '../../../core/globals/global-api';
import { ICustomerResponse } from '../../../core/models/response';

const required = (...extra: any[]) => new FormControl('', { nonNullable: true, validators: [Validators.required, ...extra] });

@Component({
  selector: 'app-internet-banking',
  imports: [ReactiveFormsModule],
  templateUrl: './internet-banking.html',
  styleUrl: './internet-banking.scss',
})
export class InternetBanking implements OnInit {
  private api = inject(CommonService);
  customers = signal<ICustomerResponse[]>([]);
  saving = signal(false);
  message = signal('');
  failed = signal(false);

  form = new FormGroup({
    customerCode: required(),
    username: required(),
    password: required(Validators.minLength(8)),
    confirmPassword: required(),
  });

  ngOnInit() {
    this.api.get<ICustomerResponse[]>(Cust_url.ListCustomer).subscribe({
      next: (r) => this.customers.set(r),
      error: () => this.show('Customers could not load. Refresh to try again.', true),
    });
  }

  submit() {
    const value = this.form.getRawValue();
    if (this.form.invalid) return this.show('Fill in every field. The password needs at least 8 characters.', true);
    if (value.password !== value.confirmPassword) return this.show('The two passwords do not match.', true);
    this.saving.set(true);
    this.api.post(Cust_url.enableInternetBanking, value).subscribe({
      next: () => {
        this.saving.set(false);
        this.form.reset();
        this.show('Internet banking enabled.', false);
      },
      error: (e) => {
        this.saving.set(false);
        this.show(e.error?.message ?? 'Internet banking was not enabled. Try again.', true);
      },
    });
  }

  reset() {
    this.form.reset();
    this.message.set('');
  }

  private show(text: string, failed: boolean) {
    this.message.set(text);
    this.failed.set(failed);
  }
}
