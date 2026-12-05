import { Component, OnInit } from '@angular/core';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { PageCard } from '../../../../shared/components/page-card/page-card';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '../../../../shared/components/form/form-field/form-field';
import { FormSelect } from '../../../../shared/components/form/form-select/form-select';
import { CommonService } from '../../../../core/globals/common.service';
import { Cust_url } from '../../../../core/globals/global-api';
import { ICustomerResponse } from '../../../../core/models/response';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-customer-add',
  imports: [PageHeader, PageCard, ReactiveFormsModule, FormField, FormSelect],
  standalone: true,
  templateUrl: './customer-add.html',
  styleUrl: './customer-add.scss',
})
export class CustomerAdd implements OnInit {
  customerForm!: FormGroup;

  constructor(
    private formbuilder: FormBuilder,
    private commonService: CommonService,
    private toastr: ToastrService,
  ) {}

  ngOnInit(): void {
    this.customerForm = this.formbuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      gender: ['', Validators.required],
      address: ['', Validators.required],
    });
  }

  createCustomer() {
    if (this.customerForm.invalid) {
      this.customerForm.markAllAsTouched();
      return;
    }

    let jsonin = {
      ...this.customerForm.value,
    };

    this.commonService.post<ICustomerResponse>(Cust_url.addCustomer, jsonin).subscribe((res) => {
      this.toastr.success('added successfully');
    });

    console.log(this.customerForm.value);
  }

  reset() {
    this.customerForm.reset();
  }

  genderOptions = [
    { label: 'Male', value: 'MALE' },
    { label: 'Female', value: 'FEMALE' },
    { label: 'Other', value: 'OTHER' },
  ];
}
