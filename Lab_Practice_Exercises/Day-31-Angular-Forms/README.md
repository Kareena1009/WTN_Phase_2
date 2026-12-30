# Day 31: Angular Forms

## 1. Day Number and Topic Name
**Day 31 — Angular Forms**

## 2. Objective of the Day
Build Template-Driven and Reactive Forms in Angular 18, apply comprehensive client-side validators, display accessible inline validation messages, and submit payloads to Spring Boot REST APIs.

## 3. Concepts Covered
- Template-Driven Forms (`FormsModule`, `ngForm`, `[(ngModel)]`)
- Reactive Forms (`ReactiveFormsModule`, `FormBuilder`, `FormGroup`)
- Built-in Validators (`required`, `minLength`, `email`, `pattern`, `min`, `max`)
- Inline validation messages (`touched` + `errors`)
- Submitting JSON via `HttpClient.post()`

## 4. Exercises Included
- **Exercise 1**: Template-Driven Student Registration Form (`exercises/Exercise-1`)
- **Exercise 2**: Reactive Forms (`exercises/Exercise-2`)
- **Exercise 3**: Validations (`exercises/Exercise-3`)
- **Exercise 4**: Validation messages (`exercises/Exercise-4`)
- **Exercise 5**: Submit form data to Spring Boot REST API (`exercises/Exercise-5`)

## 5. Problem Statements
Implement Template-Driven & Reactive forms with Required, MinLength, Email, Pattern, Min/Max validations, inline error messages, and REST API submission.

## 6. Technologies and Dependencies Used
- Angular 18.2.0 (`@angular/forms`, `@angular/common/http`)

## 7. Explanation of the Solution
Exercise 1 uses `FormsModule` for quick template-driven binding, while Exercises 2–5 use `FormBuilder` and `Validators` to enforce strict programmatic validation before posting to Spring Boot.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/src/main.ts` — Template-Driven Form
- `exercises/Exercise-3/student-validators.ts` — Reusable `Validators` configuration
- `exercises/Exercise-5/src/main.ts` — Complete Reactive Form + Validation + `HttpClient.post()`

## 9. Steps to Run
```bash
cd exercises/Exercise-5   # or Exercise-1
npm install && npm start
```

## 10. Expected Output
Submit button remains disabled until all 5 validation rules pass; valid submission posts JSON to `http://localhost:8080/api/students`.

## 11. Sample API Request
`POST http://localhost:8080/api/students` with `{ "studentName": "Aarav Sharma", "rollNumber": "CS2024001", "department": "Computer Science", "email": "aarav.sharma@college.edu", "marks": 88.5 }`.

## 12. Screenshots Section
Capture inline validation errors and successful submission banner.

## 13. What I Learned
- Reactive Forms make complex validation, `markAllAsTouched()`, and unit testing much cleaner than template-driven forms.
