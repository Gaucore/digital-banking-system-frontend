
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { PageCard } from '../../../shared/components/page-card/page-card';
import { PageHeader } from '../../../shared/components/page-header/page-header';
import { CommonService } from '../../../core/globals/common.service';
import { Employees_url } from '../../../core/globals/global-api';
import { EmployeeResponse } from '../../../core/models/response';

@Component({
  selector: 'app-employee-profile',
  imports: [PageCard, PageHeader, JsonPipe],
  templateUrl: './employee-profile.html',
  styleUrl: './employee-profile.scss',
  standalone: true,
})
export class EmployeeProfile implements OnInit {
  employee = {} as EmployeeResponse;

  loading = false;

  constructor(
    private commonService: CommonService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.getProfile();
  }

  getProfile(): void {
    this.loading = true;

    this.commonService.get<EmployeeResponse>(Employees_url.profile).subscribe({
      next: (response) => {
        this.employee = response;
        console.log(this.employee);
        this.cdr.detectChanges();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }
}
