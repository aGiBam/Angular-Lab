import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-navigation-target',
  imports: [],
  template: `
    <div class="p-4 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col gap-2">
      <div class="text-xs font-semibold text-rose-400">Active Child Route Target</div>
      <div class="text-sm text-zinc-200">
        Route Param <code class="text-emerald-400">sectionId</code>:
        <strong>{{ sectionId() || 'none' }}</strong>
      </div>
      <div class="text-xs text-zinc-400">
        Query Params:
        <code class="text-zinc-200">{{ querySummary() }}</code>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavigationTargetComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap);
  private readonly queryParams = toSignal(this.route.queryParamMap);

  protected readonly sectionId = computed(() => this.params()?.get('sectionId') ?? '');
  protected readonly querySummary = computed(() => {
    const qp = this.queryParams();
    if (!qp || qp.keys.length === 0) return 'none';
    return qp.keys.map((key) => `${key}=${qp.get(key)}`).join(', ');
  });
}
