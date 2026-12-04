import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TokenStorageService {
  private readonly TOKEN = 'access_token';
  private readonly ROLE = 'role';

  saveToken(token: string): void {
    localStorage.setItem(this.TOKEN, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN);
  }

  saveRole(role: string): void {
    localStorage.setItem(this.ROLE, role);
  }

  getRole(): string | null {
    return localStorage.getItem(this.ROLE);
  }

  clear(): void {
    localStorage.removeItem(this.TOKEN);
    localStorage.removeItem(this.ROLE);
  }

  logout() {
    this.clear();
  }

  isLoggedIn() {
    return !!this.getToken();
  }
}
