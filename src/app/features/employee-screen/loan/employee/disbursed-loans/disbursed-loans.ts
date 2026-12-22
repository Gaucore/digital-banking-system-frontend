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
import { CloseLoan } from '../../../../../employee/loan/dialogs/close-loan/close-loan';


@Component({
  selector: 'app-disbursed-loans',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, PageCard, AgGridAngular, LoanActionRenderer],
  templateUrl: './disbursed-loans.html',
  styleUrl: './disbursed-loans.scss',
})
export class DisbursedLoans {
  private common = inject(CommonService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private message = inject(GlobalMessageService);

  loading = signal(false);

  loans = signal<LoanResponse[]>([]);

  dummyLoans: LoanResponse[] = [
    {
      id: 1,
      loanNumber: 'LN1001',
      customerCode: 'CUST001',
      customerName: 'Rahul Sharma',
      loanType: 'Home Loan',
      loanAmount: 5000000,
      interestRate: 8.5,
      tenureMonths: 240,
      emiAmount: 43391,
      approvedAmount: 5000000,
      disbursedAmount: 5000000,
      remainingAmount: 4800000,
      status: 'DISBURSED',
      remarks: 'Loan Disbursed',
      approvedBy: 'EMP001',
      approvedAt: '2026-12-18T10:00:00',
      disbursedAt: '2026-12-20T11:00:00',
      createdAt: '2026-12-15T09:00:00',
    },
    {
      id: 2,
      loanNumber: 'LN1002',
      customerCode: 'CUST002',
      customerName: 'Priya Patel',
      loanType: 'Car Loan',
      loanAmount: 900000,
      interestRate: 9,
      tenureMonths: 60,
      emiAmount: 18676,
      approvedAmount: 900000,
      disbursedAmount: 900000,
      remainingAmount: 850000,
      status: 'DISBURSED',
      remarks: 'Loan Disbursed',
      approvedBy: 'EMP002',
      approvedAt: '2026-12-18T12:00:00',
      disbursedAt: '2026-12-20T14:00:00',
      createdAt: '2026-12-16T08:30:00',
    },
  ];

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
      field: 'disbursedAmount',
      headerName: 'Disbursed Amount',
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
        onClose: (data: LoanResponse) => this.openClose(data),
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
    this.loadDisbursedLoans();
  }

  loadDisbursedLoans() {
    this.loading.set(true);

    this.common.get<LoanResponse[]>(Loan_url.disburse).subscribe({
      next: (response) => {
        if (response && response.length > 0) {
          this.loans.set(response);
        } else {
          this.loans.set(this.dummyLoans);
        }
        this.loading.set(false);
      },

      error: () => {
        console.warn('Disbursed Loan API not available.');
        this.loans.set(this.dummyLoans);
        this.loading.set(false);
        this.message.error('Backend unavailable. Showing dummy data.');
      },
    });
  }

  openClose(loan: LoanResponse) {
    this.dialog
      .open(CloseLoan, {
        width: '650px',
        disableClose: true,
        data: loan,
      })
      .afterClosed()
      .subscribe((result) => {
        if (result) {
          this.loadDisbursedLoans();
        }
      });
  }

  viewLoan(loan: LoanResponse) {
    this.router.navigate(['/employee/loans', loan.loanNumber]);
  }
}
