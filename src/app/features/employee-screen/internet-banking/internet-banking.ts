import { Component, OnInit, signal } from '@angular/core';
import { PageHeader } from '../../../shared/components/page-header/page-header';
import { PageCard } from '../../../shared/components/page-card/page-card';
import { FormSelect } from '../../../shared/components/form/form-select/form-select';
import { FormField } from '../../../shared/components/form/form-field/form-field';
import { SelectOption } from '../../../core/models/select-option.model';
import { CommonService } from '../../../core/globals/common.service';
import { ICustomerResponse } from '../../../core/models/response';
import { Cust_url } from '../../../core/globals/global-api';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-internet-banking',
  imports: [PageHeader, PageCard, FormSelect, FormField, ReactiveFormsModule],
  templateUrl: './internet-banking.html',
  styleUrl: './internet-banking.scss',
  standalone: true,
})
export class InternetBanking implements OnInit {
  bankingForm!: FormGroup;
  customerOptions = signal<SelectOption[]>([]);
  constructor(
    private formbuilder: FormBuilder,
    private commonService: CommonService,
  ) {}

  ngOnInit(): void {
    this.bankingForm = this.formbuilder.group({
      customerCode: ['', Validators.required],
      username: ['', Validators.required],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
    });

    this.getCustomers();
  }

  getCustomers(): void {
    this.commonService.get<ICustomerResponse[]>(Cust_url.ListCustomer).subscribe((response) => {
      this.customerOptions.set(
        response.map((c) => ({
          label: `${c.customerCode} - ${c.firstName} ${c.lastName}`,
          value: c.customerCode,
        })),
      );
    });
  }

  submit() {}

  reset(): void {
    this.bankingForm.reset();
  }
}
