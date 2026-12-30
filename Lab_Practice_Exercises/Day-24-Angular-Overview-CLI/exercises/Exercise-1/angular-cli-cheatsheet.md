# Angular CLI Cheat Sheet

| Command | Alias | Purpose |
|---|---|---|
| `ng version` | `ng v` | Display installed Angular CLI, Node.js, and package versions |
| `ng new <app-name>` | `ng n` | Scaffold a new Angular workspace and standalone application |
| `ng generate component <name>` | `ng g c <name>` | Generate a new standalone component (`ts`, `html`, `css`, optional `spec.ts`) |
| `ng generate service <name>` | `ng g s <name>` | Generate an injectable Angular service |
| `ng generate pipe <name>` | `ng g p <name>` | Generate a custom pipe |
| `ng serve` | `ng s` | Start the live-reloading local dev server at `http://localhost:4200` |
| `ng serve --open --port 4300` | `ng s -o` | Serve on a custom port and automatically open the browser |
| `ng build` | `ng b` | Compile the app into `dist/<project>/browser` for production |
| `ng build --configuration development` | — | Build without minification, with source maps enabled |
| `ng test` | `ng t` | Execute unit tests using Karma + Jasmine |
| `ng update` | — | Update Angular packages and run migration schematics |
