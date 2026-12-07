import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminChildGuard: CanActivateChildFn = (_childRoute, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated() && authService.isAdmin()) {
    return true;
  }

  if (!authService.isAuthenticated()) {
    return router.createUrlTree(['/routing-lab/guards-resolvers/login'], {
      queryParams: { returnUrl: state.url },
    });
  }

  return router.createUrlTree(['/routing-lab/guards-resolvers/users']);
};
