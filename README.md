# Dashboard Report MAX

Halaman web statis (GitHub Pages) berisi semua report area MAX. Klik kartu → spreadsheet tampil di halaman.

## Tambah / ubah report
Edit `reports.js` — isi `url` dengan link Google Sheets. Kartu dengan `url: ""` tampil sebagai "Link belum diisi".

## Publish ke GitHub Pages
1. Buat repo baru di github.com (mis. `dashboard-report-max`).
2. Di folder ini:
   ```
   git remote add origin https://github.com/<username>/dashboard-report-max.git
   git push -u origin main
   ```
3. Repo → Settings → Pages → Source: *Deploy from a branch*, Branch `main` / `(root)` → Save.
4. Dashboard aktif di `https://<username>.github.io/dashboard-report-max/`.

## Catatan akses
Spreadsheet tetap mengikuti izin Google Sheets. Agar tim bisa melihat di dashboard, share sheet ke akun mereka
atau "Siapa saja yang memiliki link — Viewer". Repo publik membuat link sheet terlihat publik.
