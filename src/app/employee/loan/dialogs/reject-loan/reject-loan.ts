import { Component, Inject, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { CommonService } from '../../../../core/globals/common.service';
import { GlobalMessageService } from '../../../../core/globals/global-message.service';
import { Loan_url } from '../../../../core/globals/global-api';

import { LoanResponse } from '../../../../core/models/request';

import { FormField } from '../../../../shared/components/form/form-field/form-field';
import { PageCard } from '../../../../shared/components/page-card/page-card';

@Component({
  selector: 'app-reject-loan',
  standalone: true,
  imports: [ReactiveFormsModule, FormField, PageCard],
  templateUrl: './reject-loan.html',
  styleUrl: './reject-loan.scss',
})
export class RejectLoan {
  private fb = inject(FormBuilder);
  private common = inject(CommonService);
  private message = inject(GlobalMessageService);

  dialogRef = inject(MatDialogRef<RejectLoan>);

  form!: FormGroup;

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public loan: LoanResponse,
  ) {
    this.form = this.fb.group({
      loanNumber: [loan.loanNumber, Validators.required],
      remarks: ['', Validators.required],
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.common.post(Loan_url.reject, this.form.getRawValue()).subscribe({
      next: () => {
        this.message.success('Loan Rejected Successfully');
        this.dialogRef.close(true);
      },
      error: () => {
        this.message.error('Unable to reject loan');
      },
    });
  }

  close() {
    this.dialogRef.close(false);
  }
}
