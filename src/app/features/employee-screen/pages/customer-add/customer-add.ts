import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators as V } from '@angular/forms';
import { CommonService } from '../../../../core/globals/common.service';
import { Cust_url } from '../../../../core/globals/global-api';
import { GlobalMessage } from '../../../../core/globals/global-message.';

const text = (...v: any[]) => new FormControl('', { nonNullable: true, validators: [V.required, ...v] });

@Component({
  selector: 'app-customer-add',
  imports: [ReactiveFormsModule],
  templateUrl: './customer-add.html',
  styleUrl: './customer-add.scss',
})
export class CustomerAdd {
  private api = inject(CommonService);
  private message = inject(GlobalMessage);
  saving = signal(false);
  today = new Date().toISOString().slice(0, 10);

  form = new FormGroup({
    firstName: text(), lastName: text(), email: text(V.email), phone: text(V.pattern(/^[6-9]\d{9}$/)),
    dateOfBirth: text(), gender: text(), address: text(),
  });

  fields = [
    ['firstName', 'First name', 'text'], ['lastName', 'Last name', 'text'], ['email', 'Email', 'email'],
    ['phone', 'Mobile number (10 digits)', 'tel'], ['dateOfBirth', 'Date of birth', 'date'],
  ];

  createCustomer() {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.form.controls.dateOfBirth.value >= this.today) {
      this.message.Show_message('Check the highlighted fields. Date of birth must be in the past.');
      return;
    }
    this.saving.set(true);
    this.api.post(Cust_url.addCustomer, this.form.getRawValue()).subscribe({
      next: () => { this.saving.set(false); this.form.reset(); this.message.Show_message('Customer created successfully'); },
      error: (e) => { this.saving.set(false); this.message.Show_error(e.error?.message ?? 'Unable to create customer'); },
    });
  }
}
