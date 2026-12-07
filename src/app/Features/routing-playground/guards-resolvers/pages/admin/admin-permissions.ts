import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-admin-permissions',
  imports: [],
  template: `
    <div class="p-4 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-300">
      <strong class="text-white block mb-1">Admin Role Permissions</strong>
      Protected by the same parent <code>canActivateChild</code> guard without duplicating it on this child route.
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminPermissionsComponent {}
