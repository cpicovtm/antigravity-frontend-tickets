import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { UserProfile } from './models';

export const roleGuard = (allowed: UserProfile[]): CanActivateFn => {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    const profile = auth.profile() ?? auth.syncProfileFromToken();

    if (profile && allowed.includes(profile)) {
      return true;
    }

    return router.createUrlTree(['/tickets']);
  };
};
