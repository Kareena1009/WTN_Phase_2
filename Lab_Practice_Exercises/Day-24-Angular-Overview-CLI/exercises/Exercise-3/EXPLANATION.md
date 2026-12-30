# Exercise 3 — Understand Angular Project Structure

## Overview
Provides a deeply annotated reference guide explaining the role of `src`, `app`, `assets`, `angular.json`, `package.json`, `tsconfig.json`, and `main.ts` inside an Angular 18 standalone project, complete with a Mermaid bootstrap flow diagram.

## Implementation Explanation
- **`angular-project-structure.md`**: Maps every file and folder from Exercise 2's `student-angular-app/`, visualizes the `index.html` → `main.ts` → `bootstrapApplication` → `AppComponent` lifecycle using Mermaid, and breaks down key fields in `angular.json` and `package.json`.

## How to Review
Open `angular-project-structure.md` in VS Code Markdown Preview (or on GitHub) to view the rendered Mermaid diagram and annotated tables alongside `exercises/Exercise-2/student-angular-app/`.

## Sample Input
Not an executable app—reference documentation based directly on `exercises/Exercise-2/student-angular-app/`.

## Expected Output
A clear mental model (and visual diagram) of how Angular CLI locates files, compiles TypeScript/templates, copies static assets, and boots `AppComponent` into `<app-root>`.
