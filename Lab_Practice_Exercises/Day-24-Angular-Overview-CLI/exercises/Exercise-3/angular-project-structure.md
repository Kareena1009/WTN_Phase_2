# Angular 18 Project Structure & Bootstrap Guide

A comprehensive annotated walkthrough of the files and folders inside `student-angular-app/` (Angular 18.2.0 standalone architecture).

---

## 1. Annotated Folder Tree

```text
student-angular-app/
├── angular.json              # Angular CLI workspace config (build, serve, assets, budgets)
├── package.json              # Dependencies, devDependencies, and npm scripts (start, build)
├── tsconfig.json             # Base TypeScript compiler & Angular strict template options
├── tsconfig.app.json         # App-specific TS config extending tsconfig.json (entry: src/main.ts)
└── src/
    ├── index.html            # Single host HTML page containing <app-root></app-root>
    ├── main.ts               # Application bootstrap entry point
    ├── styles.css            # Global stylesheet bundled across the entire app
    ├── assets/               # Static assets copied verbatim into dist/ (SVGs, images, icons)
    │   └── student-badge.svg # Sample vector graphic asset
    └── app/
        ├── app.config.ts     # Application-level providers (zone change detection, router, etc.)
        ├── app.component.ts  # Root standalone component class (selector: 'app-root')
        ├── app.component.html# Root HTML template rendered inside <app-root>
        └── app.component.css # Scoped component stylesheet (view encapsulation)
```

---

## 2. Bootstrap Lifecycle Diagram

```mermaid
flowchart LR
    A["src/index.html<br/>(&lt;app-root&gt;)"] --> B["src/main.ts"]
    B --> C["bootstrapApplication(<br/>AppComponent, appConfig)"]
    C --> D["src/app/app.config.ts<br/>(provideZoneChangeDetection)"]
    C --> E["src/app/app.component.ts<br/>(selector: 'app-root')"]
    E --> F["Rendered DOM<br/>(app.component.html + .css)"]
```

1. The browser loads **`src/index.html`**, which contains the `<app-root></app-root>` placeholder element and references the compiled JS/CSS bundles injected by Angular CLI.
2. **`src/main.ts`** runs first and invokes `bootstrapApplication(AppComponent, appConfig)`.
3. **`appConfig`** registers application-wide providers (such as `provideZoneChangeDetection({ eventCoalescing: true })`).
4. Angular instantiates **`AppComponent`** (marked `standalone: true`), compiles its template (`app.component.html`), scopes its CSS (`app.component.css`), and mounts it into `<app-root>`.

---

## 3. Detailed File & Folder Reference

### `angular.json`
Controls how the Angular CLI builds, serves, and optimizes the project:
- `sourceRoot`: `"src"` — base directory for source files.
- `architect.build.builder`: `"@angular-devkit/build-angular:application"` — esbuild-powered Angular 18 application builder.
- `options.browser`: `"src/main.ts"` — entry TypeScript file.
- `options.assets`: Copies `src/assets/**/*` into the output bundle so paths like `assets/student-badge.svg` resolve cleanly.
- `options.styles`: Global CSS files (`["src/styles.css"]`).
- `configurations.production.budgets`: Warns or errors when bundle size exceeds configured thresholds.

### `package.json`
- Lists runtime dependencies (`@angular/core`, `@angular/common`, `@angular/forms`, `rxjs`, `zone.js`).
- Lists build tooling (`@angular/cli`, `@angular-devkit/build-angular`, `@angular/compiler-cli`, `typescript`).
- Defines convenient scripts: `npm start` (`ng serve`) and `npm run build` (`ng build`).

### `src/`
Contains everything compiled or copied into the web app. Files outside `src/` are configuration files used by tooling.

### `src/app/`
Holds application logic: components, models, directives, pipes, and services. In standalone Angular 18 apps, there is no mandatory `app.module.ts`—components declare their own `imports: [...]` directly.

### `src/assets/`
Stores static files (logos, icons, JSON fixtures, SVGs) that bypass TypeScript compilation and are served directly under `/assets/...`.

### `src/main.ts`
Minimal entry point responsible only for bootstrapping `AppComponent` with `appConfig` and logging any fatal startup errors.
