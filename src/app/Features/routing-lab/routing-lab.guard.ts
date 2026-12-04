import { signal } from '@angular/core';
import { CanActivateFn } from '@angular/router';

// Shared toggle so the user can test allowing/blocking navigation live from the UI
export const canAccessDetail = signal(true);

export const routingLabGuard: CanActivateFn = () => {
  return canAccessDetail();
};
