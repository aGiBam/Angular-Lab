import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-routing-overview',
  imports: [RouterLink],
  templateUrl: './routing-overview.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoutingOverviewComponent {}
