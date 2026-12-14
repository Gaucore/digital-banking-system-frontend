import { Component, Inject, OnInit } from '@angular/core';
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
export class Navbar implements OnInit {
  // layoutService = Inject(LayoutService);
  profileMenuOpen = false;

  imageUrl: string = '';

  constructor(
    public layoutService: LayoutService,
    private tokenStorage: TokenStorageService,
    private router: Router,
    private dialogService: DialogService,
  ) {}

  ngOnInit(): void {
    this.imageUrl = 'assets/images/user.png';
  }

  logout(): void {
    // this.dialogService.confirm('Logout', 'Do you want to logout?', 'Logout');
    this.tokenStorage.clear();
    this.router.navigate(['/login']);
  }

  toggleProfileMenu(): void {
    this.profileMenuOpen = !this.profileMenuOpen;
  }

  gotoProfile(){
    this.router.navigate(['/employee/profile'])
  }
}
