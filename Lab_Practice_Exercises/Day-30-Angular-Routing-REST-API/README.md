# Day 30: Angular Routing and REST API Integration

## 1. Day Number and Topic Name
**Day 30 — Angular Routing and REST API Integration**

## 2. Objective of the Day
Configure client-side routing (`/home`, `/students`, `/students/:id`, `/add-student`) and integrate Angular with Spring Boot + MySQL REST APIs using `HttpClient` with proper loading and error handling.

## 3. Concepts Covered
- `Routes`, `provideRouter`, `RouterLink`, `RouterLinkActive`, `RouterOutlet`
- Dynamic route parameters via `ActivatedRoute`
- `HttpClient` (`provideHttpClient()`) & typed `Observable<T>`
- RxJS `catchError` & `finalize` for loading/error states
- `proxy.conf.json` for local CORS-free development

## 4. Exercises Included
- **Exercise 1**: Create routes (`exercises/Exercise-1`)
- **Exercise 2**: `RouterLink` and `RouterOutlet` (`exercises/Exercise-2`)
- **Exercise 3**: Dynamic routing `/students/:id` (`exercises/Exercise-3`)
- **Exercise 4**: `HttpClient` service (`exercises/Exercise-4`)
- **Exercise 5**: MySQL-backed API display & proxy (`exercises/Exercise-5`)
- **Exercise 6**: Loading and error handling (`exercises/Exercise-6`)

## 5. Problem Statements
Implement static & dynamic Angular routes and connect to Spring Boot REST APIs with loading/error handling.

## 6. Technologies and Dependencies Used
- Angular 18.2.0 (`@angular/router`, `@angular/common/http`), RxJS 7.8

## 7. Explanation of the Solution
`provideRouter` enables SPA navigation without full page reloads, while `provideHttpClient()` powers `StudentApiService` to fetch/mutate MySQL-persisted students via Spring Boot.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/app.routes.ts` — Route definitions
- `exercises/Exercise-3/src/main.ts` — Dynamic `:id` routing app
- `exercises/Exercise-4/student-api.service.ts` — Typed `HttpClient` CRUD service
- `exercises/Exercise-6/src/main.ts` — Loading & error handling app

## 9. Steps to Run
```bash
cd exercises/Exercise-6   # or Exercise-3
npm install && npm start
```

## 10. Expected Output
Displays loading indicator, then either renders MySQL student records or shows a clear connection error banner.

## 11. Sample API Requests and Responses
`GET http://localhost:8080/api/students` → `200 OK` JSON array of students.

## 12. Screenshots Section
Capture `/students/1` route and `HttpClient` loading/error states.

## 13. What I Learned
- `finalize()` guarantees `loading = false` whether the HTTP request succeeds or fails.
