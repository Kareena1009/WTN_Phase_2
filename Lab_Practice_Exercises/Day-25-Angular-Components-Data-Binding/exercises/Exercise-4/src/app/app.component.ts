import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main style="max-width:520px;margin:2rem auto;background:#fff;padding:1.5rem;border-radius:12px;">
      <h1>Event Binding Demo ((event))</h1>
      <p>Student: <strong>{{ studentName }}</strong> | Marks: <strong>{{ marks }}</strong></p>
      <div style="display:flex;gap:8px;margin-bottom:12px;">
        <button (click)="adjustMarks(5)">+5 Bonus</button>
        <button (click)="adjustMarks(-5)">-5 Penalty</button>
        <button (click)="resetMarks()">Reset</button>
      </div>
      <input placeholder="Type note & press Enter" (input)="onNoteInput($event)" (keyup.enter)="saveNote()" />
      <p>{{ statusMessage }}</p>
    </main>
  `
})
export class AppComponent {
  studentName = 'Rohan Verma';
  marks = 76;
  note = '';
  statusMessage = 'Click a button or type a note.';

  adjustMarks(delta: number): void {
    this.marks = Math.max(0, Math.min(100, this.marks + delta));
    this.statusMessage = `Updated marks to ${this.marks}`;
  }

  resetMarks(): void {
    this.marks = 76;
    this.statusMessage = 'Marks reset to 76';
  }

  onNoteInput(event: Event): void {
    this.note = (event.target as HTMLInputElement).value;
  }

  saveNote(): void {
    this.statusMessage = `Saved note on Enter: "${this.note}"`;
  }
}
