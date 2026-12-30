# Day 24 — Angular Overview and Angular CLI

## 1. Day & Topic
- **Day:** 24
- **Topic:** Angular Overview and Angular CLI
- **Track:** Wipro TalentNext Full-Stack Practice (TypeScript & Angular)

## 2. Objective
Install Node.js and Angular CLI (`@angular/cli`), scaffold a standalone Angular 18.2.0 application, deeply understand the workspace/project anatomy and bootstrap lifecycle, and build a multi-component page composed of `Header`, `Footer`, `Home`, and `Student` standalone components.

## 3. Concepts Covered
- Angular 18 standalone architecture (`bootstrapApplication` without `NgModule`)
- Installing and verifying Node.js, npm, and `@angular/cli`
- Angular CLI commands: `ng version`, `ng new`, `ng generate component`, `ng serve`, `ng build`, `ng test`
- Project anatomy: `angular.json`, `package.json`, `tsconfig.json`, `tsconfig.app.json`, `src/index.html`, `src/main.ts`, `src/styles.css`, `src/assets/`, `src/app/`
- Application bootstrap sequence (`index.html` → `main.ts` → `bootstrapApplication` → `appConfig` → `AppComponent`)
- Creating and composing multiple standalone components (`HeaderComponent`, `FooterComponent`, `HomeComponent`, `StudentComponent`)

## 4. Exercises List
| # | Folder | Title | Key Focus |
|---|---|---|---|
| 1 | `exercises/Exercise-1/` | Install Node.js & Angular CLI | Installation guide, PowerShell/Bash verification scripts, CLI cheat sheet |
| 2 | `exercises/Exercise-2/` | Create Angular Application | Complete runnable `student-angular-app/` Angular 18 standalone project |
| 3 | `exercises/Exercise-3/` | Understand Project Structure | Annotated guide (`angular-project-structure.md`) + Mermaid bootstrap diagram |
| 4 | `exercises/Exercise-4/` | Create `Header`, `Footer`, `Home`, `Student` Components | Complete runnable Angular 18 app composing all 4 standalone components |

## 5. Problem Statements
1. **Exercise 1:** Install Node.js and Angular CLI, verify versions using automation scripts, and document commonly used CLI commands.
2. **Exercise 2:** Create a runnable Angular 18 application (`student-angular-app/`) using the standalone component architecture.
3. **Exercise 3:** Document the purpose of `src`, `app`, `assets`, `angular.json`, `package.json`, and `main.ts`, including how Angular bootstraps the root component.
4. **Exercise 4:** Create four standalone components—`Header`, `Footer`, `Home`, and `Student`—and compose them cleanly inside `AppComponent`.

## 6. Technologies & Dependencies
- **Runtime:** Node.js 20 LTS (or 18.19+)
- **CLI:** `@angular/cli@^18.2.0`
- **Framework:** Angular `18.2.0` (`@angular/core`, `@angular/common`, `@angular/forms`, `@angular/platform-browser`)
- **Compiler:** TypeScript `~5.5.4` (official peer compatibility with `@angular/compiler-cli@18.2.0`; standalone TS exercises in Day 23 use `5.6.3`)
- **Reactivity / Polyfills:** `rxjs ~7.8.0`, `zone.js ~0.14.10`, `tslib ^2.6.0`

## 7. Solution Explanation
- **Exercise 1** provides a full setup guide (`INSTALLATION-GUIDE.md`), a CLI quick-reference (`angular-cli-cheatsheet.md`), and verification scripts (`verify-angular.ps1`, `verify-angular.sh`).
- **Exercise 2** ships a clean, complete `student-angular-app/` displaying a polished Angular 18 welcome dashboard summarizing the student portal overview.
- **Exercise 3** explains every config file and directory in `angular-project-structure.md` alongside a Mermaid sequence/flow diagram of the bootstrap pipeline and an annotated dependency reference table.
- **Exercise 4** implements four standalone components (`HeaderComponent`, `FooterComponent`, `HomeComponent`, `StudentComponent`) inside `src/app/components/`, imported and rendered by `AppComponent` with cohesive responsive CSS.

## 8. Important Files
- `exercises/Exercise-1/INSTALLATION-GUIDE.md` — Node.js & Angular CLI setup
- `exercises/Exercise-1/angular-cli-cheatsheet.md` — Common `ng` command reference
- `exercises/Exercise-1/verify-angular.ps1` & `verify-angular.sh` — Verification scripts
- `exercises/Exercise-2/student-angular-app/angular.json` — Angular workspace build/serve configuration
- `exercises/Exercise-2/student-angular-app/src/main.ts` — Application entry point
- `exercises/Exercise-3/angular-project-structure.md` — Deep-dive anatomy & Mermaid bootstrap diagram
- `exercises/Exercise-4/src/app/components/` — `header`, `footer`, `home`, and `student` standalone components

## 9. Steps to Run
Verify Angular CLI (Exercise 1):
```powershell
cd Day-24-Angular-Overview-CLI/exercises/Exercise-1
.\verify-angular.ps1
```
Run Exercise 2:
```bash
cd Day-24-Angular-Overview-CLI/exercises/Exercise-2/student-angular-app
npm install
npm start
# Open http://localhost:4200
```
Run Exercise 4:
```bash
cd Day-24-Angular-Overview-CLI/exercises/Exercise-4
npm install
npm start
# Open http://localhost:4200
```

## 10. Expected Output
- **Exercise 1:** Reports Node.js, npm, and Angular CLI (`18.2.x`) versions cleanly.
- **Exercise 2:** Displays the **Student Angular App** landing page with portal status cards and Angular 18 stack overview at `http://localhost:4200`.
- **Exercise 3:** Clear annotated reference documenting every folder/config file and the Mermaid bootstrap diagram.
- **Exercise 4:** Renders a cohesive page with sticky navigation **Header**, welcome **Home** hero section, **Student** directory cards for all 5 students, and **Footer**.

## 11. Sample Data / Contracts
Student interface used in Exercise 4:
```ts
export interface Student {
  id: number;
  name: string;
  department: string;
  email: string;
  marks: number;
}
```
Sample dataset: Aarav Sharma (88.5), Priya Nair (92.0), Rohan Verma (76.0), Ananya Iyer (95.5), Karthik Reddy (64.0).

## 12. Screenshots
> Add screenshots after serving the apps locally:
- `screenshots/exercise-1-ng-version.png` — Output of `ng version`
- `screenshots/exercise-2-student-app.png` — Starter `student-angular-app` in browser
- `screenshots/exercise-4-layout.png` — Composed Header, Home, Student, Footer page

## 13. What I Learned
- How Angular 18 simplifies app bootstrapping with `bootstrapApplication()` and standalone components instead of root `AppModule`.
- What each file in an Angular CLI workspace (`angular.json`, `tsconfig.app.json`, `main.ts`, `app.config.ts`) is responsible for.
- How to decompose a web page into reusable standalone layout and feature components.
- How to verify and troubleshoot Angular CLI environments on both Windows and Unix shells.
