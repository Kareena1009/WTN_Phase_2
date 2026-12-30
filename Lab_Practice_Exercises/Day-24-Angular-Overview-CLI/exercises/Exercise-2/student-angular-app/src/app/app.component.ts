import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main style="max-width: 720px; margin: 3rem auto; background: #fff; padding: 2rem; border-radius: 12px;">
      <h1>{{ title }}</h1>
      <p>Angular 18 application created for the Student Management System.</p>
    </main>
  `
})
export class AppComponent {
  title = 'Student Management Angular App';
}
