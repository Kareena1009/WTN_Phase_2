# Day 26: Angular Directives and Pipes

## 1. Day Number and Topic Name
**Day 26 — Angular Directives and Pipes**

## 2. Objective of the Day
Use Angular's modern control flow (`@if`, `@for`, `@switch`), traditional structural directives (`*ngIf`, `*ngFor`, `*ngSwitch`), attribute directives (`ngClass`, `ngStyle`), and built-in formatting pipes.

## 3. Concepts Covered
- `@if`, `@for (track)`, `@empty`, `@switch`
- `*ngIf`, `*ngFor (trackBy)`, `*ngSwitch`
- `ngClass` & `ngStyle`
- `UpperCasePipe`, `LowerCasePipe`, `DatePipe`, `CurrencyPipe`, `DecimalPipe`
- Department filtering on a student list

## 4. Exercises Included
- **Exercise 1**: Structural control flow (`exercises/Exercise-1`)
- **Exercise 2**: Traditional structural directives (`exercises/Exercise-2`)
- **Exercise 3**: Attribute directives (`exercises/Exercise-3`)
- **Exercise 4**: Built-in pipes (`exercises/Exercise-4`)
- **Exercise 5**: Student List with department filtering (`exercises/Exercise-5`)

## 5. Problem Statements
Implement `@if/@for/@switch`, `*ngIf/*ngFor/*ngSwitch`, `ngClass/ngStyle`, 5 built-in pipes, and a department-filtered student list.

## 6. Technologies and Dependencies Used
- Angular 18.2.0 (`@angular/common`, `@angular/forms`), TypeScript 5.5+

## 7. Explanation of the Solution
Each exercise demonstrates a focused template feature, culminating in Exercise 5's filtered table.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/src/app/app.component.ts` — `@if/@for/@switch`
- `exercises/Exercise-3/src/app/app.component.ts` — `ngClass`/`ngStyle`
- `exercises/Exercise-4/src/app/app.component.ts` — Built-in pipes
- `exercises/Exercise-5/src/app/app.component.ts` — Department filter

## 9. Steps to Run
```bash
cd exercises/Exercise-5   # or Exercise-1..4
npm install && npm start
```

## 10. Expected Output
Interactive filtered student table with formatted uppercase names and decimal marks.

## 11. Sample Data
5 students across Computer Science, Electronics, Information Technology, Data Science, and Mechanical.

## 12. Screenshots Section
Capture filtered table and pipes formatting output.

## 13. What I Learned
- `@for` with `track` is built into Angular 18 templates and improves ergonomics and type checking over `*ngFor`.
