import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-admin-audit',
  imports: [],
  template: `
    <div class="p-4 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-300">
      <strong class="text-white block mb-1">Admin Audit Log</strong>
      Access granted because both <code>isAuthenticated()</code> and <code>isAdmin()</code> are true.
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminAuditComponent {}
