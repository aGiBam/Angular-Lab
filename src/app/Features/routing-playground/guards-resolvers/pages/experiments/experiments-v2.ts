import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-experiments-v2',
  imports: [],
  template: `
    <div class="p-5 rounded-xl bg-emerald-950/30 border border-emerald-500/40 flex flex-col gap-2">
      <span class="text-xs font-semibold uppercase tracking-wider text-emerald-400">
        CanMatch Matched: Experimental V2 Route
      </span>
      <h3 class="text-base font-bold text-white">Users Experiments V2 (Beta)</h3>
      <p class="text-xs text-zinc-300 leading-relaxed">
        The first <code>path: 'experiments'</code> route had <code>canMatch: [experimentalUiMatchGuard]</code> which
        returned <code>true</code>. Toggle the Experimental Flag off and re-navigate to see the Router fall back to
        the second <code>path: 'experiments'</code> route.
      </p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperimentsV2Component {}
