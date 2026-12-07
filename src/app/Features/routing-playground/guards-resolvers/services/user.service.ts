import { Injectable, signal } from '@angular/core';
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
  readonly users = this._users.asReadonly();

  getUsers(): User[] {
    return this._users();
  }

  getUserById(id: string): User | undefined {
    return this._users().find((user) => user.id === id);
  }

  updateUser(id: string, changes: Partial<Omit<User, 'id'>>): void {
    this._users.update((list) =>
      list.map((user) => (user.id === id ? { ...user, ...changes } : user)),
    );
  }
}
