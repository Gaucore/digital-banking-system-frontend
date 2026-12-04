import { inject } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';
import { TokenStorageService } from '../storage/token-storage.service';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const storage = inject(TokenStorageService);
  const router = inject(Router);
  const expectedRole = route.data['role'];
  const currentRole = storage.getRole();

  if (expectedRole === currentRole) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
