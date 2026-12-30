# Node.js & Angular CLI Installation Guide

## 1. Install Node.js (LTS)
Angular 18 requires **Node.js `^18.19.1 || ^20.11.1 || >=22.0.0`**.
1. Download the LTS installer from [https://nodejs.org](https://nodejs.org).
2. Run the installer with npm included and restart your terminal.
3. Verify versions:
   ```bash
   node -v
   npm -v
   ```

## 2. Install Angular CLI Globally
```bash
npm install -g @angular/cli@18.2.0
```
Verify installation:
```bash
ng version
```
Expected summary output:
```text
     _                      _                 ____ _     ___
    / \   _ __   __ _ _   _| | __ _ _ __     / ___| |   |_ _|
   / △ \ | '_ \ / _` | | | | |/ _` | '__|   | |   | |    | |
  / ___ \| | | | (_| | |_| | | (_| | |      | |___| |___ | |
 /_/   \_\_| |_|\__, |\__,_|_|\__,_|_|       \____|_____|___|
                |___/

Angular CLI: 18.2.x
Node: 20.18.x
Package Manager: npm 10.x.x
```

## 3. Create & Serve a Project
```bash
ng new student-angular-app --routing=false --style=css
cd student-angular-app
ng serve --open
```
Navigate to `http://localhost:4200/` in your browser.

## 4. Run Automated Verification
- **Windows (PowerShell):**
  ```powershell
  .\verify-angular.ps1
  ```
- **macOS / Linux (Bash):**
  ```bash
  chmod +x verify-angular.sh && ./verify-angular.sh
  ```

## 5. Troubleshooting
| Problem | Fix |
|---|---|
| `ng: command not found` | Add npm global bin path (`npm config get prefix`) to `PATH` or run `npx @angular/cli@18.2.0`. |
| PowerShell script policy error | Run `Set-ExecutionPolicy -Scope Process Bypass` before `.\verify-angular.ps1`. |
| Port `4200` already in use | Run `ng serve --port 4300`. |
