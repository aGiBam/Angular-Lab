import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-route-detail',
  imports: [],
  templateUrl: './route-detail.html',
})
export class RouteDetail {
  private readonly route = inject(ActivatedRoute);

  private readonly params = toSignal(this.route.paramMap);
  private readonly data = toSignal(this.route.data);

  readonly id = computed(() => this.params()?.get('id') ?? '');
  readonly resolvedInfo = computed(() => this.data()?.['itemData'] ?? '');
}
