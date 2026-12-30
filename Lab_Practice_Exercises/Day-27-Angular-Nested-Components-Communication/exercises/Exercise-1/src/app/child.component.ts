import { Component } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  template: `<div style="background:#eef2ff;padding:1rem;border-radius:8px;"><h4>ChildComponent</h4><p>Rendered inside ParentComponent.</p></div>`
})
export class ChildComponent {}
