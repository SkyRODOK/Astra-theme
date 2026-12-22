# Astra-theme v1 (Pterodactyl 1.x Theme + 22 Protect Suite)

Tema **Cyber Ocean Glass + Retro 16-Bit** untuk Pterodactyl Panel 1.x yang langsung terintegrasi dengan **22 Modul Protect Panel** (semua bisa di-ON/OFF satuan secara live dari web panel) dan bisa dipasang siapa saja cukup dengan **1 perintah dari GitHub**.

## Install 1 Perintah dari GitHub

> *Pemilik repo: ganti `USERNAME` di bawah dan pada baris `GITHUB_REPO="USERNAME/Astra-theme"` di file `install.sh` dengan username GitHub kamu.*

```bash
curl -fsSL https://raw.githubusercontent.com/USERNAME/Astra-theme/main/install.sh | sudo bash
```

Setelah selesai, refresh panel di browser dengan **`Ctrl + F5`**.

*(Jika file `install.sh` masih default `USERNAME/Astra-theme`, jalankan sambil mengisi nama repo kamu:)*

```bash
curl -fsSL https://raw.githubusercontent.com/USERNAME/Astra-theme/main/install.sh | sudo bash -s -- USERNAME/Astra-theme
```

## Install Lokal (Tanpa GitHub)

```bash
unzip Astra-theme-v1.zip && cd Astra-theme && sudo bash install.sh
```

*(Jika folder Pterodactyl bukan `/var/www/pterodactyl`, tambahkan `PANEL_DIR=/path/panel` sebelum `bash`.)*

---

## Fitur Utama Astra-theme v1

- **1-Command GitHub Install:** Pasang tema + 22 proteksi + Global Chat sekaligus dalam satu perintah.
- **22 Modul Protect Panel (ON / OFF Satuan & Live):**
  - *Menu & Sistem Admin:* Kunci Settings, Mail, Advanced, Locations, Nodes, Nests & Eggs, Mounts, Database Hosts, dan Sembunyikan Sidebar Terkunci otomatis.
  - *User & API Keys:* Isolasi & Kunci User, Isolasi Admin API Key, Limit Client API Key (maks. 10), Kunci 2FA.
  - *Anti-Rusuh Server Admin:* Isolasi Daftar Server Admin, Anti-Hapus, Anti-Reinstall/Toggle Install, Anti-Suspend, Anti-Edit Detail/Build/Startup, Anti-Transfer, Anti-Edit Database Server Orang Lain.
  - *Client & File Manager:* Kunci View Server & File Manager hanya untuk Owner/Pemilik Server.
  - **Multi-Owner Fleksibel:** Daftar **Owner User IDs** bisa diatur bebas (default `1`, bisa `1, 2`, dst.) tanpa watermark pihak ketiga.
- **Astra Studio v1 (Khusus Root Admin):** Tombol **Astra Studio** di kanan bawah & sidebar **hanya muncul dan hanya bisa dipakai oleh Root Admin** (backend API menolak non-admin dengan `403`). Semua perubahan Theme & Protect langsung tersimpan live ke server.
- **Tampilan Lengkap:** 4 Grafik Cyber Telemetry HUD Live, Console Power/Pause/Snippets/Tab Autocomplete, File Manager Zen Bar, 3-Zone Floating Navbar, Global Chat + Typing Indicator, 55 Icon Retro 16-Bit, Login Portal 3D, dan Astra Protect Shield Error Pages (`403/404/500/503`).

---

## Kelola Tanpa Hafal Banyak Command

Cukup ketik 1 perintah di VPS untuk membuka menu interaktif (Update GitHub, ON/OFF Protect, Atur Owner IDs, PIN, Lock File, Uninstall):

```bash
sudo astra-theme
```

Atau uninstall 1 perintah langsung dari GitHub:

```bash
curl -fsSL https://raw.githubusercontent.com/USERNAME/Astra-theme/main/install.sh | sudo bash -s -- --uninstall
```
