import { Component, Inject } from '@angular/core';
import { LayoutService } from '../../../core/services/layout.service';
import { TokenStorageService } from '../../../core/storage/token-storage.service';
import { Router } from '@angular/router';
import { DialogService } from '../dialogs/dialog.service';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  // layoutService = Inject(LayoutService);

  constructor(
    public layoutService: LayoutService,
    private tokenStorage: TokenStorageService,
    private router: Router,
    private dialogService: DialogService,
  ) {}

  logout(): void {
    this.dialogService.confirm(
      'Logout',
      'Do you want to logout?',
      'Logout',
    );
    this.tokenStorage.clear();
    this.router.navigate(['/login']);
  }
}
