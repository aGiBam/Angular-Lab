import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  protected readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  handleLogin(): void {
    this.authService.login();

    // TODO: Read `returnUrl` from `this.route.snapshot.queryParamMap.get('returnUrl')`
    // and navigate back to the blocked route after login.
    void this.router;
    void this.route;
  }

  handleLogout(): void {
    this.authService.logout();
  }
}
