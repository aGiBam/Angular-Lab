import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { filter, map, startWith } from 'rxjs';

@Component({
  selector: 'app-navigation-playground',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './navigation-playground.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavigationPlaygroundComponent {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  navigateToSection(sectionId: string, tab: string, mergeQuery = false): void {
    void this.router.navigate(['section', sectionId], {
      relativeTo: this.route,
      queryParams: { tab, source: 'navigate' },
      queryParamsHandling: mergeQuery ? 'merge' : '',
      fragment: 'section-notes',
    });
  }

  navigateWithReturnUrl(): void {
    void this.router.navigate(['../guards-resolvers/login'], {
      relativeTo: this.route,
      queryParams: { returnUrl: this.router.url },
    });
  }

  navigateByRawUrl(url: string): void {
    void this.router.navigateByUrl(url);
  }
}
