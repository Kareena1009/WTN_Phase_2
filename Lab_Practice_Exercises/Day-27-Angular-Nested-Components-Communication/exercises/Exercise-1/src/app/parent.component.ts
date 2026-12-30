import { Component } from '@angular/core';
import { ChildComponent } from './child.component';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent],
  template: `
    <section style="background:#fff;padding:1.5rem;border-radius:12px;max-width:540px;">
      <h2>ParentComponent</h2>
      <app-child />
    </section>
  `
})
export class ParentComponent {}
