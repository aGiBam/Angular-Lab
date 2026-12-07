import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { User } from '../models/user.model';
import { UserService } from '../services/user.service';

export const userResolver: ResolveFn<User | RedirectCommand> = (route) => {
  const userService = inject(UserService);
  const router = inject(Router);
  const id = route.paramMap.get('id') ?? '';

  return userService.fetchUserByIdAsync(id).pipe(
    map((user) => {
      if (!user) {
        userService.setLastResolverError(`User #${id} was not found. Redirected by userResolver.`);
        return new RedirectCommand(router.parseUrl('/routing-lab/guards-resolvers/users'));
      }
      return user;
    }),
    catchError((err: unknown) => {
      const message = err instanceof Error ? err.message : 'Unexpected resolver error.';
      userService.setLastResolverError(message);
      return of(new RedirectCommand(router.parseUrl('/routing-lab/guards-resolvers/users')));
    }),
  );
};
