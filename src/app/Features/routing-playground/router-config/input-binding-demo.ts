import { ChangeDetectionStrategy, Component, input, numberAttribute } from '@angular/core';

@Component({
  selector: 'app-input-binding-demo',
  imports: [],
  template: `
    <div class="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-col gap-3">
      <div class="flex items-center justify-between gap-2">
        <h4 class="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          withComponentInputBinding() Live Bound Inputs
        </h4>
        <span class="text-[11px] text-zinc-500">Child Route Activated</span>
      </div>

      <div class="grid gap-2 sm:grid-cols-2 text-xs">
        <div class="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
          <span class="text-zinc-400">Path Param (<code>itemId</code> string):</span>
          <div class="text-white font-mono mt-0.5">"{{ itemId() }}"</div>
        </div>

        <div class="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
          <span class="text-zinc-400">Transformed (<code>?count=</code> via <code>numberAttribute</code>):</span>
          <div class="text-emerald-400 font-mono mt-0.5">{{ numericCount() }} (typeof: number)</div>
        </div>

        <div class="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
          <span class="text-zinc-400">Query Param (<code>?tab=</code>):</span>
          <div class="text-white font-mono mt-0.5">"{{ tab() }}"</div>
        </div>

        <div class="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
          <span class="text-zinc-400">Matrix Param (<code>;mode=</code>):</span>
          <div class="text-white font-mono mt-0.5">"{{ mode() }}"</div>
        </div>

        <div class="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
          <span class="text-zinc-400">Static Route Data (<code>staticNote</code>):</span>
          <div class="text-white font-mono mt-0.5">"{{ staticNote() }}"</div>
        </div>

        <div class="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
          <span class="text-zinc-400">Resolver Data (<code>resolvedStamp</code>):</span>
          <div class="text-rose-300 font-mono mt-0.5">"{{ resolvedStamp() }}"</div>
        </div>

        <div class="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
          <span class="text-zinc-400">Precedence Collision (<code>sharedKey</code>):</span>
          <div class="text-amber-300 font-mono mt-0.5">"{{ sharedKey() }}"</div>
        </div>

        <div class="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
          <span class="text-zinc-400">Unmatched Input (<code>missingInput</code>):</span>
          <div class="text-zinc-300 font-mono mt-0.5">"{{ missingInput() }}"</div>
        </div>
      </div>

      <p class="text-[11px] text-zinc-400 leading-relaxed">
        Precedence order in Angular Router: <strong>Resolver / Static Data</strong> &gt;
        <strong>Path &amp; Matrix Params</strong> &gt; <strong>Query Params</strong>. When
        <code>?sharedKey=from-query</code> is present alongside route <code>data</code>, route
        <code>data</code> wins.
      </p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputBindingDemoComponent {
  readonly itemId = input.required<string>();
  readonly numericCount = input(0, {
    alias: 'count',
    transform: numberAttribute,
  });
  readonly tab = input<string>('default-tab');
  readonly mode = input<string>('default-mode');
  readonly staticNote = input<string>('');
  readonly resolvedStamp = input<string>('');
  readonly sharedKey = input<string>('not-provided');
  readonly missingInput = input<string>('fallback-default');
}
