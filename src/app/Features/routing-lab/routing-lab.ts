import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TopicLab } from '../../Shared/topic-lab/topic-lab';
import { canAccessDetail } from './routing-lab.guard';

@Component({
  selector: 'app-routing-lab',
  imports: [TopicLab, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './routing-lab.html',
})
export class RoutingLab {
  readonly canAccess = canAccessDetail;

  toggleGuard() {
    this.canAccess.update((allowed) => !allowed);
  }
}
