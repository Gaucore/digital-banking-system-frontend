import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { PageCard } from '../../../../../shared/components/page-card/page-card';
import { PageHeader } from '../../../../../shared/components/page-header/page-header';
import { CommonService } from '../../../../../core/globals/common.service';
import { Loan_url } from '../../../../../core/globals/global-api';
import { LoanDashboardResponse } from '../../../../../core/models/response';


@Component({
  selector: 'app-loan-dashboard',
  imports: [PageCard, PageHeader],
  templateUrl: './loan_dashboard.html',
  styleUrl: './loan_dashboard.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoanDashboard implements OnInit {
  private commonService = inject(CommonService);
  dashboard = signal<LoanDashboardResponse | null>(null);
  loading = signal(false);

  ngOnInit(): void {
    this.getDashboard();
  }

  getDashboard(): void {
    this.loading.set(true);
    this.commonService.get<LoanDashboardResponse>(Loan_url.dashboard).subscribe({
      next: (response) => {
        this.dashboard.set(response);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }
}
