# Exercise 1 — Install Node.js and npm

## Implementation Explanation
Before building React applications with Vite, your machine needs the **Node.js** JavaScript runtime (v18+ required; v20 LTS recommended) and the **npm** package manager. This exercise provides:

1. **`INSTALL-GUIDE.md`**: Step-by-step installation instructions for Windows, macOS, and Linux (including `winget`, Homebrew, `apt`/`dnf`, and `nvm`), plus a troubleshooting table for common PATH, execution policy, and permission issues.
2. **`verify-env.ps1`**: PowerShell script for Windows that checks `node`, `npm`, `npx`, and optional `git`/`nvm` installations, validates minimum major versions, and exits cleanly with status `0` or `1`.
3. **`verify-env.sh`**: Equivalent Bash script for macOS and Linux with colorized pass/warn/fail output.

## Sample Input & Output

### Running on Windows (PowerShell)
```powershell
cd Day-14-React-Intro-Setup\exercises\Exercise-1
.\verify-env.ps1
```

### Sample Expected Output (Pass)
```text
========================================
  React / Vite Environment Check (Win)
========================================

[OK]   node -> v20.18.0  (C:\Program Files\nodejs\node.exe)
[OK]   npm -> 10.8.2  (C:\Program Files\nodejs\npm.ps1)
[OK]   npx -> 10.8.2  (C:\Program Files\nodejs\npx.ps1)

Optional Tools:
[OK]   git -> git version 2.47.0.windows.1
[INFO] nvm not detected (optional).

SUCCESS: Your system is ready to create React apps with Vite!
```

### Sample Expected Output (Failure)
```text
[FAIL] node is not installed or not in PATH.
[FAIL] npm is not installed or not in PATH.
ACTION REQUIRED: Review the [FAIL]/[WARN] messages above and see INSTALL-GUIDE.md.
```

## How to Run
1. Follow `INSTALL-GUIDE.md` for your operating system if Node.js is not yet installed.
2. Run the verification script:
   - **Windows:**
     ```powershell
     .\verify-env.ps1
     ```
     *(If blocked by execution policy: `powershell -ExecutionPolicy Bypass -File .\verify-env.ps1`)*
   - **macOS / Linux:**
     ```bash
     chmod +x verify-env.sh
     ./verify-env.sh
     ```
3. Confirm you see `SUCCESS: Your system is ready to create React apps with Vite!`.
