import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-details',
  imports: [RouterLink],
  templateUrl: './user-details.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly routeData = toSignal(this.route.data);

  // Approach 1: withComponentInputBinding() binds resolve: { user: userResolver } directly to this signal input
  readonly user = input<User>();

  // Approach 2: Reading the same resolved data from ActivatedRoute.data
  protected readonly userFromRouteData = computed(
    () => this.routeData()?.['user'] as User | undefined,
  );
}
