import { Component, Inject, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { CommonService } from '../../../../core/globals/common.service';
import { Loan_url } from '../../../../core/globals/global-api';

import { LoanResponse, CloseLoanRequest } from '../../../../core/models/request';

import { FormField } from '../../../../shared/components/form/form-field/form-field';
import { PageCard } from '../../../../shared/components/page-card/page-card';
import { GlobalMessage } from '../../../../core/globals/global-message.';

@Component({
  selector: 'app-close-loan',
  standalone: true,
  imports: [ReactiveFormsModule, FormField, PageCard],
  templateUrl: './close-loan.html',
  styleUrl: './close-loan.scss',
})
export class CloseLoan {
  private fb = inject(FormBuilder);
  private common = inject(CommonService);
  private message = inject(GlobalMessage);

  dialogRef = inject(MatDialogRef<CloseLoan>);

  form: FormGroup;

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public loan: LoanResponse,
  ) {
    this.form = this.fb.group({
      loanNumber: [{ value: loan.loanNumber, disabled: true }],
      remarks: ['Loan Closed Successfully', Validators.required],
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const body: CloseLoanRequest = {
      loanNumber: this.loan.loanNumber,
      remarks: this.form.value.remarks,
    };

    this.common.post<LoanResponse>(Loan_url.close, body).subscribe({
      next: () => {
        this.message.Show_message('Loan Closed Successfully');
        this.dialogRef.close(true);
      },
      error: () => {
        this.message.Show_error('Unable to close loan');
      },
    });
  }

  close() {
    this.dialogRef.close(false);
  }
}
