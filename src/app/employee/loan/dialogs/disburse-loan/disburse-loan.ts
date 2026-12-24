import { Component, Inject, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { CommonService } from '../../../../core/globals/common.service';
import { Loan_url } from '../../../../core/globals/global-api';

import { LoanResponse, DisburseLoanRequest } from '../../../../core/models/request';

import { FormField } from '../../../../shared/components/form/form-field/form-field';
import { PageCard } from '../../../../shared/components/page-card/page-card';
import { GlobalMessage } from '../../../../core/globals/global-message.';

@Component({
  selector: 'app-disburse-loan',
  standalone: true,
  imports: [ReactiveFormsModule, FormField, PageCard],
  templateUrl: './disburse-loan.html',
  styleUrl: './disburse-loan.scss',
})
export class DisburseLoan {
  private fb = inject(FormBuilder);
  private common = inject(CommonService);
  private message = inject(GlobalMessage);
  dialogRef = inject(MatDialogRef<DisburseLoan>);

  form: FormGroup;

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public loan: LoanResponse,
  ) {
    this.form = this.fb.group({
      loanNumber: [{ value: loan.loanNumber, disabled: true }],
      disbursedAmount: [loan.approvedAmount, Validators.required],
      remarks: ['Loan Disbursed', Validators.required],
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const body: DisburseLoanRequest = {
      loanNumber: this.loan.loanNumber,
      disbursedAmount: this.form.value.disbursedAmount,
      remarks: this.form.value.remarks,
    };

    this.common.post<LoanResponse>(Loan_url.disburse, body).subscribe({
      next: () => {
        this.message.Show_message('Loan Disbursed Successfully');
        this.dialogRef.close(true);
      },
      error: () => {
        this.message.Show_error('Unable to disburse loan');
      },
    });
  }

  close() {
    this.dialogRef.close(false);
  }
}