import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-student-watcher',
  standalone: true,
  template: `
    <div style="background:#eef2ff;padding:1rem;border-radius:8px;margin-top:1rem;">
      <h3>Watching: {{ studentName }}</h3>
      <ul>
        @for (entry of changeHistory; track entry) {
          <li>{{ entry }}</li>
        }
      </ul>
    </div>
  `
})
export class StudentWatcherComponent implements OnChanges {
  @Input() studentName = '';
  changeHistory: string[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    const ch = changes['studentName'];
    if (ch) {
      this.changeHistory.unshift(
        `previous="${ch.previousValue ?? 'undefined'}" -> current="${ch.currentValue}" (firstChange=${ch.firstChange})`
      );
    }
  }
}
