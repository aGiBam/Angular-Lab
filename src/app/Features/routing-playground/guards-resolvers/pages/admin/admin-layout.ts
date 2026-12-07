import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="p-5 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col gap-4">
      <div class="flex flex-col gap-1">
        <span class="text-xs font-semibold uppercase tracking-wider text-amber-400">
          CanActivateChild Protected Group
        </span>
        <h3 class="text-base font-bold text-white">Admin Console</h3>
        <p class="text-xs text-zinc-400">
          Both child routes below are protected by a single <code>canActivateChild: [adminChildGuard]</code> on
          their parent route.
        </p>
      </div>

      <div class="flex flex-wrap gap-2">
        <a
          routerLink="audit"
          routerLinkActive="bg-amber-600 text-white border-amber-500"
          class="px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-700 text-zinc-300 hover:bg-zinc-800 transition-colors"
        >
          Audit Log
        </a>
        <a
          routerLink="permissions"
          routerLinkActive="bg-amber-600 text-white border-amber-500"
          class="px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-700 text-zinc-300 hover:bg-zinc-800 transition-colors"
        >
          Permissions
        </a>
      </div>

      <router-outlet />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminLayoutComponent {}
