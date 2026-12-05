import { Component, computed, effect, inject, linkedSignal, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CORE_TOPICS_CONTENT } from '../data/content/core-topics.content';
import { ROADMAP_NODES } from '../data/roadmap.data';
import { LearningStatus } from '../models/roadmap.model';

const STATUS_KEY_PREFIX = 'angular_lab_status_';

@Component({
  selector: 'app-topic-detail',
  imports: [RouterLink],
  templateUrl: './topic-detail.html',
})
export class TopicDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap);

  readonly topicId = computed(() => this.params()?.get('topicId') ?? '');
  readonly node = computed(() => ROADMAP_NODES.find((n) => n.id === this.topicId()));
  readonly content = computed(() => CORE_TOPICS_CONTENT[this.topicId()]);

  readonly statuses: { value: LearningStatus; label: string }[] = [
    { value: 'not-started', label: 'Not Started' },
    { value: 'reading', label: 'Reading' },
    { value: 'practicing', label: 'Practicing' },
    { value: 'completed', label: 'Completed' },
    { value: 'can-explain', label: 'Can Explain' },
  ];

  readonly status = linkedSignal<string, LearningStatus>({
    source: this.topicId,
    computation: (id) => {
      const saved = localStorage.getItem(`${STATUS_KEY_PREFIX}${id}`);
      const fallback = ROADMAP_NODES.find((n) => n.id === id)?.defaultStatus;
      return (saved as LearningStatus) || fallback || 'not-started';
    },
  });

  readonly openSection = signal<string>('problem');

  saveStatus = effect(() => {
    const id = this.topicId();
    if (id) {
      localStorage.setItem(`${STATUS_KEY_PREFIX}${id}`, this.status());
    }
  });

  setStatus(value: string) {
    this.status.set(value as LearningStatus);
  }

  toggleSection(section: string) {
    this.openSection.update((cur) => (cur === section ? '' : section));
  }
}
