import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { PageCard } from '../../../../shared/components/page-card/page-card';
import { FormSelect } from '../../../../shared/components/form/form-select/form-select';

import { CommonService } from '../../../../core/globals/common.service';
import { Cust_url, Account_url_api } from '../../../../core/globals/global-api';
import { IAccountResponse, ICustomerResponse } from '../../../../core/models/response';
import { GlobalMessageService } from '../../../../core/globals/global-message.service';
import { ColDef } from 'ag-grid-community';
import { DataTable } from '../../../../shared/components/data-table/data-table';

@Component({
  selector: 'app-open-account',
  standalone: true,
  imports: [ReactiveFormsModule, PageHeader, PageCard, FormSelect, DataTable],
  templateUrl: './open-account.html',
  styleUrl: './open-account.scss',
})
export class OpenAccount implements OnInit {
  private fb = inject(FormBuilder);
  private commonService = inject(CommonService);
  private message = inject(GlobalMessageService);

  openAccountForm!: FormGroup;

  loading = signal(false);
  accountList: IAccountResponse[] = [];

  customerOptions = signal<{ label: string; value: string }[]>([]);

  accountTypeOptions = [
    { label: 'Savings', value: 'SAVINGS' },
    { label: 'Current', value: 'CURRENT' },
  ];

  ngOnInit(): void {
    this.openAccountForm = this.fb.group({
      customerCode: ['', Validators.required],
      accountType: ['SAVINGS', Validators.required],
    });

    this.getCustomer();
    this.getAccounts();
  }

  defaultColDef: ColDef = {
    sortable: true,
    filter: true,
    floatingFilter: true,
    resizable: true,
  };

  accountColumns: ColDef[] = [
    {
      headerCheckboxSelection: true,
      checkboxSelection: true,
      width: 60,
      pinned: 'left',
    },
    {
      field: 'accountNumber',
      headerName: 'Account Number',
    },
    {
      field: 'customerCode',
    },
    {
      field: 'customerName',
    },
    {
      field: 'accountType',
    },
    {
      field: 'balance',
    },
    {
      field: 'status',
    },
    {
      field: 'createdAt',
    },
  ];

  selectedAccounts: IAccountResponse[] = [];

  onSelectionChanged(rows: IAccountResponse[]) {
    this.selectedAccounts = rows;
    console.log(rows);
  }

  getCustomer() {
    this.loading.set(true);

    this.commonService
      .get<ICustomerResponse[]>(Cust_url.ListCustomer)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => {
          this.customerOptions.set(
            res.map((customer) => ({
              label: `${customer.customerCode} - ${customer.firstName} ${customer.lastName}`,
              value: customer.customerCode,
            })),
          );
        },

        error: () => {
          this.message.error('Unable to load customers');
        },
      });
  }

  getAccounts() {
    this.commonService.get<IAccountResponse[]>(Account_url_api.listAccount).subscribe({
      next: (res) => {
        this.accountList = res;
      },
    });
  }

  submit() {
    if (this.openAccountForm.invalid) {
      this.openAccountForm.markAllAsTouched();

      this.message.warning('Please fill all required fields');

      return;
    }

    this.loading.set(true);

    this.commonService
      .post(Account_url_api.openAccount, this.openAccountForm.getRawValue())
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => {
          this.message.success('Account opened successfully');

          this.openAccountForm.reset({
            accountType: 'SAVINGS',
          });
        },

        error: () => {
          this.message.error('Unable to open account');
        },
      });
  }
}
