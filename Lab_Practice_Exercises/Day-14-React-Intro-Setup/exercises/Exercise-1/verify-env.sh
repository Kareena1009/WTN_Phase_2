#!/usr/bin/env bash
# verify-env.sh — Verify Node.js, npm, and npx environment on macOS / Linux

set -u

GREEN="\033[0;32m"
RED="\033[0;31m"
YELLOW="\033[0;33m"
CYAN="\033[0;36m"
RESET="\033[0m"

ALL_OK=0

echo -e "${CYAN}==========================================${RESET}"
echo -e "${CYAN}  React / Vite Environment Check (Unix)   ${RESET}"
echo -e "${CYAN}==========================================${RESET}"
echo ""

check_cmd() {
  local name="$1"
  local flag="$2"
  local min_major="${3:-0}"

  if ! command -v "$name" >/dev/null 2>&1; then
    echo -e "${RED}[FAIL]${RESET} $name is not installed or not in PATH."
    ALL_OK=1
    return
  fi

  local ver loc
  ver="$("$name" "$flag" 2>&1 | tr -d '[:space:]')"
  loc="$(command -v "$name")"
  echo -e "${GREEN}[OK]${RESET}   $name -> $ver  ($loc)"

  if [ "$min_major" -gt 0 ]; then
    local major
    major="$(echo "$ver" | sed -E 's/^v?([0-9]+).*/\1/')"
    if [ "$major" -lt "$min_major" ] 2>/dev/null; then
      echo -e "${YELLOW}[WARN]${RESET} $name major version $major is below recommended minimum $min_major."
      ALL_OK=1
    fi
  fi
}

check_cmd "node" "-v" 18
check_cmd "npm" "-v" 9
check_cmd "npx" "-v" 0

echo ""
echo "Optional Tools:"
if command -v git >/dev/null 2>&1; then
  echo -e "${GREEN}[OK]${RESET}   git -> $(git --version)"
else
  echo -e "${YELLOW}[INFO]${RESET} git not found (optional, recommended for WTN repo)."
fi

if [ -s "${HOME}/.nvm/nvm.sh" ]; then
  echo -e "${GREEN}[OK]${RESET}   nvm found at ${HOME}/.nvm"
else
  echo "[INFO] nvm not detected (optional)."
fi

echo ""
if [ "$ALL_OK" -eq 0 ]; then
  echo -e "${GREEN}SUCCESS: Your system is ready to create React apps with Vite!${RESET}"
  exit 0
else
  echo -e "${RED}ACTION REQUIRED: Review the [FAIL]/[WARN] messages above and see INSTALL-GUIDE.md.${RESET}"
  exit 1
fi
