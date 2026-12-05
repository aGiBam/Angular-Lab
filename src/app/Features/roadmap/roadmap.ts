import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TooltipModule } from 'primeng/tooltip';
import { ROADMAP_NODES } from './data/roadmap.data';
import { LearningStatus } from './models/roadmap.model';

@Component({
  selector: 'app-roadmap',
  imports: [RouterLink, TooltipModule],
  templateUrl: './roadmap.html',
})
export class Roadmap {
  readonly nodes = ROADMAP_NODES;

  getStatus(topicId: string, fallback: LearningStatus = 'not-started'): LearningStatus {
    return (localStorage.getItem(`angular_lab_status_${topicId}`) as LearningStatus) || fallback;
  }
}
