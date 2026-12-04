import { Injectable, effect, signal } from '@angular/core';
import { LearningStatus } from '../models/roadmap.model';

const PROGRESS_KEY = 'angular_lab_learning_progress';

@Injectable({ providedIn: 'root' })
export class LearningProgressService {
  private readonly _progress = signal<Record<string, LearningStatus>>(this.load());
  readonly progress = this._progress.asReadonly();

  private readonly saveEffect = effect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(this._progress()));
  });

  private load(): Record<string, LearningStatus> {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : {};
  }

  getStatus(topicId: string): LearningStatus {
    return this._progress()[topicId] ?? 'not-started';
  }

  setStatus(topicId: string, status: LearningStatus) {
    this._progress.update((prev) => ({ ...prev, [topicId]: status }));
  }
}
