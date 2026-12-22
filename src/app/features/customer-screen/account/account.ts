import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CustomerPortalService } from '../dashboard/customer-portal.service';

import { Account } from '../../../core/models/response';

@Component({
  selector: 'app-my-accounts',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './account.html',
  styleUrl: './account.scss',
})
export class MyAccountsComponent implements OnInit {
  private service = inject(CustomerPortalService);
  accounts = signal<Account[]>([]);
  total = computed(() => this.accounts().reduce((sum, a) => sum + Number(a.balance), 0));

  state = signal('Loading accounts...');
  copied = signal('');

  ngOnInit(): void {
    this.service.accounts().subscribe({
      next: (res) => {
        this.accounts.set(res);

        if (res.length === 0) {
          this.state.set('No accounts found.');
        }
      },
      error: () => {
        this.state.set('Unable to load accounts.');
      },
    });
  }

  copy(accountNo: string): void {
    navigator.clipboard.writeText(accountNo).then(() => {
      this.copied.set(accountNo);
    });
  }

  inr(value: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(value);
  }
}
