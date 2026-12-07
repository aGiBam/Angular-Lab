import { ChangeDetectionStrategy, Component, computed, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HasUnsavedChanges } from '../../guards/unsaved-changes.guard';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-edit-user',
  imports: [RouterLink],
  templateUrl: './edit-user.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditUserComponent implements HasUnsavedChanges {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);

  private readonly routeData = toSignal(this.route.data);
  protected readonly resolvedUser = linkedSignal(
    () => this.routeData()?.['user'] as User | undefined,
  );

  protected readonly name = linkedSignal(() => this.resolvedUser()?.name ?? '');
  protected readonly email = linkedSignal(() => this.resolvedUser()?.email ?? '');
  protected readonly department = linkedSignal(() => this.resolvedUser()?.department ?? '');

  protected readonly isDirty = computed(() => {
    const user = this.resolvedUser();
    if (!user) return false;
    return (
      this.name() !== user.name ||
      this.email() !== user.email ||
      this.department() !== user.department
    );
  });

  // Used by unsavedChangesGuard (CanDeactivateFn)
  hasUnsavedChanges(): boolean {
    return this.isDirty();
  }

  save(): void {
    const user = this.resolvedUser();
    if (!user) return;

    const changes = {
      name: this.name().trim(),
      email: this.email().trim(),
      department: this.department().trim(),
    };

    this.userService.updateUser(user.id, changes);
    this.resolvedUser.set({ ...user, ...changes });
    void this.router.navigate(['../'], { relativeTo: this.route });
  }
}
