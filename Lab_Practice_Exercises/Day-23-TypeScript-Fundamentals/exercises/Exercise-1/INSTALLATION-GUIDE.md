# TypeScript Installation Guide

This guide walks through installing Node.js, npm, and **TypeScript 5.6.3** (both globally and as a project dev dependency), configuring `tsconfig.json`, and compiling/running your first `.ts` file.

---

## 1. Prerequisites — Install Node.js & npm
1. Download the **Node.js 20 LTS** installer from [https://nodejs.org](https://nodejs.org).
2. Run the installer with default options (ensures `node` and `npm` are added to `PATH`).
3. Restart your terminal and verify:
   ```bash
   node -v
   npm -v
   ```
   Expected output:
   ```text
   v20.18.0
   10.8.2
   ```

---

## 2. Install TypeScript Globally
Installing TypeScript globally makes the `tsc` CLI available in any directory:
```bash
npm install -g typescript@5.6.3
```
Verify the global installation:
```bash
tsc -v
```
Expected output:
```text
Version 5.6.3
```

---

## 3. Install TypeScript Locally (Recommended for Projects)
Pinning TypeScript as a `devDependency` ensures every team member builds with the exact same compiler version:
```bash
npm init -y
npm install --save-dev typescript@5.6.3
```
Verify the local compiler using `npx`:
```bash
npx tsc -v
```
Expected output:
```text
Version 5.6.3
```

---

## 4. Initialize & Configure `tsconfig.json`
Generate a starter config:
```bash
npx tsc --init
```
This exercise ships with a clean, preconfigured `tsconfig.json`:
- `"target": "ES2022"` — modern JavaScript output
- `"module": "CommonJS"` — directly runnable with `node`
- `"outDir": "./dist"` — separates compiled `.js` output from `.ts` source
- `"strict": true` — enables all strict type-checking flags

---

## 5. Compile and Run `hello.ts`
```bash
npx tsc
node dist/hello.js
```
Or use the npm scripts defined in `package.json`:
```bash
npm run build
npm start
```

---

## 6. Run the Automated Verification Script
- **Windows (PowerShell):**
  ```powershell
  .\verify-ts.ps1
  ```
- **macOS / Linux (Bash):**
  ```bash
  chmod +x verify-ts.sh
  ./verify-ts.sh
  ```

---

## 7. Common Troubleshooting
| Issue | Solution |
|---|---|
| `'tsc' is not recognized` | Re-run `npm install -g typescript@5.6.3`, check npm global bin folder is in `PATH`, or use `npx tsc`. |
| PowerShell blocks `.ps1` execution | Run `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` before `.\verify-ts.ps1`. |
| `Cannot find name 'console'` | Install `@types/node` or ensure `"lib": ["ES2022", "DOM"]` / Node environment types are available. |
| Outdated JS output | Delete `dist/` and re-run `npm run build`. |
