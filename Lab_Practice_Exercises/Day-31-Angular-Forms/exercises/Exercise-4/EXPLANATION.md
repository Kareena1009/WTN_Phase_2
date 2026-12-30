# Exercise 4: Display Validation Messages

## Pattern Used
For each `FormControl` (e.g., `studentName`, `rollNumber`, `email`, `marks`), validation errors are shown inline when `control.invalid && (control.touched || control.dirty)`:
- `errors?.['required']` → `"This field is required."`
- `errors?.['minlength']` → `"Minimum 3 characters required."`
- `errors?.['email']` → `"Enter a valid email address."`
- `errors?.['pattern']` → `"Format must match e.g. CS2024001."`
- `errors?.['min']` / `errors?.['max']` → `"Marks must be between 0 and 100."`

Implemented in full inside [Exercise-5/src/main.ts](../Exercise-5/src/main.ts).
