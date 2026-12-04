import { Router } from '@angular/router';
import { TokenStorageService } from '../storage/token-storage.service';
import { JwtService } from './jwt.service';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn:'root'
})

export class SessionService {
  constructor(
    private storage: TokenStorageService,
    private jwt: JwtService,
    private router: Router,
  ) {}

  initializeSession(): void {
    const token = this.storage.getToken();

    if (!token) {
      return;
    }

    if (this.jwt.isExpired(token)) {
      this.storage.clear();
      this.router.navigate(['/login']);
    }
  }
}
