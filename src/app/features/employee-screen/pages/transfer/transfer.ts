import { Component, inject, OnInit, signal } from '@angular/core';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { PageCard } from '../../../../shared/components/page-card/page-card';
import { FormSelect } from '../../../../shared/components/form/form-select/form-select';
import { FormField } from '../../../../shared/components/form/form-field/form-field';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonService } from '../../../../core/globals/common.service';
import { GlobalMessageService } from '../../../../core/globals/global-message.service';
import { IAccountResponse } from '../../../../core/models/response';
import { Account_url_api, Transaction_url_api } from '../../../../core/globals/global-api';
import { finalize } from 'rxjs';
import { TransferRequest } from '../../../../core/models/request';

@Component({
  selector: 'app-transfer',
  imports: [PageHeader, PageCard, FormSelect, FormField, ReactiveFormsModule],
  templateUrl: './transfer.html',
  styleUrl: './transfer.scss',
})
export class Transfer implements OnInit {
  private formbuilder = inject(FormBuilder);
  private commonService = inject(CommonService);
  private message = inject(GlobalMessageService);

  transferForm!: FormGroup;
  accountOptions = signal<{ label: string; value: string }[]>([]);
  loading = false;

  constructor() {}

  ngOnInit(): void {
    this.transferForm = this.formbuilder.group({
      fromAccountNumber: ['', Validators.required],
      toAccountNumber: ['', Validators.required],
      amount: [null, [Validators.required, Validators.min(1)]],
      remarks: ['', [Validators.required, Validators.maxLength(200)]],
    });

    this.getAccounts();
  }

  getAccounts() {
    this.loading = true;

    this.commonService
      .get<IAccountResponse[]>(Account_url_api.listAccount)
      .pipe(finalize(() => (this.loading = false)))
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
    if (this.transferForm.invalid) {
      this.transferForm.markAllAsTouched();
      this.message.warning('Please fill all required fields');
      return;
    }

    let jsonin = {
      ...this.transferForm.value,
    };

    this.loading = true;

    this.commonService
      .post(Transaction_url_api.transfer, jsonin)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: () => {
          this.message.success('Amount Transfer successfully');
          this.transferForm.reset();
        },
        error: () => {
          this.message.error('Unable to withdraw amount');
        },
      });
  }
}
