# Exercise 1 — Install TypeScript

## Overview
Sets up the TypeScript `5.6.3` development environment with Node.js and npm, configures strict compilation via `tsconfig.json`, verifies the compiler using automated scripts for both Windows PowerShell and Bash, and runs a sample `hello.ts` program.

## Implementation Explanation
- **`INSTALLATION-GUIDE.md`** explains installing Node.js LTS, global TypeScript (`npm install -g typescript@5.6.3`), local project TypeScript (`npm install --save-dev typescript@5.6.3`), and fixing common setup errors.
- **`tsconfig.json`** enables `strict: true`, compiles ES2022 targets to CommonJS, and outputs JavaScript into `dist/`.
- **`hello.ts`** declares strongly typed variables and a typed `greetStudent()` function using a sample student record (`Aarav Sharma`).
- **`verify-ts.ps1` / `verify-ts.sh`** check `node`, `npm`, and `tsc` availability, print versions, compile `hello.ts`, and execute `dist/hello.js`.

## Files Included
- `INSTALLATION-GUIDE.md`
- `package.json`
- `tsconfig.json`
- `hello.ts`
- `verify-ts.ps1`
- `verify-ts.sh`

## How to Run
```bash
cd Day-23-TypeScript-Fundamentals/exercises/Exercise-1
npm install
npx tsc -v
npm run build
npm start
```
Or run the verification script:
```powershell
# Windows PowerShell
.\verify-ts.ps1
```
```bash
# macOS / Linux
chmod +x verify-ts.sh && ./verify-ts.sh
```

## Sample Input
No external stdin required. `hello.ts` uses:
- `studentName = "Aarav Sharma"`
- `department = "Computer Science"`
- `marks = 88.5`

## Expected Output
```text
Version 5.6.3
=== TypeScript 5.6.3 Verification ===
TypeScript compiler is installed and working properly!
Hello, Aarav Sharma (Computer Science)! Marks: 88.5% | Status: Passed
```
