import { Component } from '@angular/core';

@Component({
  selector: 'app-student',
  standalone: true,
  template: `
    <section style="background:#fff;padding:1.5rem;border-radius:10px;">
      <h3>Featured Student</h3>
      <p><strong>Name:</strong> Aarav Sharma | <strong>Department:</strong> Computer Science | <strong>Marks:</strong> 88.5%</p>
    </section>
  `
})
export class StudentComponent {}
