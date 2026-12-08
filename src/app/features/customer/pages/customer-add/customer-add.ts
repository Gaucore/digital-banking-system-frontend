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
import { GlobalMessageService } from '../../../../core/globals/global-message.service';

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
    private message: GlobalMessageService,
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

      this.message.warning('Please fill all required fields');

      return;
    }

    this.commonService
      .post<ICustomerResponse>(Cust_url.addCustomer, this.customerForm.value)
      .subscribe({
        next: (res) => {
          this.message.success('Customer created successfully');
          this.customerForm.reset();
        },

        error: (err) => {
          this.message.error('Unable to create customer');
        },
      });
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
