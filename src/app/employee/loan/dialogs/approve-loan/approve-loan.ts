import { Component, Inject, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { CommonService } from '../../../../core/globals/common.service';
import { GlobalMessageService } from '../../../../core/globals/global-message.service';
import { Loan_url } from '../../../../core/globals/global-api';

import { LoanResponse, ApproveLoanRequest } from '../../../../core/models/request';

import { FormField } from '../../../../shared/components/form/form-field/form-field';
import { PageCard } from '../../../../shared/components/page-card/page-card';

@Component({
  selector: 'app-approve-loan',
  standalone: true,
  imports: [ReactiveFormsModule, FormField, PageCard],
  templateUrl: './approve-loan.html',
  styleUrl: './approve-loan.scss',
})
export class ApproveLoan {
  private fb = inject(FormBuilder);

  private common = inject(CommonService);

  private message = inject(GlobalMessageService);

  dialogRef = inject(MatDialogRef<ApproveLoan>);

  form!: FormGroup;

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public loan: LoanResponse,
  ) {
    this.form = this.fb.group({
      loanNumber: [loan.loanNumber, Validators.required],
      approvedAmount: [loan.loanAmount, Validators.required],
      interestRate: [9, Validators.required],
      tenureMonths: [loan.tenureMonths, Validators.required],
      remarks: ['Approved'],
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const body = this.form.getRawValue() as ApproveLoanRequest;

    this.common.post<LoanResponse>(Loan_url.approve, body).subscribe({
      next: () => {
        this.message.success('Loan Approved Successfully');
        this.dialogRef.close(true);
      },
      error: () => {
        this.message.error('Unable to approve loan');
      },
    });
  }

  close() {
    this.dialogRef.close(false);
  }
}
