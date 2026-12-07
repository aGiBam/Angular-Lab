import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (_route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // TODO: Implement authentication check using authService.isAuthenticated().
  // If false, return router.createUrlTree(['/routing-lab/guards-resolvers/login'], { queryParams: { returnUrl: state.url } }).
  void authService;
  void router;
  void state;

  return true;
};
