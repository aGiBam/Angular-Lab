import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-outlets-playground',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './outlets-playground.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OutletsPlaygroundComponent {}
