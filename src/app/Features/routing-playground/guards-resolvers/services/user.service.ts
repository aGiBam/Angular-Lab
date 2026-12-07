import { Injectable, signal } from '@angular/core';
import { Observable, delay, map, of, tap } from 'rxjs';
import { User } from '../models/user.model';

const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Sara Ahmed',
    email: 'sara.ahmed@example.com',
    role: 'Admin',
    department: 'Engineering',
    bio: 'Leads frontend architecture and design systems.',
  },
  {
    id: '2',
    name: 'Omar Hassan',
    email: 'omar.hassan@example.com',
    role: 'Editor',
    department: 'Product',
    bio: 'Manages technical documentation and release notes.',
  },
  {
    id: '3',
    name: 'Laila Mostafa',
    email: 'laila.mostafa@example.com',
    role: 'Viewer',
    department: 'QA',
    bio: 'Focuses on end-to-end testing and accessibility audits.',
  },
];

@Injectable()
export class UserService {
  private readonly _users = signal<User[]>(MOCK_USERS);
  private readonly _isResolving = signal(false);
  private readonly _simulateError = signal(false);
  private readonly _lastResolverError = signal<string | null>(null);

  readonly users = this._users.asReadonly();
  readonly isResolving = this._isResolving.asReadonly();
  readonly simulateError = this._simulateError.asReadonly();
  readonly lastResolverError = this._lastResolverError.asReadonly();

  getUsers(): User[] {
    return this._users();
  }

  getUserById(id: string): User | undefined {
    return this._users().find((user) => user.id === id);
  }

  fetchUserByIdAsync(id: string): Observable<User | undefined> {
    this._isResolving.set(true);
    this._lastResolverError.set(null);

    return of(this.getUserById(id)).pipe(
      delay(250),
      map((user) => {
        if (this._simulateError()) {
          throw new Error(`Simulated API failure while resolving user #${id}.`);
        }
        return user;
      }),
      tap({
        next: () => this._isResolving.set(false),
        error: () => this._isResolving.set(false),
      }),
    );
  }

  setLastResolverError(message: string | null): void {
    this._lastResolverError.set(message);
  }

  toggleSimulateError(): void {
    this._simulateError.update((value) => !value);
  }

  updateUser(id: string, changes: Partial<Omit<User, 'id'>>): void {
    this._users.update((list) =>
      list.map((user) => (user.id === id ? { ...user, ...changes } : user)),
    );
  }
}
