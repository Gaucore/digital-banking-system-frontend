import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { filter } from 'rxjs';
import { MENU } from '../../../core/sidebar';
import { LayoutService } from '../../../core/services/layout.service';
import { SidebarMenu } from '../../../core/models/sidebar-menu';
import { TokenStorageService } from '../../../core/storage/token-storage.service';
import { EMPLOYEE_MENU } from '../../../core/employee-menu';
import { CUSTOMER_MENU } from '../../../core/customer-menu';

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

  private media = window.matchMedia('(max-width: 991px)');
  isMobile = signal(this.media.matches);
  // desktop: the toggle shrinks the sidebar. mobile: the same toggle opens the drawer.
  mini = computed(() => !this.isMobile() && this.layoutService.sidebarCollapsed());
  mobileOpen = computed(() => this.isMobile() && this.layoutService.sidebarCollapsed());

  constructor() {
    const onChange = (e: MediaQueryListEvent) => this.isMobile.set(e.matches);
    this.media.addEventListener('change', onChange);
    inject(DestroyRef).onDestroy(() => this.media.removeEventListener('change', onChange));

    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.close());
  }

  ngOnInit(): void {
    const menus: Record<string, SidebarMenu[]> = {
      ADMIN: MENU,
      EMPLOYEE: EMPLOYEE_MENU,
      CUSTOMER: CUSTOMER_MENU,
    };
    this.menu = menus[this.tokenService.getRole() ?? ''] ?? [];
  }

  close() {
    if (this.mobileOpen()) this.layoutService.toggleSidebar();
  }

  toggle(item: any) {
    item.expanded = !item.expanded;
  }
}
