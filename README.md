# DigitalForApp (`digitalforapp.com`)

Website resmi pusat ekosistem aplikasi **DigitalForApp** — etalase portofolio produk perangkat lunak, Sistem Kasir Digital Koperasi Kelurahan Merah Putih (KKMP), direktori portal tenant aktif, serta kanal konsultasi & permintaan demo.

Dibangun dengan HTML, CSS, dan JavaScript murni (**tanpa framework berat** dan **tanpa proses build**) agar sangat cepat dimuat, mudah dipelihara, dan langsung siap dipasang di Nginx VPS.

---

## Struktur Proyek

```text
DIGITAL-FOR-APP/
├── index.html                   # Struktur halaman utama & SEO metadata
├── styles/
│   └── main.css                 # Sistem desain "Hybrid Eksekutif" (Obsidian + Ivory + Gold + Crimson)
├── scripts/
│   └── app.js                   # Logika katalog, filter kategori, pencarian portal, artikel, modal & form WA
├── data/
│   ├── apps-data.js             # Pusat data untuk menambah/mengubah aplikasi & portal
│   └── articles-data.js         # Pusat data untuk menambah/mengubah Wawasan & Artikel editorial
├── assets/
│   ├── favicon.svg              # Ikon logo DFA
│   ├── images/                  # Aset gambar showcase produk (PNG)
│   └── videos/                  # Rekaman video demo MP4 & poster portal
└── deploy/
    └── nginx-digitalforapp.conf # Konfigurasi Nginx terisolasi untuk digitalforapp.com
```

---

## Kebijakan Keamanan Pratinjau Portal

Seluruh kartu portal klien maupun tombol pratinjau aplikasi di website utama ini **tidak mengarahkan pengunjung ke halaman login produksi (`login.html`) dan tidak menyediakan input username/password**.

Sebagai gantinya, saat pengunjung menekan **Lihat Pratinjau & Video**, sistem membuka modal interaktif dengan dua mode:
1. **Tur Video Singkat** — tur animasi 4 adegan berdurasi 20 detik (atau memutar rekaman MP4 asli jika `videoUrl` diisi).
2. **Tampilan Dashboard (Read-Only)** — simulasi metrik harian, transaksi kasir, dan pantauan stok bersifat baca-saja (*read-only*).

---

## Cara Menambah Aplikasi, Portal, Artikel, atau Video Baru

Anda **tidak perlu mengubah HTML/CSS**. Cukup edit file di dalam folder `data/`:

1. **Menambah Aplikasi Baru (`data/apps-data.js`):**
   Tambahkan satu objek baru di dalam array `applications: [ ... ]` (`id`, `code`, `name`, `category`, `status`, `tagline`, `description`, `image`, `highlights`, `targetUsers`, serta opsional `preview` / `videoUrl`).
2. **Menambah Portal Kelurahan / Tenant Baru (`data/apps-data.js`):**
   Tambahkan satu objek baru di dalam array `tenantPortals: [ ... ]` (`id`, `name`, `region`, `domain`, `accessPolicy`, `badge`, `status`, `note`, `videoUrl`, dan data simulasi `preview`).
3. **Menambah Artikel Baru (`data/articles-data.js`):**
   Salin salah satu objek di dalam array `articles: [ ... ]`, tempel di urutan paling atas, ubah `slug` (unik untuk tautan langsung `#artikel/<slug>`), `title`, `category`, `date`, `dateDisplay`, `readTime`, `author`, `excerpt`, `image`, `lead`, `sections`, `callout`, `takeaways`, serta `relatedAppId`. Set `featured: true` hanya pada satu artikel pilihan utama.
4. **Menampilkan Rekaman Video MP4 Asli (Opsional):**
   Simpan file video (misalnya `assets/videos/demo-kkmp.mp4`), lalu isi `videoUrl: 'assets/videos/demo-kkmp.mp4'` pada portal atau aplikasi terkait. Pemutar akan otomatis memakai `<video>` untuk file tersebut.
5. Simpan perubahan lalu salin ulang ke direktori web server VPS (`/home/digitalforapp/htdocs/digitalforapp.com/dfa-site/` atau `/var/www/digitalforapp`).

---

## Panduan Pemasangan di VPS (`187.53.136.106`) Tanpa Mengganggu Tenant Lain

### 1. Bersihkan DNS Hostinger (`digitalforapp.com`)
Pastikan masalah `ERR_SSL_PROTOCOL_ERROR` tidak berulang dengan memastikan di **DNS Zone Editor Hostinger**:
- **HAPUS** record `A` `@` → `153.92.10.191`
- **HAPUS** record `AAAA` `@` → `2a02:4780:6:1515:0:965:657c:3`
- **PERTAHANKAN** hanya record `A` `@` → `187.53.136.106` dan `www` → `187.53.136.106` (jangan ubah record subdomain/wildcard `*` tenant yang sudah berjalan).

### 2. Salin File Website ke VPS
```bash
sudo mkdir -p /var/www/digitalforapp
sudo rsync -av --exclude='.git' --exclude='deploy' ./ /var/www/digitalforapp/
sudo chown -R www-data:www-data /var/www/digitalforapp
```

### 3. Pasang Konfigurasi Nginx Terisolasi & Terbitkan SSL
```bash
sudo cp deploy/nginx-digitalforapp.conf /etc/nginx/sites-available/digitalforapp.conf
sudo ln -sf /etc/nginx/sites-available/digitalforapp.conf /etc/nginx/sites-enabled/digitalforapp.conf
sudo nginx -t && sudo systemctl reload nginx

# Terbitkan sertifikat SSL khusus domain utama (tidak menimpa sertifikat tenant lain)
sudo certbot --nginx -d digitalforapp.com -d www.digitalforapp.com

# Uji perpanjangan otomatis SSL
sudo certbot renew --dry-run
```
