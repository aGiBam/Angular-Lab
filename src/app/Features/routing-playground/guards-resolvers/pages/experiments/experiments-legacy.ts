import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-experiments-legacy',
  imports: [],
  template: `
    <div class="p-5 rounded-xl bg-zinc-900 border border-zinc-700 flex flex-col gap-2">
      <span class="text-xs font-semibold uppercase tracking-wider text-amber-400">
        CanMatch Fallback: Legacy Route
      </span>
      <h3 class="text-base font-bold text-white">Users Experiments (Stable Fallback)</h3>
      <p class="text-xs text-zinc-300 leading-relaxed">
        <code>experimentalUiMatchGuard</code> returned <code>false</code>, so Angular Router skipped the V2 route and
        matched this second route with the exact same path <code>'experiments'</code>.
      </p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperimentsLegacyComponent {}
