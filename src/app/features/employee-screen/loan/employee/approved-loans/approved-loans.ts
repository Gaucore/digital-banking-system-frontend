import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';

import { MatDialog } from '@angular/material/dialog';
import { PageHeader } from '../../../../../shared/components/page-header/page-header';
import { PageCard } from '../../../../../shared/components/page-card/page-card';
import { LoanActionRenderer } from '../../../../../shared/components/ag-grid/loan-action-renderer/loan-action-renderer';
import { CommonService } from '../../../../../core/globals/common.service';
import { GlobalMessageService } from '../../../../../core/globals/global-message.service';
import { LoanResponse } from '../../../../../core/models/request';
import { Loan_url } from '../../../../../core/globals/global-api';
import { DisburseLoan } from '../../../../../employee/loan/dialogs/disburse-loan/disburse-loan';



@Component({
  selector: 'app-approved-loans',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, PageCard, AgGridAngular, LoanActionRenderer],
  templateUrl: './approved-loans.html',
  styleUrl: './approved-loans.scss',
})
export class ApprovedLoans {
  private common = inject(CommonService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private message = inject(GlobalMessageService);

  loading = signal(false);

  loans = signal<LoanResponse[]>([]);

  columnDefs: ColDef[] = [
    {
      field: 'loanNumber',
      headerName: 'Loan No',
    },
    {
      field: 'customerCode',
      headerName: 'Customer Code',
    },
    {
      field: 'customerName',
      headerName: 'Customer',
    },
    {
      field: 'loanType',
      headerName: 'Loan Type',
    },
    {
      field: 'approvedAmount',
      headerName: 'Approved Amount',
    },
    {
      field: 'interestRate',
      headerName: 'Interest (%)',
    },
    {
      field: 'tenureMonths',
      headerName: 'Tenure',
    },
    {
      field: 'status',
      headerName: 'Status',
    },
    {
      headerName: 'Actions',
      width: 260,
      sortable: false,
      filter: false,
      cellRenderer: LoanActionRenderer,
      cellRendererParams: {
        onDisburse: (data: LoanResponse) => this.openDisburse(data),
        onView: (data: LoanResponse) => this.viewLoan(data),
      },
    },
  ];

  defaultColDef: ColDef = {
    sortable: true,
    filter: true,
    floatingFilter: true,
    resizable: true,
    flex: 1,
  };

  ngOnInit() {
    this.loadApprovedLoans();
  }

  loadApprovedLoans() {
    this.loading.set(true);

    this.common.get<LoanResponse[]>(Loan_url.approve).subscribe({
      next: (response) => {
        this.loans.set(response);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.message.error('Unable to load approved loans');
      },
    });
  }

  openDisburse(loan: LoanResponse) {
    this.dialog
      .open(DisburseLoan, {
        width: '700px',
        disableClose: true,
        data: loan,
      })
      .afterClosed()
      .subscribe((result) => {
        if (result) {
          this.loadApprovedLoans();
        }
      });
  }

  viewLoan(loan: LoanResponse) {
    this.router.navigate(['/employee/loans', loan.loanNumber]);
  }
}
