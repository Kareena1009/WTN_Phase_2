import { Component } from '@angular/core';
import { LifecycleProbeComponent } from './lifecycle-probe.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LifecycleProbeComponent],
  template: `
    <main style="max-width:600px;margin:2rem auto;background:#fff;padding:1.5rem;border-radius:12px;">
      <h1>Observe All 8 Lifecycle Hooks via console.log()</h1>
      <div style="display:flex;gap:8px;">
        <button (click)="show = !show">{{ show ? 'Unmount Probe' : 'Mount Probe' }}</button>
        <button (click)="student = student === 'Aarav Sharma' ? 'Priya Nair' : 'Aarav Sharma'">Update @Input</button>
      </div>
      @if (show) {
        <app-lifecycle-probe [studentName]="student" />
      }
    </main>
  `
})
export class AppComponent {
  show = true;
  student = 'Aarav Sharma';
}
