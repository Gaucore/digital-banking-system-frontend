import {
  Component,
  computed,
  inject,
  OnInit,
  signal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CommonService } from '../../../core/globals/common.service';
import { Employees_url } from '../../../core/globals/global-api';
import { EmployeeResponse } from '../../../core/models/response';

@Component({
  selector: 'app-employee-list',
  imports: [DatePipe, DecimalPipe, RouterLink],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmployeeList {
  private api = inject(CommonService);

  private router = inject(Router);

  all = signal<EmployeeResponse[]>([]);
  query = signal('');
  state = signal('Loading employees');
  rows = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.all().filter((e) =>
      [e.fullName, e.employeeCode, e.branch, e.designation, e.email]
        .join(' ')
        .toLowerCase()
        .includes(q),
    );
  });
  stats = computed(() => [
    ['Employees', this.all().length],
    ['Active', this.all().filter((e) => e.status === 'ACTIVE').length],
    ['Branches', new Set(this.all().map((e) => e.branch)).size],
  ]);

  ngOnInit() {
    this.api.get<EmployeeResponse[]>(Employees_url.list).subscribe({
      next: (r) => {
        this.all.set(r);
        this.state.set('No employees found.');
      },
      error: () => this.state.set('Employees could not load. Refresh to try again.'),
    });
  }

  navigate(){
    this.router.navigate(['/admin/employeecreate'])
  }
}
