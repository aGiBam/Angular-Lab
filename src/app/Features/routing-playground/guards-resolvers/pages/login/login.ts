import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

const DEFAULT_RETURN_URL = '/routing-lab/guards-resolvers/users';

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

  private readonly queryParams = toSignal(this.route.queryParamMap);
  protected readonly rawReturnUrl = computed(() => this.queryParams()?.get('returnUrl') ?? '');

  protected readonly safeReturnUrl = computed(() => {
    const candidate = this.rawReturnUrl().trim();
    if (!candidate) return DEFAULT_RETURN_URL;

    const isInternalPath =
      candidate.startsWith('/') &&
      !candidate.startsWith('//') &&
      !candidate.includes('://');

    return isInternalPath ? candidate : DEFAULT_RETURN_URL;
  });

  handleLogin(): void {
    this.authService.login();
    void this.router.navigateByUrl(this.safeReturnUrl());
  }

  handleLogout(): void {
    this.authService.logout();
  }
}
