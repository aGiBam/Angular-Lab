import { Component, effect, input, linkedSignal, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-topic-lab',
  templateUrl: './topic-lab.html',
})
export class TopicLab {
  topicId = input.required<string>();
  title = input.required<string>();
  question = input.required<string>();
  answer = input.required<string>();

  saveNotes = effect(() => {
    localStorage.setItem(`lab_notes_${this.topicId()}`, JSON.stringify(this.notes()));
  });
  noteInput = signal('');
  notes = linkedSignal<string, string[]>({
    source: this.topicId,
    computation: (id) => {
      const saved = localStorage.getItem(`lab_notes_${id}`);
      return saved ? JSON.parse(saved) : [];
    },
  });

  addNote() {
    const text = this.noteInput().trim();
    if (!text) return;
    this.notes.update((list) => [...list, text]);
    this.noteInput.set('');
  }

  deleteNote(index: number) {
    this.notes.update((list) => list.filter((_, i) => i !== index));
  }
}
