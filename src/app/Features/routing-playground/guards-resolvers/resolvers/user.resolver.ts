import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { User } from '../models/user.model';
import { UserService } from '../services/user.service';

export const userResolver: ResolveFn<User | undefined> = (route) => {
  const userService = inject(UserService);
  const id = route.paramMap.get('id') ?? '';

  // TODO: Handle missing users (e.g., redirect back to '/routing-lab/guards-resolvers/users' or return EMPTY)
  // or simulate an async delay to observe how ResolveFn blocks route activation until data is ready.
  return userService.getUserById(id);
};
