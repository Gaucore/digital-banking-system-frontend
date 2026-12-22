import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TokenStorageService } from '../../../core/storage/token-storage.service'; // check path
import { CUSTOMER_MENU } from '../../../core/customer-menu'; // check path
import { CustomerPortalService } from '../dashboard/customer-portal.service';
import { Profile } from '../../../core/models/response';

@Component({
  selector: 'app-customer-menu',
  imports: [RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class Menu implements OnInit {
  private service = inject(CustomerPortalService);
  private tokens = inject(TokenStorageService);
  private router = inject(Router);

  menu = CUSTOMER_MENU;
  profile = signal<Profile | null>(null);
  hints: Record<string, string> = {
    Dashboard: 'Balance and recent activity',
    'My Accounts': 'Balances and account numbers',
    Transfer: 'Send money',
    Transactions: 'Your payment history',
    'Fixed Deposit': 'Save for a fixed term',
    Loan: 'Your loans and repayments',
    Profile: 'Your personal details',
  };

  ngOnInit() {
    this.service.profile().subscribe({ next: (p) => this.profile.set(p), error: () => {} });
  }

  logout() {
    this.tokens.clear();
    this.router.navigate(['/login']);
  }
}