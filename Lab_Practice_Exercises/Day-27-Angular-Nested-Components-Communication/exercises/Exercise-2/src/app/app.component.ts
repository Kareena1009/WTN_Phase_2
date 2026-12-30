import { Component } from '@angular/core';
import { ChildStudentComponent } from './child-student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ChildStudentComponent],
  template: `
    <main style="max-width:540px;margin:2rem auto;background:#fff;padding:1.5rem;border-radius:12px;">
      <h1>Parent → Child (@Input)</h1>
      <app-child-student [studentName]="selected.name" [department]="selected.dept" [marks]="selected.marks" />
    </main>
  `
})
export class AppComponent {
  selected = { name: 'Priya Nair', dept: 'Electronics', marks: 92.0 };
}
