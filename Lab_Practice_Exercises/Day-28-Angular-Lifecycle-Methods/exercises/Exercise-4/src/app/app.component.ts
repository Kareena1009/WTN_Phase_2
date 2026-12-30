import { Component } from '@angular/core';
import { SessionTimerComponent } from './session-timer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SessionTimerComponent],
  template: `
    <main style="max-width:520px;margin:2rem auto;background:#fff;padding:1.5rem;border-radius:12px;">
      <h1>ngOnDestroy() Cleanup Demo</h1>
      <button (click)="active = !active">{{ active ? 'Destroy Timer Component' : 'Create Timer Component' }}</button>
      @if (active) {
        <app-session-timer />
      }
    </main>
  `
})
export class AppComponent {
  active = true;
}
