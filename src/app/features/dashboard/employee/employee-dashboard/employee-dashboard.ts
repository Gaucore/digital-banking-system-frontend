import { DialogService } from './../../../../shared/components/dialogs/dialog.service';
import { Component } from '@angular/core';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { PageCard } from '../../../../shared/components/page-card/page-card';
import { CommonModule } from '@angular/common';
import { StatCard } from '../../../../shared/components/stat-card/stat-card';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { TableToolbar } from '../../../../shared/components/table-toolbar/table-toolbar';
import { ColDef } from 'ag-grid-community';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { Loading } from '../../../../shared/components/loading/loading';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { FormField } from '../../../../shared/components/form/form-field/form-field';
import { FormSelect } from '../../../../shared/components/form/form-select/form-select';

@Component({
  selector: 'app-employee-dashboard',
  imports: [
    CommonModule,
    PageHeader,
    StatCard,
    PageCard,
    StatusBadge,
    TableToolbar,
    DataTable,
    Loading,
    EmptyState,
    FormField,
    FormSelect,
  ],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.scss',
})
export class EmployeeDashboard {
  constructor(private dialogService: DialogService) {}

  onSearch(keyword: string) {
    console.log(keyword);
  }

  onRefresh() {
    console.log('Refresh');
  }

  onExport() {
    console.log('Export');
  }

  customers = [
    {
      customerNumber: 'C001',
      fullName: 'Rahul Sharma',
      email: 'rahul@gmail.com',
      status: 'ACTIVE',
    },
    {
      customerNumber: 'C002',
      fullName: 'Amit Kumar',
      email: 'amit@gmail.com',
      status: 'PENDING',
    },
    {
      customerNumber: 'C003',
      fullName: 'Rohit Verma',
      email: 'rohit@gmail.com',
      status: 'APPROVED',
    },
  ];

  customerColumns: ColDef[] = [
    {
      field: 'customerNumber',
      headerName: 'Customer ID',
    },

    {
      field: 'fullName',
      headerName: 'Customer Name',
    },

    {
      field: 'email',
      headerName: 'Email',
    },

    {
      field: 'status',
      headerName: 'Status',
    },
  ];

  viewCustomer(event: any) {
    console.log(event.data);
  }

  genderOptions = [
    { label: 'Male', value: 'MALE' },
    { label: 'Female', value: 'FEMALE' },
    { label: 'Other', value: 'OTHER' },
  ];

  loading = false;

  Delete() {
    this.dialogService
      .confirm('Delete Customer', 'Are you sure you want to delete this customer?')
      .subscribe((result) => {
        if (result) {
        }
      });
  }
}
