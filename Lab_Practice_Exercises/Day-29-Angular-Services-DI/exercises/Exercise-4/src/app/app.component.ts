import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student, StudentService } from './student.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <main style="max-width:860px;margin:0 auto;background:#fff;padding:1.5rem;border-radius:12px;">
      <h1>StudentService CRUD Operations</h1>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:1rem;">
        <input [(ngModel)]="form.studentName" placeholder="Name" />
        <input [(ngModel)]="form.department" placeholder="Department" />
        <input [(ngModel)]="form.email" placeholder="Email" />
        <input type="number" [(ngModel)]="form.marks" placeholder="Marks" style="width:80px;" />
        <button (click)="save()">{{ editingId ? 'Update' : 'Add Student' }}</button>
      </div>
      <table>
        <thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Email</th><th>Marks</th><th>Actions</th></tr></thead>
        <tbody>
          @for (s of students; track s.studentId) {
            <tr>
              <td>{{ s.studentId }}</td>
              <td>{{ s.studentName }}</td>
              <td>{{ s.department }}</td>
              <td>{{ s.email }}</td>
              <td>{{ s.marks }}</td>
              <td style="display:flex;gap:6px;">
                <button (click)="edit(s)">Edit</button>
                <button style="background:#dc2626;" (click)="remove(s.studentId)">Delete</button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </main>
  `
})
export class AppComponent implements OnInit {
  private readonly studentService = inject(StudentService);
  students: Student[] = [];
  editingId: number | null = null;
  form = { studentName: '', department: 'Computer Science', email: '', marks: 85 };

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.students = this.studentService.getStudents();
  }

  save(): void {
    if (!this.form.studentName.trim()) return;
    if (this.editingId !== null) {
      this.studentService.updateStudent({ studentId: this.editingId, ...this.form });
      this.editingId = null;
    } else {
      this.studentService.addStudent({ ...this.form });
    }
    this.form = { studentName: '', department: 'Computer Science', email: '', marks: 85 };
    this.refresh();
  }

  edit(s: Student): void {
    const found = this.studentService.getStudentById(s.studentId);
    if (!found) return;
    this.editingId = found.studentId;
    this.form = { studentName: found.studentName, department: found.department, email: found.email, marks: found.marks };
  }

  remove(id: number): void {
    this.studentService.deleteStudent(id);
    this.refresh();
  }
}
