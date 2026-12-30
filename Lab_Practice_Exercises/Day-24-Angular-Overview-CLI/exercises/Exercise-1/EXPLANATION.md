# Exercise 1 — Install Node.js and Angular CLI

## Overview
Prepares the Angular 18 development environment by documenting Node.js LTS and `@angular/cli` installation, providing cross-platform verification scripts, and including a quick-reference CLI cheat sheet.

## Implementation Explanation
- **`INSTALLATION-GUIDE.md`**: Step-by-step installation, `ng version` verification, first app creation, and troubleshooting table.
- **`angular-cli-cheatsheet.md`**: Quick reference covering `ng new`, `ng generate`, `ng serve`, `ng build`, `ng test`, and `ng update`.
- **`verify-angular.ps1` & `verify-angular.sh`**: Automatically detect `node`, `npm`, and `ng`, reporting exact versions or installation instructions.

## How to Run
```powershell
cd Day-24-Angular-Overview-CLI/exercises/Exercise-1
.\verify-angular.ps1
```
```bash
cd Day-24-Angular-Overview-CLI/exercises/Exercise-1
chmod +x verify-angular.sh && ./verify-angular.sh
```

## Sample Input
No user input required—reads installed tool binaries from `PATH`.

## Expected Output
```text
=== Angular CLI Environment Verification ===
[OK] node -> v20.18.0
[OK] npm -> 10.8.2
[OK] Angular CLI found
Angular CLI: 18.2.x
```
