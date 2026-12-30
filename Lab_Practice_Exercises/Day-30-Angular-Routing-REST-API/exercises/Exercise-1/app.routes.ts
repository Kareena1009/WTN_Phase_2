import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', title: 'Home', loadComponent: () => import('./pages/home.component').then((m) => m.HomeComponent) },
  { path: 'students', title: 'Students', loadComponent: () => import('./pages/students.component').then((m) => m.StudentsComponent) },
  { path: 'students/:id', title: 'Student Detail', loadComponent: () => import('./pages/student-detail.component').then((m) => m.StudentDetailComponent) },
  { path: 'add-student', title: 'Add Student', loadComponent: () => import('./pages/add-student.component').then((m) => m.AddStudentComponent) },
  { path: '**', redirectTo: 'home' }
];
