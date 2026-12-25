import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LayoutService } from '../../../core/services/layout.service';
import { TokenStorageService } from '../../../core/storage/token-storage.service';
import { CommonService } from '../../../core/globals/common.service';
import { Profile_url } from '../../../core/globals/global-api';

// employees send fullName, customers send firstName and lastName
interface UserProfile {
  fullName?: string;
  firstName?: string;
  lastName?: string;
  username?: string;
}

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements OnInit {
  layoutService = inject(LayoutService);
  private tokenStorage = inject(TokenStorageService);
  private router = inject(Router);
  private api = inject(CommonService);

  private role = this.tokenStorage.getRole() ?? '';
  roleLabel = this.role.charAt(0) + this.role.slice(1).toLowerCase();
  profilePage = (
    { EMPLOYEE: '/employee/profile', CUSTOMER: '/customer/profile' } as Record<string, string>
  )[this.role];

  name = signal('');
  profileMenuOpen = false;
  imageUrl = 'assets/images/user.png';

  ngOnInit(): void {
    const url = Profile_url[this.role];
    if (!url) {
      this.name.set(this.roleLabel); // no profile API for this role
      return;
    }
    this.api.get<UserProfile>(url).subscribe({
      next: (p) =>
        this.name.set(
          p.fullName ||
            `${p.firstName ?? ''} ${p.lastName ?? ''}`.trim() ||
            p.username ||
            this.roleLabel,
        ),
      error: () => this.name.set(this.roleLabel),
    });
  }

  toggleProfileMenu(): void {
    this.profileMenuOpen = !this.profileMenuOpen;
  }

  gotoProfile(): void {
    this.profileMenuOpen = false;
    this.router.navigate([this.profilePage]);
  }

  logout(): void {
    this.tokenStorage.clear();
    this.router.navigate(['/login']);
  }
}
