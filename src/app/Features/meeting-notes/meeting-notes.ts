import { Component, effect, signal } from '@angular/core';

interface MeetingNote {
  id: number;
  meeting: string;
  text: string;
}

const STORAGE_KEY = 'angular_lab_meeting_notes';

@Component({
  selector: 'app-meeting-notes',
  imports: [],
  templateUrl: './meeting-notes.html',
})
export class MeetingNotes {
  meetingInput = signal('Meeting 1');
  noteInput = signal('');
  notes = signal<MeetingNote[]>(this.loadNotes());

  saveNotes = effect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.notes()));
  });

  private loadNotes(): MeetingNote[] {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  }

  addNote() {
    const text = this.noteInput().trim();
    const meeting = this.meetingInput().trim() || 'General';
    if (!text) return;

    this.notes.update((list) => [{ id: Date.now(), meeting, text }, ...list]);
    this.noteInput.set('');
  }

  deleteNote(id: number) {
    this.notes.update((list) => list.filter((n) => n.id !== id));
  }
}
