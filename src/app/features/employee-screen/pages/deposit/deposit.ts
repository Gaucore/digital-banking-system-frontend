import { Account_url_api, Transaction_url_api } from '../../../../core/globals/global-api';
import { Loading } from '../../../../shared/components/loading/loading';
import { Component, inject, Inject, OnInit, signal } from '@angular/core';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { PageCard } from '../../../../shared/components/page-card/page-card';
import { FormSelect } from '../../../../shared/components/form/form-select/form-select';
import { FormField } from '../../../../shared/components/form/form-field/form-field';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonService } from '../../../../core/globals/common.service';
import { finalize, single } from 'rxjs';
import { IAccountResponse } from '../../../../core/models/response';
import { ReactiveFormsModule } from '@angular/forms';
import { GlobalMessage } from '../../../../core/globals/global-message.';

@Component({
  selector: 'app-deposit',
  imports: [PageHeader, PageCard, FormSelect, FormField, ReactiveFormsModule],
  templateUrl: './deposit.html',
  styleUrl: './deposit.scss',
  standalone: true,
})
export class Deposit implements OnInit {
  private formbuilder = inject(FormBuilder);
  private commonService = inject(CommonService);
  private message = inject(GlobalMessage);

  loading = false;
  accountOptions = signal<{ label: string; value: string }[]>([]);

  depositForm!: FormGroup;

  constructor() {}

  ngOnInit(): void {
    this.depositForm = this.formbuilder.group({
      accountNumber: ['', Validators.required],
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
          this.message.Show_error('Unable to load accounts');
        },
      });
  }

  submit() {
    if (this.depositForm.invalid) {
      this.depositForm.markAllAsTouched();
      this.message.Show_message('Please fill all required fields');
      return;
    }

    this.loading = true;

    this.commonService
      .post(Transaction_url_api.deposit, this.depositForm.getRawValue())
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: () => {
          this.message.Show_message('Amount deposited successfully');

          this.depositForm.reset();
        },
        error: () => {
          this.message.Show_error('Unable to deposit amount');
        },
      });
  }
}
