#!/usr/bin/env bash
set -euo pipefail

# Astra-theme v1 Uninstaller
REMOVE_CLI="false"
ARGS=()
for arg in "$@"; do
  if [ "$arg" = "--remove-cli" ]; then
    REMOVE_CLI="true"
  else
    ARGS+=("$arg")
  fi
done

if [ "${EUID:-$(id -u)}" -ne 0 ]; then
  if command -v sudo >/dev/null 2>&1; then
    exec sudo -E bash "$0" "$@"
  fi
  echo "[!] Jalankan dengan sudo atau user root."
  exit 1
fi

if [ -x /usr/local/bin/astra-theme ]; then
  /usr/local/bin/astra-theme uninstall ${ARGS[@]+"${ARGS[@]}"}
elif [ -f /opt/astra-theme/astra-theme ]; then
  bash /opt/astra-theme/astra-theme uninstall ${ARGS[@]+"${ARGS[@]}"}
else
  echo "[!] Astra-theme v1 belum terpasang."
  exit 1
fi

if [ "$REMOVE_CLI" = "true" ]; then
  rm -rf /opt/astra-theme /usr/local/bin/astra-theme /etc/astra-theme-repo.conf
  echo "[+] CLI & direktori /opt/astra-theme ikut dihapus."
fi
