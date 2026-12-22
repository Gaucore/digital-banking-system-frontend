import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Sidebar } from '../../shared/components/sidebar/sidebar';
import { Navbar } from '../../shared/components/navbar/navbar';
import { Footer } from '../../shared/components/footer/footer';
import { CUSTOMER_BOTTOM_MENU } from '../../core/customer-menu';

const SHORT: Record<string, string> = {
  Dashboard: 'Home',
  'My Accounts': 'Accounts',
  Transactions: 'History',
};

@Component({
  selector: 'app-customer-layout',
  imports: [Sidebar, Navbar, RouterOutlet, RouterLink, RouterLinkActive, Footer],
  templateUrl: './customer-layout.html',
  styleUrl: './customer-layout.scss',
})
export class CustomerLayout {
  // your 4 bottom items, with the raised Menu button in the middle
  private items = CUSTOMER_BOTTOM_MENU.map((m) => ({
    route: m.route,
    icon: m.icon,
    label: SHORT[m.title] ?? m.title,
  }));
  tabs = [
    ...this.items.slice(0, 2),
    { route: '/customer/menu', icon: 'grid_view', label: 'Menu' },
    ...this.items.slice(2),
  ];
}
