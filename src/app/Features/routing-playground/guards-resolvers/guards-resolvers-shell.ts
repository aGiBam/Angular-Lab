import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';
import { UserService } from './services/user.service';

@Component({
  selector: 'app-guards-resolvers-shell',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './guards-resolvers-shell.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuardsResolversShell {
  protected readonly authService = inject(AuthService);
  protected readonly userService = inject(UserService);
}
