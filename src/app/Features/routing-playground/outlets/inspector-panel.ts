import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-inspector-panel',
  imports: [],
  template: `
    <div class="p-4 rounded-lg bg-zinc-950 border border-rose-500/40 flex flex-col gap-3">
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs font-semibold text-rose-400">Inspector Named Outlet Active</span>
        <button
          type="button"
          (click)="close()"
          class="px-2.5 py-1 text-xs rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition-colors cursor-pointer"
        >
          Close
        </button>
      </div>
      <p class="text-xs text-zinc-300 leading-relaxed">
        This panel is rendered inside <code class="text-rose-400">&lt;router-outlet name="inspector" /&gt;</code>
        independently of the primary outlet.
      </p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InspectorPanelComponent {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  close(): void {
    void this.router.navigate([{ outlets: { inspector: null } }], {
      relativeTo: this.route.parent,
    });
  }
}
