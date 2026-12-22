#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# Astra-theme v1 — 1-Command GitHub & Local Installer (Theme + 22 Protect Modules)
#
# UNTUK PEMILIK REPO GITHUB:
# Cukup ganti GITHUB_REPO di bawah ini 1x saja dengan username GitHub kamu,
# misalnya: GITHUB_REPO="namauser/Astra-theme"
# Setelah itu siapapun cukup paste 1 perintah ini di VPS:
#   curl -fsSL https://raw.githubusercontent.com/namauser/Astra-theme/main/install.sh | sudo bash
# ==============================================================================
VERSION="1"
GITHUB_REPO="SkyRODOK/Astra-theme"
GITHUB_BRANCH="main"
SRC_DIR="/opt/astra-theme"
REPO_CONF="/etc/astra-theme-repo.conf"

# Auto-elevate to root/sudo (safe for local scripts, explicit error for /dev/fd/ process substitution)
if [ "${EUID:-$(id -u)}" -ne 0 ]; then
  if command -v sudo >/dev/null 2>&1 && [ -f "${0:-}" ] && [[ "${0:-}" != /dev/fd/* ]] && [[ "${0:-}" != /proc/* ]]; then
    exec sudo -E bash "$0" "$@"
  fi
  echo "[!] Jalankan script ini sebagai root atau gunakan sudo:"
  echo "    sudo bash install.sh"
  echo "    atau: curl -fsSL https://raw.githubusercontent.com/${GITHUB_REPO}/${GITHUB_BRANCH}/install.sh | sudo bash"
  exit 1
fi

# Parse optional repo arg (e.g. `... | sudo bash -s -- user/Astra-theme`) or --uninstall
ACTION="install"
PASS_ARGS=()
INLINE_REPO=""

for arg in "$@"; do
  if [ "$arg" = "--uninstall" ] || [ "$arg" = "uninstall" ]; then
    ACTION="uninstall"
  elif [[ "$arg" == */* ]] && [[ "$arg" != -* ]] && [ -z "$INLINE_REPO" ]; then
    INLINE_REPO="$arg"
  else
    PASS_ARGS+=("$arg")
  fi
done

if [ "$ACTION" = "uninstall" ]; then
  if [ -x /usr/local/bin/astra-theme ]; then
    exec /usr/local/bin/astra-theme uninstall ${PASS_ARGS[@]+"${PASS_ARGS[@]}"}
  elif [ -f "$SRC_DIR/astra-theme" ]; then
    exec bash "$SRC_DIR/astra-theme" uninstall ${PASS_ARGS[@]+"${PASS_ARGS[@]}"}
  else
    echo "[!] Astra-theme v${VERSION} belum terpasang di VPS ini."
    exit 1
  fi
fi

SCRIPT_DIR=""
if [ -n "${BASH_SOURCE[0]:-}" ] && [ -f "${BASH_SOURCE[0]}" ]; then
  SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
fi

if [ -n "$SCRIPT_DIR" ] && [ -f "$SCRIPT_DIR/astra-theme" ] && [ -d "$SCRIPT_DIR/assets" ] && [ -d "$SCRIPT_DIR/protect" ]; then
  echo "[*] Memasang Astra-theme v${VERSION} dari folder lokal: $SCRIPT_DIR"
  rm -rf "$SRC_DIR"
  mkdir -p "$SRC_DIR"
  cp -a "$SCRIPT_DIR"/. "$SRC_DIR"/
else
  REPO="${INLINE_REPO:-${ASTRA_REPO:-$GITHUB_REPO}}"
  BRANCH="${ASTRA_BRANCH:-$GITHUB_BRANCH}"

  if [ "$REPO" = "USERNAME/Astra-theme" ] || [ -z "$REPO" ]; then
    echo "========================================================="
    echo "  Astra-theme v${VERSION} GitHub Installer"
    echo "========================================================="
    if [ -r /dev/tty ]; then
      read -rp "Masukkan repo GitHub (format: username/Astra-theme): " REPO </dev/tty
    else
      echo "[!] Set GITHUB_REPO di install.sh atau kirim argumen repo: ... | sudo bash -s -- username/Astra-theme"
      exit 1
    fi
  fi
  if [ -z "$REPO" ]; then
    echo "[!] Repository GitHub tidak boleh kosong."
    exit 1
  fi

  command -v curl >/dev/null 2>&1 || { echo "[!] curl belum terpasang (install: apt install -y curl)."; exit 1; }
  command -v tar >/dev/null 2>&1 || { echo "[!] tar belum terpasang."; exit 1; }

  echo "[*] Mengunduh Astra-theme v${VERSION} dari GitHub (${REPO} @ ${BRANCH})..."
  TMP_DIR="$(mktemp -d)"
  trap 'rm -rf "$TMP_DIR"' EXIT
  curl -fsSL "https://github.com/${REPO}/archive/refs/heads/${BRANCH}.tar.gz" -o "$TMP_DIR/repo.tar.gz"
  tar -xzf "$TMP_DIR/repo.tar.gz" -C "$TMP_DIR"
  EXTRACTED="$(find "$TMP_DIR" -mindepth 1 -maxdepth 1 -type d | head -n 1)"

  if [ ! -f "$EXTRACTED/astra-theme" ] || [ ! -d "$EXTRACTED/assets" ] || [ ! -d "$EXTRACTED/protect" ]; then
    echo "[!] Struktur repository GitHub tidak sesuai. Pastikan isi folder Astra-theme berada di root repo."
    exit 1
  fi

  rm -rf "$SRC_DIR"
  mkdir -p "$SRC_DIR"
  cp -a "$EXTRACTED"/. "$SRC_DIR"/
  printf 'ASTRA_REPO="%s"\nASTRA_BRANCH="%s"\n' "$REPO" "$BRANCH" > "$REPO_CONF"
  rm -rf "$TMP_DIR"
  trap - EXIT
fi

install -m 755 "$SRC_DIR/astra-theme" /usr/local/bin/astra-theme
echo "[+] Perintah 'astra-theme' terpasang di /usr/local/bin/astra-theme"
exec /usr/local/bin/astra-theme install ${PASS_ARGS[@]+"${PASS_ARGS[@]}"}
