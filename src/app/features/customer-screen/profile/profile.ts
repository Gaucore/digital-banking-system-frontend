import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonService } from '../../../core/globals/common.service';
import { CustomerProfileResponse } from '../../../core/models/response';
import { CustomerPortal_url } from '../../../core/globals/global-api';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Profile {
  private commonService = inject(CommonService);

  profile = signal<CustomerProfileResponse | null>(null);
  loading = signal(true);
  error = signal('');

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.loading.set(true);
    this.error.set('');
    this.commonService.get<CustomerProfileResponse>(CustomerPortal_url.profile).subscribe({
      next: (response) => {
        this.profile.set(response);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message ?? 'Your profile could not be loaded.');
        this.loading.set(false);
      },
    });
  }

  initials(p: CustomerProfileResponse): string {
    return `${p.firstName?.charAt(0) ?? ''}${p.lastName?.charAt(0) ?? ''}`.toUpperCase();
  }
}
