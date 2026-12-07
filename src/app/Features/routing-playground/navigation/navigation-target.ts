import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-navigation-target',
  imports: [],
  template: `
    <div class="p-4 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col gap-2">
      <div class="text-xs font-semibold text-rose-400">Active Child Route Target</div>
      <div class="grid gap-2 sm:grid-cols-2 text-xs">
        <div class="text-zinc-200">
          Path Param (<code class="text-emerald-400">sectionId</code>):
          <strong>{{ sectionId() || 'none' }}</strong>
        </div>
        <div class="text-zinc-200">
          Matrix Params:
          <code class="text-sky-400">{{ matrixSummary() }}</code>
        </div>
        <div class="text-zinc-200">
          Query Params:
          <code class="text-amber-300">{{ querySummary() }}</code>
        </div>
        <div class="text-zinc-200">
          Fragment (<code class="text-rose-300">#</code>):
          <strong>{{ fragment() || 'none' }}</strong>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavigationTargetComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap);
  private readonly queryParams = toSignal(this.route.queryParamMap);
  protected readonly fragment = toSignal(this.route.fragment);

  protected readonly sectionId = computed(() => this.params()?.get('sectionId') ?? '');
  protected readonly matrixSummary = computed(() => {
    const pm = this.params();
    if (!pm) return 'none';
    const matrixKeys = pm.keys.filter((key) => key !== 'sectionId');
    if (matrixKeys.length === 0) return 'none';
    return matrixKeys.map((key) => `${key}=${pm.get(key)}`).join('; ');
  });
  protected readonly querySummary = computed(() => {
    const qp = this.queryParams();
    if (!qp || qp.keys.length === 0) return 'none';
    return qp.keys.map((key) => `${key}=${qp.get(key)}`).join('&');
  });
}
