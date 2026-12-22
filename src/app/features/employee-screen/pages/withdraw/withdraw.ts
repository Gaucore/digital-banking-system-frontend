import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { PageCard } from '../../../../shared/components/page-card/page-card';
import { FormSelect } from '../../../../shared/components/form/form-select/form-select';
import { FormField } from '../../../../shared/components/form/form-field/form-field';

import { CommonService } from '../../../../core/globals/common.service';
import { Account_url_api, Transaction_url_api } from '../../../../core/globals/global-api';

import { IAccountResponse } from '../../../../core/models/response';

import { GlobalMessageService } from '../../../../core/globals/global-message.service';

@Component({
  selector: 'app-withdraw',
  standalone: true,
  imports: [ReactiveFormsModule, PageHeader, PageCard, FormSelect, FormField],
  templateUrl: './withdraw.html',
  styleUrl: './withdraw.scss',
})
export class Withdraw implements OnInit {
  private fb = inject(FormBuilder);
  private commonService = inject(CommonService);
  private message = inject(GlobalMessageService);

  loading = signal(false);

  accountOptions = signal<{ label: string; value: string }[]>([]);

  withdrawForm!: FormGroup;

  ngOnInit(): void {
    this.withdrawForm = this.fb.group({
      accountNumber: ['', Validators.required],
      amount: [null, [Validators.required, Validators.min(1)]],
      remarks: ['', [Validators.required, Validators.maxLength(200)]],
    });

    this.getAccounts();
  }

  getAccounts() {
    this.loading.set(true);

    this.commonService
      .get<IAccountResponse[]>(Account_url_api.listAccount)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => {
          this.accountOptions.set(
            res.map((account) => ({
              label: `${account.accountNumber} - ${account.customerName}`,
              value: account.accountNumber,
            })),
          );
        },
        error: () => {
          this.message.error('Unable to load accounts');
        },
      });
  }

  submit() {
    if (this.withdrawForm.invalid) {
      this.withdrawForm.markAllAsTouched();
      this.message.warning('Please fill all required fields');
      return;
    }

    this.loading.set(true);

    this.commonService
      .post(Transaction_url_api.withdraw, this.withdrawForm.getRawValue())
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => {
          this.message.success('Amount withdrawn successfully');
          this.withdrawForm.reset();
        },
        error: () => {
          this.message.error('Unable to withdraw amount');
        },
      });
  }
}
