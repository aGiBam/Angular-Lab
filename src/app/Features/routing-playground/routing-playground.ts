import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-routing-playground',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './routing-playground.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoutingPlaygroundComponent {}
