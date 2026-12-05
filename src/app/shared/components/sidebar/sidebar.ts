import { Component, inject, OnInit } from '@angular/core';
import { MENU } from '../../../core/sidebar';
import { LayoutService } from '../../../core/services/layout.service';
import { SidebarMenu } from '../../../core/models/sidebar-menu';
import { TokenStorageService } from '../../../core/storage/token-storage.service';
import { EMPLOYEE_MENU } from '../../../core/employee-menu';
import { CUSTOMER_MENU } from '../../../core/customer-menu';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar implements OnInit {
  layoutService = inject(LayoutService);
  tokenService = inject(TokenStorageService);

  menu: SidebarMenu[] = [];

  constructor() {}

  ngOnInit(): void {
    const role = this.tokenService.getRole();
    switch (role) {
      case 'ADMIN':
        this.menu = MENU;
        break;

      case 'EMPLOYEE':
        this.menu = EMPLOYEE_MENU;
        break;

      case 'CUSTOMER':
        this.menu = CUSTOMER_MENU;
        break;

      default:
        this.menu = [];
    }
  }

  toggle(item: any) {
    item.expanded = !item.expanded;
  }
}
