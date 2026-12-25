import { DatePipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CommonService } from '../../../core/globals/common.service';
import { Employees_url } from '../../../core/globals/global-api';
import { EmployeeResponse } from '../../../core/models/response';

@Component({
  selector: 'app-employee-profile',
  imports: [DatePipe],
  templateUrl: './employee-profile.html',
  styleUrl: './employee-profile.scss',
})
export class EmployeeProfile implements OnInit {
  private api = inject(CommonService);
  employee = signal<EmployeeResponse | null>(null);
  state = signal('Loading profile');

  groups = computed(() => {
    const e = this.employee();
    return e
      ? [
          { title: 'Personal', rows: [['Email', e.email], ['Mobile', e.mobileNumber], ['Address', e.address]] },
          { title: 'Account', rows: [['Username', e.username], ['Role', e.role], ['Status', e.status]] },
        ]
      : [];
  });

  ngOnInit() {
    this.api.get<EmployeeResponse>(Employees_url.profile).subscribe({
      next: (r) => this.employee.set(r),
      error: () => this.state.set('Profile could not load. Refresh to try again.'),
    });
  }
}
