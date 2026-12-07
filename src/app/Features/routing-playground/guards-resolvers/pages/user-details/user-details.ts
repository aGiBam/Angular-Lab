import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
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

  // TODO: Observe how `user` arrives from `resolve: { user: userResolver }` in routing-playground.routes.ts.
  protected readonly user = computed(() => this.routeData()?.['user'] as User | undefined);
}
