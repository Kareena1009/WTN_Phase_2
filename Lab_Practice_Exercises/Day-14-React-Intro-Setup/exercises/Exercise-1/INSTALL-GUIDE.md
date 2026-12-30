# Node.js and npm Installation Guide

This guide walks through installing **Node.js (LTS)** and **npm** on Windows, macOS, and Linux, verifying your setup, and fixing common PATH or version-manager issues.

> **Recommended Version:** Node.js **20.x LTS** (or 18.x LTS+) with npm **10.x**. Vite 5 requires Node.js `>= 18.0.0`.

---

## 1. Windows Installation

### Option A: Official Installer (Simplest)
1. Download the **LTS** `.msi` installer from https://nodejs.org/.
2. Run the installer and keep **"Automatically install the necessary tools"** unchecked (unless you need native C++ add-ons).
3. Ensure **"Add to PATH"** is enabled (checked by default).
4. Close and reopen PowerShell or Windows Terminal.

### Option B: winget (Recommended for CLI users)
```powershell
winget install OpenJS.NodeJS.LTS
```

### Option C: nvm-windows (Multiple Node versions)
1. Download `nvm-setup.exe` from `https://github.com/coreybutler/nvm-windows/releases`.
2. Uninstall any standalone Node.js first to prevent conflicts.
3. Open an **Administrator** PowerShell and run:
```powershell
nvm install 20
nvm use 20
node -v
npm -v
```

---

## 2. macOS Installation

### Option A: Homebrew
```bash
brew install node@20
brew link node@20 --force --overwrite
```

### Option B: nvm (Node Version Manager)
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
source ~/.zshrc   # or ~/.bashrc
nvm install --lts
nvm use --lts
nvm alias default lts/*
```

### Option C: Official `.pkg` Installer
Download the macOS Installer (`.pkg`) from https://nodejs.org/ and follow the wizard.

---

## 3. Linux (Ubuntu / Debian / Fedora)

### Option A: nvm (Recommended)
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
source ~/.bashrc
nvm install --lts
nvm use --lts
```

### Option B: NodeSource APT Repository (Ubuntu/Debian)
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Option C: Fedora / RHEL
```bash
sudo dnf module enable nodejs:20 -y
sudo dnf install nodejs -y
```

---

## 4. Verification

Run the provided script for your OS:
- **Windows:** `.\verify-env.ps1`
- **macOS/Linux:** `chmod +x verify-env.sh && ./verify-env.sh`

Or run manually:
```bash
node -v
npm -v
npx -v
```

### Expected Output
```text
v20.18.0
10.8.2
10.8.2
```

---

## 5. Common Troubleshooting

| Issue | Symptom | Fix |
| --- | --- | --- |
| **PATH not updated** | `'node' is not recognized as an internal or external command` | Restart terminal. On Windows, check `System Properties -> Environment Variables -> Path` contains `C:\Program Files\nodejs\`. |
| **PowerShell execution policy** | `running scripts is disabled on this system` | Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` in PowerShell, or run scripts via `powershell -ExecutionPolicy Bypass -File .\verify-env.ps1`. |
| **Old Node version** | Vite complains `Node.js 18+ required` | Install LTS via `nvm install 20 && nvm use 20`, or remove old distro package (`sudo apt remove nodejs`). |
| **nvm not found on macOS/Linux** | `zsh: command not found: nvm` | Ensure the nvm snippet is in `~/.zshrc` or `~/.bashrc`, then run `source ~/.zshrc`. |
| **npm permission error (`EACCES`)** | Permission denied on global install | Avoid `sudo npm install -g`. Use `nvm` or configure npm's user prefix: `npm config set prefix ~/.npm-global`. |
| **Corporate proxy / SSL error** | `unable to get local issuer certificate` | Check `npm config list`, configure proxy via `npm config set proxy http://host:port`, or verify network certificates with IT. |
