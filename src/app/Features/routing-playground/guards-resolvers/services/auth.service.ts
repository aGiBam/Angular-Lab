import { Injectable, signal } from '@angular/core';

@Injectable()
export class AuthService {
  private readonly _isAuthenticated = signal(false);
  private readonly _isAdmin = signal(false);
  private readonly _experimentalUiEnabled = signal(true);

  readonly isAuthenticated = this._isAuthenticated.asReadonly();
  readonly isAdmin = this._isAdmin.asReadonly();
  readonly experimentalUiEnabled = this._experimentalUiEnabled.asReadonly();

  login(): void {
    this._isAuthenticated.set(true);
  }

  logout(): void {
    this._isAuthenticated.set(false);
    this._isAdmin.set(false);
  }

  toggleAuth(): void {
    this._isAuthenticated.update((value) => !value);
  }

  toggleAdmin(): void {
    this._isAdmin.update((value) => !value);
  }

  toggleExperimentalUi(): void {
    this._experimentalUiEnabled.update((value) => !value);
  }
}
