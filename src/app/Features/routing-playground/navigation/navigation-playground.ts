import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-navigation-playground',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './navigation-playground.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavigationPlaygroundComponent {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly currentQueryParams = toSignal(this.route.queryParams);

  navigateToSection(sectionId: string, tab: string): void {
    // TODO: Experiment with `relativeTo: this.route` and `queryParamsHandling: 'merge' | 'preserve'`.
    void this.router.navigate(['section', sectionId], {
      relativeTo: this.route,
      queryParams: { tab, source: 'navigate' },
    });
  }

  navigateByRawUrl(url: string): void {
    // TODO: Compare `navigateByUrl` (always takes an absolute URL string) with `router.navigate(...)`.
    void this.router.navigateByUrl(url);
  }
}
