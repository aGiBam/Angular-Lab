import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-outlet-child',
  imports: [],
  template: `
    <div class="p-4 rounded-lg bg-zinc-950 border border-zinc-800 flex flex-col gap-1">
      <span class="text-xs font-semibold text-emerald-400">Active Primary Child Component</span>
      <p class="text-sm text-zinc-200">{{ label() }}</p>
      <p class="text-xs text-zinc-400">
        Notice that the parent layout above and the named outlet beside/below remain mounted while this child swaps.
      </p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OutletChildComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly data = toSignal(this.route.data);

  protected readonly label = computed(
    () => (this.data()?.['label'] as string | undefined) ?? 'Child View',
  );
}
