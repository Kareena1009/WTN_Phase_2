import { Component } from '@angular/core';
import { StudentSelectorComponent } from './student-selector.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentSelectorComponent],
  template: `
    <main style="max-width:580px;margin:2rem auto;background:#fff;padding:1.5rem;border-radius:12px;">
      <h1>Child → Parent (@Output & EventEmitter)</h1>
      <app-student-selector (studentSelected)="onStudentSelected($event)" />
      <p style="margin-top:1rem;"><strong>Parent received:</strong> {{ selectedName || 'None yet' }}</p>
    </main>
  `
})
export class AppComponent {
  selectedName = '';
  onStudentSelected(name: string): void {
    this.selectedName = name;
  }
}
