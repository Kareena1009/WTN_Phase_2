import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { HomeComponent } from './components/home/home.component';
import { StudentComponent } from './components/student/student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, HomeComponent, StudentComponent],
  template: `
    <app-header />
    <main style="max-width:800px;margin:1.5rem auto;padding:0 1rem;">
      <app-home />
      <app-student />
    </main>
    <app-footer />
  `
})
export class AppComponent {}
