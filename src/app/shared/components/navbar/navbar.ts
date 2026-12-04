import { Component, Inject } from '@angular/core';
import { LayoutService } from '../../../core/services/layout.service';
import { TokenStorageService } from '../../../core/storage/token-storage.service';
import { Router } from '@angular/router';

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
  ) {}

  logout(): void {
    this.tokenStorage.clear();
    this.router.navigate(['/login']);
  }
}
