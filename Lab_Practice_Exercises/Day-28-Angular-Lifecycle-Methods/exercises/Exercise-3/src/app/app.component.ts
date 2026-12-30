import { Component } from '@angular/core';
import { StudentWatcherComponent } from './student-watcher.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentWatcherComponent],
  template: `
    <main style="max-width:600px;margin:2rem auto;background:#fff;padding:1.5rem;border-radius:12px;">
      <h1>ngOnChanges() SimpleChanges Tracker</h1>
      <button (click)="current = 'Aarav Sharma'">Aarav Sharma</button>
      <button (click)="current = 'Priya Nair'">Priya Nair</button>
      <button (click)="current = 'Ananya Iyer'">Ananya Iyer</button>
      <app-student-watcher [studentName]="current" />
    </main>
  `
})
export class AppComponent {
  current = 'Aarav Sharma';
}
