import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators as V } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonService } from '../../../core/globals/common.service';
import { Employees_url } from '../../../core/globals/global-api';

type Field = [key: string, label: string, type: string, error: string];
const text = (...v: any[]) =>
  new FormControl('', { nonNullable: true, validators: [V.required, ...v] });

@Component({
  selector: 'app-employee-create',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './employee-create.html',
  styleUrl: './employee-create.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmployeeCreate {
  private api = inject(CommonService);
  private router = inject(Router);
  saving = signal(false);
  error = signal('');

  form = new FormGroup({
    firstName: text(V.maxLength(50)),
    lastName: text(V.maxLength(50)),
    email: text(V.email),
    mobileNumber: text(V.pattern(/^[6-9]\d{9}$/)),
    address: text(),
    designation: text(),
    branch: text(),
    salary: new FormControl<number | null>(null, [V.required, V.min(0)]),
    username: text(),
    password: text(V.minLength(8)),
  });

  sections: { title: string; fields: Field[] }[] = [
    {
      title: 'Personal details',
      fields: [
        ['firstName', 'First name', 'text', 'Enter a first name (up to 50 characters).'],
        ['lastName', 'Last name', 'text', 'Enter a last name (up to 50 characters).'],
        ['email', 'Email', 'email', 'Enter a valid email address.'],
        ['mobileNumber', 'Mobile number', 'tel', 'Enter 10 digits starting with 6 to 9.'],
        ['address', 'Address', 'text', 'Enter an address.'],
      ],
    },
    {
      title: 'Job details',
      fields: [
        ['designation', 'Designation', 'text', 'Enter a designation.'],
        ['branch', 'Branch', 'text', 'Enter a branch.'],
        ['salary', 'Salary (₹)', 'number', 'Enter a salary of 0 or more.'],
      ],
    },
    {
      title: 'Login access',
      fields: [
        ['username', 'Username', 'text', 'Enter a username.'],
        ['password', 'Password', 'password', 'Use at least 8 characters.'],
      ],
    },
  ];

  invalid(key: string) {
    const c = this.form.get(key)!;
    return c.touched && c.invalid;
  }

  save() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.saving.set(true);
    this.error.set('');
    this.api.post(Employees_url.create, this.form.getRawValue()).subscribe({
      next: () => this.router.navigate(['/admin/employees']),
      error: (e) => {
        this.saving.set(false);
        this.error.set(
          e.error?.message ?? 'Employee was not created. Check the details and try again.',
        );
      },
    });
  }
}
