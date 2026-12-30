# Day 32: Angular Material and Angular Evaluation

## 1. Day Number and Topic Name
**Day 32 — Angular Material and Angular Evaluation**

## 2. Objective of the Day
Build a polished, production-style Student Management Dashboard using Angular Material components, Reactive Forms, and full `HttpClient` CRUD integration with the Spring Boot backend.

## 3. Concepts Covered
- Angular Material installation & Azure-Blue prebuilt theme
- `MatToolbar`, `MatSidenav`, `MatTable`, `MatPaginator`, `MatSort`, `MatFormField`, `MatInput`, `MatButton`, `MatDialog`, `MatSnackBar`
- Student Management Dashboard with KPI cards
- Full CRUD REST API integration (`GET`, `POST`, `PUT`, `DELETE`)

## 4. Exercises Included
- **Exercise 1**: Install Angular Material (`exercises/Exercise-1`)
- **Exercise 2**: Implement 9 Angular Material components (`exercises/Exercise-2`)
- **Exercise 3**: Develop Student Management Dashboard (`exercises/Exercise-3`)
- **Exercise 4**: Integrate all CRUD REST APIs (`exercises/Exercise-4`)
- **Exercise 5**: Complete Angular Mini-Project (`exercises/Exercise-5/student-management-angular`)

## 5. Problem Statements
Install Angular Material, implement all 9 required Material components, build the Student Management Dashboard, integrate CRUD APIs, and complete the Angular mini-project.

## 6. Technologies and Dependencies Used
- Angular 18.2.0, Angular Material 18.2.0, Angular CDK 18.2.0, RxJS 7.8

## 7. Explanation of the Solution
`AppComponent` renders a responsive `MatSidenav` + `MatToolbar` shell with KPI summary cards and a sortable/paginated `MatTable`. `StudentDialogComponent` handles Add/Edit via `MatDialog` and `ReactiveFormsModule`, while `StudentService` communicates with `http://localhost:8080/api/students` (with automatic Offline Demo fallback).

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-5/student-management-angular/src/app/app.component.ts` — Dashboard & Material table
- `exercises/Exercise-5/student-management-angular/src/app/components/student-dialog/student-dialog.component.ts` — `MatDialog` CRUD form
- `exercises/Exercise-5/student-management-angular/src/app/services/student.service.ts` — `HttpClient` CRUD service

## 9. Steps to Run
```bash
cd exercises/Exercise-5/student-management-angular
npm install && npm start
```

## 10. Expected Output
Material Dashboard opens at `http://localhost:4200` with live search, sorting, pagination, and Add/Edit/Delete dialogs.

## 11. Sample API Requests and Responses
- `GET http://localhost:8080/api/students` → `200 OK`
- `POST http://localhost:8080/api/students` → `201 Created`
- `PUT http://localhost:8080/api/students/{id}` → `200 OK`
- `DELETE http://localhost:8080/api/students/{id}` → `204 No Content`

## 12. Screenshots Section
Capture Material Dashboard, `MatDialog` Add Student modal, and `MatSnackBar` confirmation toast.

## 13. What I Learned
- Combining `MatTableDataSource` with `MatPaginator` and `MatSort` provides enterprise-grade table UX with minimal boilerplate.
