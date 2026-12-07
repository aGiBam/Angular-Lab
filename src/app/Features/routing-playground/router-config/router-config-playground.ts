import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ConfigService } from '../config/config.service';

@Component({
  selector: 'app-router-config-playground',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './router-config-playground.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RouterConfigPlaygroundComponent {
  protected readonly configService = inject(ConfigService);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly viewTransitionsSupported = computed(() => {
    if (!isPlatformBrowser(this.platformId)) return false;
    return typeof document !== 'undefined' && 'startViewTransition' in document;
  });

  reloadConfig(url: string): void {
    this.configService.loadConfig(url).subscribe();
  }
}
