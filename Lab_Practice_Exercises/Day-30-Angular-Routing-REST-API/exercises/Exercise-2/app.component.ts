import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <nav class="navbar">
      <a routerLink="/home" routerLinkActive="active">Home</a>
      <a routerLink="/students" routerLinkActive="active">Students</a>
      <a routerLink="/add-student" routerLinkActive="active">Add Student</a>
    </nav>
    <main class="content">
      <router-outlet />
    </main>
  `
})
export class AppComponent {}
