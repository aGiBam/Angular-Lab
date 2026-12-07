import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { filter, map, startWith } from 'rxjs';

interface OutletEventLog {
  outlet: string;
  event: 'activate' | 'deactivate';
  componentName: string;
}

@Component({
  selector: 'app-outlets-playground',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './outlets-playground.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OutletsPlaygroundComponent {
  private readonly router = inject(Router);

  protected readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  protected readonly eventLogs = signal<OutletEventLog[]>([]);

  onOutletEvent(outlet: string, event: 'activate' | 'deactivate', instance: object): void {
    const componentName = instance?.constructor?.name || 'Component';
    this.eventLogs.update((logs) => [{ outlet, event, componentName }, ...logs].slice(0, 6));
  }
}
