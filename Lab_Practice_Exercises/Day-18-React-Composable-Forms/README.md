# Day 18: Composable Components and Form Handling

## 1. Day Number and Topic Name
**Day 18 — Composable Components and Form Handling**

## 2. Objective of the Day
Build reusable form field components, compare controlled vs uncontrolled form patterns, enforce client-side validation rules, and display submitted student records.

## 3. Concepts Covered
- Composable UI form primitives (`FormInput`, `FormSelect`, `RadioGroup`)
- Controlled components (`value` + `onChange`)
- Uncontrolled components (`useRef` + `defaultValue`)
- Form validation (required fields, email regex, roll number regex)
- Displaying submitted records in state

## 4. Exercises Included
- **Exercise 1**: Reusable Student Registration Form (`exercises/Exercise-1`)
- **Exercise 2**: Controlled components (`exercises/Exercise-2`)
- **Exercise 3**: Uncontrolled components (`exercises/Exercise-3`)
- **Exercise 4**: Form validation (`exercises/Exercise-4`)
- **Exercise 5**: Display submitted student details (`exercises/Exercise-5`)

## 5. Problem Statements
- **Exercise 1–3**: Create a reusable registration form and implement both controlled and uncontrolled approaches.
- **Exercise 4–5**: Add required/email/roll-number validation and display submitted student details.

## 6. Technologies and Dependencies Used
- React 18.3.1, Vite 5.4.10

## 7. Explanation of the Solution
Exercise 1 extracts reusable input components; Exercises 2–3 contrast state-driven vs ref-driven inputs; Exercise 4 adds regex & required-field validation; Exercise 5 renders submitted student records in a live table.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/src/components/FormFields.jsx` — Composable form fields
- `exercises/Exercise-2/src/App.jsx` — Controlled form
- `exercises/Exercise-3/src/App.jsx` — Uncontrolled `useRef` form
- `exercises/Exercise-4/src/App.jsx` — Validation rules & inline errors
- `exercises/Exercise-5/src/App.jsx` — Submitted students table

## 9. Steps to Run the Application
```bash
cd exercises/Exercise-4   # or Exercise-1..5
npm install && npm run dev
```

## 10. Expected Output
Interactive registration forms with live validation feedback and submitted student directory.

## 11. Sample Validation Rules
- Roll Number: `^[A-Z]{2}\d{7}$` (e.g. `CS2024001`)
- Email: Standard email regex (`name@college.edu`)

## 12. Screenshots Section
Capture validation error state and submitted student table.

## 13. What I Learned
- Controlled forms are ideal when live validation, formatting, or conditional fields are needed.
