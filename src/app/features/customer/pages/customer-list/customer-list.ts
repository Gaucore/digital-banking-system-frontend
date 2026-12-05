import { Component, OnInit } from '@angular/core';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { PageCard } from '../../../../shared/components/page-card/page-card';
import { DataTable } from '../../../../shared/components/data-table/data-table';
import { CommonService } from '../../../../core/globals/common.service';
import { ICustomerResponse } from '../../../../core/models/response';
import { Cust_url } from '../../../../core/globals/global-api';
import { ColDef } from 'ag-grid-community';

@Component({
  selector: 'app-customer-list',
  imports: [PageHeader, PageCard, DataTable],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.scss',
  standalone: true,
})
export class CustomerList implements OnInit {
  customerList: ICustomerResponse[] = [];

  constructor(private commanService: CommonService) {}

  ngOnInit(): void {
    this.getCustomer();
  }

  customerColumns: ColDef[] = [
    {
      field: 'customerCode',
      headerName: 'Customer Code',
      flex: 1,
    },
    {
      field: 'firstName',
      headerName: 'First Name',
      flex: 1,
    },
    {
      field: 'lastName',
      headerName: 'Last Name',
      flex: 1,
    },
    {
      field: 'email',
      headerName: 'Email',
      flex: 1.5,
    },
    {
      field: 'phone',
      headerName: 'Phone',
      flex: 1,
    },
    {
      field: 'gender',
      headerName: 'Gender',
      flex: 1,
    },
    {
      field: 'dateOfBirth',
      headerName: 'Date of Birth',
      flex: 1,
    },
    {
      field: 'address',
      headerName: 'Address',
      flex: 1.5,
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
    },
    {
      field: 'createdAt',
      headerName: 'Created At',
      flex: 1.5,
      valueFormatter: (params) => {
        if (!params.value) return '';
        return new Date(params.value).toLocaleDateString('en-GB');
      },
    },
  ];

  getCustomer() {
    this.commanService.get<ICustomerResponse[]>(Cust_url.ListCustomer).subscribe({
      next: (res) => {
        console.log('Response:', res);
        this.customerList = res;
      },
      error: (err) => {
        console.error('API Error:', err);
      },
      complete: () => {
        console.log('Completed');
      },
    });
  }
}
