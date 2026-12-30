import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main style="max-width:520px;margin:2rem auto;background:#fff;padding:1.5rem;border-radius:12px;">
      <h1>Property Binding Demo ([property])</h1>
      <p><label>Student Email: </label><input [value]="email" [disabled]="isLocked" [title]="tooltipText" /></p>
      <p>Marks Progress: <progress [value]="marks" [max]="100"></progress> {{ marks }}%</p>
      <button [disabled]="isLocked">Submit Locked Form</button>
    </main>
  `
})
export class AppComponent {
  email = 'ananya.iyer@college.edu';
  marks = 95.5;
  isLocked = true;
  tooltipText = 'Field locked by property binding [disabled]="true"';
}
