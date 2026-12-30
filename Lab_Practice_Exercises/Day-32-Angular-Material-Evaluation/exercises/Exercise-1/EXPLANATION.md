# Exercise 1: Install Angular Material

## Installation Commands
```bash
ng add @angular/material
# Or install packages manually:
npm install @angular/material@^18.2.0 @angular/cdk@^18.2.0 @angular/animations@^18.2.0
```

## Theme & Icons Setup
1. Import a prebuilt Material theme in `src/styles.css`:
   ```css
   @import '@angular/material/prebuilt-themes/azure-blue.css';
   ```
2. Add Material Icons font in `src/index.html`:
   ```html
   <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
   ```
3. Register `provideAnimationsAsync()` in `main.ts` / `app.config.ts`.

See [Exercise-5/student-management-angular/](../Exercise-5/student-management-angular/README.md) for the complete runnable Angular Material project.
