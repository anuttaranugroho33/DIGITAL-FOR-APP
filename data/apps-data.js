/**
 * ============================================================================
 * DATA KATALOG & DIREKTORI PORTAL — DIGITALFORAPP (digitalforapp.com)
 * ============================================================================
 * File ini adalah satu-satunya pusat data untuk seluruh isi katalog aplikasi
 * dan direktori portal klien di website utama digitalforapp.com.
 *
 * CARA MENAMBAH APLIKASI BARU:
 * 1. Gulir ke bagian `applications: [ ... ]` di bawah.
 * 2. Salin salah satu blok `{ ... }`, tempel di posisi yang diinginkan
 *    (pisahkan dengan koma).
 * 3. Ubah `id`, `name`, `category`, `status`, `tagline`, `description`,
 *    `highlights`, `targetUsers`, `image`, serta `launchUrl` (jika ada).
 * 4. Simpan file ini — tampilan website otomatis diperbarui tanpa perlu
 *    mengubah kode HTML, CSS, atau JavaScript lainnya.
 *
 * CARA MENAMBAH PORTAL KELURAHAN / TENANT BARU:
 * 1. Gulir ke bagian `tenantPortals: [ ... ]` di bawah.
 * 2. Salin satu blok `{ ... }`, lalu sesuaikan `name`, `region`, `domain`,
 *    `url`, `badge`, dan `note`.
 * ============================================================================
 */

window.DFA_DATA = {
  site: {
    brandName: 'DigitalForApp',
    shortMark: 'DFA',
    domain: 'digitalforapp.com',
    whatsappNumber: '628561411425',
    whatsappDisplay: '0856-1411-425',
    location: 'Jakarta, Indonesia',
    year: '2026',
    tagline:
      'Pusat Resmi Ekosistem Aplikasi Web, Sistem Kasir Digital Koperasi, & Solusi Perangkat Lunak Terintegrasi.',
  },

  categories: [
    'Semua',
    'Koperasi Digital',
    'Kasir & Retail',
    'Operasional & Kustom',
  ],

  applications: [
    {
      id: 'kkmp-kasir',
      featured: true,
      code: 'PRD-01',
      name: 'Sistem Kasir Digital KKMP',
      category: 'Koperasi Digital',
      status: 'Aktif • Multi-Tenant',
      version: 'v3.2 Enterprise',
      tagline:
        'Sistem kasir digital terintegrasi untuk Koperasi Kelurahan Merah Putih (KKMP) dengan pemisahan tenant per wilayah, transaksi cepat, dan transparansi saldo anggota.',
      description:
        'Dirancang khusus sebagai tulang punggung operasional Koperasi Kelurahan Merah Putih. Setiap kelurahan mendapatkan subdomain, basis data, identitas visual, dan kontrol hak akses yang terisolasi rapi dalam satu infrastruktur handal.',
      image: 'assets/images/app-kkmp.png',
      imageAlt: 'Perangkat kasir modern Sistem Kasir Digital KKMP dan kartu anggota nirsentuh',
      highlights: [
        'Kasir POS Cepat & Struk Digital Otomatis',
        'Portal Cek Saldo & Poin Mandiri Anggota',
        'Arsitektur Multi-Tenant Terisolasi per Kelurahan',
        'Laporan Keuangan, Stok & Inventaris Real-Time',
      ],
      targetUsers: 'Koperasi Kelurahan Merah Putih (KKMP) & Unit Usaha Koperasi',
      launchUrl: '#portal',
      launchLabel: 'Lihat Portal Klien Aktif',
      isInternalAnchor: true,
    },
    {
      id: 'warung-kdkmp',
      featured: false,
      code: 'PRD-02',
      name: 'Warung KDKMP',
      category: 'Koperasi Digital',
      status: 'Aktif',
      version: 'v2.4 Retail Unit',
      tagline:
        'Platform operasional dan etalase digital terpadu untuk unit usaha Warung Koperasi Desa/Kelurahan Merah Putih.',
      description:
        'Memudahkan pengelola warung koperasi mencatat barang masuk, menetapkan harga khusus anggota dan umum, serta memantau omzet harian tanpa proses pembukuan manual yang berisiko selisih.',
      image: 'assets/images/app-warung.png',
      imageAlt: 'Antarmuka ringkas Warung KDKMP pada laptop dan tablet di ruang usaha',
      highlights: [
        'Manajemen Stok & Tingkatan Harga Anggota',
        'Rekap Transaksi Harian & Laba Kotor Otomatis',
        'Terintegrasi Penuh ke Ekosistem Koperasi',
      ],
      targetUsers: 'Unit Usaha Warung KDKMP, Gerai Sembako & Minimarket Koperasi',
      launchUrl: '',
      launchLabel: 'Ajukan Demo',
      isInternalAnchor: false,
    },
    {
      id: 'tarakasir-suite',
      featured: false,
      code: 'PRD-03',
      name: 'TaraKasir Suite',
      category: 'Kasir & Retail',
      status: 'Aktif',
      version: 'v2.0 POS & Lisensi',
      tagline:
        'Sistem kasir retail modern dengan manajemen aktivasi lisensi terstruktur untuk toko, minimarket, dan UMKM berkembang.',
      description:
        'Dibangun untuk kecepatan di meja kasir sekaligus kontrol lisensi yang tertata bagi pemilik beberapa cabang usaha. Mendukung pencetakan struk termal, pemindaian barcode, dan ringkasan penjualan harian.',
      image: 'assets/images/app-tarakasir.png',
      imageAlt: 'Terminal tablet POS TaraKasir Suite dan printer struk termal',
      highlights: [
        'Transaksi Cepat dengan Dukungan Printer Termal',
        'Aktivasi & Manajemen Lisensi Gerai Terpusat',
        'Laporan Penjualan, Shift Kasir & Laba Rugi',
      ],
      targetUsers: 'Toko Retail, Minimarket Mandiri, & Jaringan UMKM',
      launchUrl: '',
      launchLabel: 'Ajukan Demo',
      isInternalAnchor: false,
    },
    {
      id: 'portal-anggota',
      featured: false,
      code: 'PRD-04',
      name: 'Portal Anggota — Cek Saldo & Poin Mandiri',
      category: 'Koperasi Digital',
      status: 'Terintegrasi',
      version: 'Web Mobile Ready',
      tagline:
        'Akses mandiri bagi anggota koperasi untuk memantau saldo simpanan, riwayat belanja, dan perolehan poin secara transparan dari ponsel.',
      description:
        'Meningkatkan kepercayaan anggota koperasi melalui keterbukaan informasi langsung dari browser HP tanpa perlu mengunduh aplikasi tambahan. Terhubung langsung ke sistem kasir KKMP masing-masing wilayah.',
      image: 'assets/images/app-kkmp.png',
      imageAlt: 'Kartu keanggotaan dan sistem akses saldo mandiri koperasi',
      highlights: [
        'Ringan Dibuka Langsung di Browser Ponsel',
        'Transparansi Saldo Simpanan & Perolehan Poin',
        'Sinkronisasi Langsung dengan Kasir KKMP Wilayah',
      ],
      targetUsers: 'Seluruh Anggota Terdaftar Koperasi Kelurahan Merah Putih',
      launchUrl: 'https://cililitan.digitalforapp.com/login.html?tenant=cililitan',
      launchLabel: 'Contoh Portal (Cililitan)',
      isInternalAnchor: false,
    },
    {
      id: 'custom-engineering',
      featured: false,
      code: 'PRD-05',
      name: 'Pengembangan Aplikasi Kustom',
      category: 'Operasional & Kustom',
      status: 'Tersedia',
      version: 'Bespoke Architecture',
      tagline:
        'Perancangan dan pembangunan sistem web internal, portal instansi, serta otomatisasi operasional yang disesuaikan penuh dengan alur kerja Anda.',
      description:
        'Dari pemetaan kebutuhan hingga peluncuran di server produksi dengan domain khusus dan sertifikat keamanan SSL. Cocok bagi instansi, koperasi, atau perusahaan yang membutuhkan alur kerja spesifik yang tidak tersedia di software siap pakai.',
      image: 'assets/images/hero-showcase.png',
      imageAlt: 'Arsitektur sistem perangkat lunak kustom DigitalForApp',
      highlights: [
        'Arsitektur Khusus, Bersih & Mudah Dikembangkan',
        'Subdomain & Sertifikat SSL Terdedikasi',
        'Pendampingan Teknis Langsung dari Tim Kami',
      ],
      targetUsers: 'Instansi, Koperasi Skala Besar, & Perusahaan Swasta',
      launchUrl: '#kontak',
      launchLabel: 'Konsultasikan Kebutuhan',
      isInternalAnchor: true,
    },
  ],

  tenantPortals: [
    {
      id: 'cililitan',
      name: 'KKMP Cililitan Kramat Jati',
      region: 'Jakarta Timur',
      domain: 'cililitan.digitalforapp.com',
      url: 'https://cililitan.digitalforapp.com/login.html?tenant=cililitan',
      badge: 'Kasir & Portal Anggota',
      status: 'Aktif',
      note: 'Portal operasional penuh meliputi login kasir dan layanan Cek Saldo & Poin Mandiri anggota.',
    },
    {
      id: 'durensawit',
      name: 'KKMP Duren Sawit',
      region: 'Jakarta Timur',
      domain: 'durensawit.digitalforapp.com',
      url: 'https://durensawit.digitalforapp.com',
      badge: 'Tenant Produksi',
      status: 'Aktif',
      note: 'Portal layanan kasir digital terdedikasi untuk wilayah Kelurahan Duren Sawit.',
    },
    {
      id: 'pondokkelapa',
      name: 'KKMP Pondok Kelapa',
      region: 'Jakarta Timur',
      domain: 'pondokkelapa.digitalforapp.com',
      url: 'https://pondokkelapa.digitalforapp.com',
      badge: 'Tenant Produksi',
      status: 'Aktif',
      note: 'Sistem kasir dan manajemen transaksi koperasi untuk Kelurahan Pondok Kelapa.',
    },
    {
      id: 'malakasari',
      name: 'KKMP Malaka Sari',
      region: 'Jakarta Timur',
      domain: 'malakasari.digitalforapp.com',
      url: 'https://malakasari.digitalforapp.com',
      badge: 'Tenant Produksi',
      status: 'Aktif',
      note: 'Portal operasional kasir dan pelaporan unit usaha Kelurahan Malaka Sari.',
    },
    {
      id: 'papanggo',
      name: 'KKMP Papanggo',
      region: 'Jakarta Utara',
      domain: 'papanggo.digitalforapp.com',
      url: 'https://papanggo.digitalforapp.com',
      badge: 'Tenant Produksi',
      status: 'Aktif',
      note: 'Portal sistem kasir koperasi terpadu untuk wilayah Kelurahan Papanggo.',
    },
    {
      id: 'masa',
      name: 'Portal Masa',
      region: 'Tenant Aktif',
      domain: 'masa.digitalforapp.com',
      url: 'https://masa.digitalforapp.com',
      badge: 'Tenant Produksi',
      status: 'Aktif',
      note: 'Portal aplikasi web terkelola di bawah infrastruktur DigitalForApp.',
    },
  ],

  capabilities: [
    {
      number: '01',
      title: 'Arsitektur Multi-Tenant Terisolasi',
      description:
        'Setiap kelurahan atau mitra memiliki ruang kerja, basis data, dan subdomain terpisah agar performa tetap stabil dan data antar-unit tidak bercampur.',
    },
    {
      number: '02',
      title: 'Keamanan HTTPS & Keandalan Server',
      description:
        'Seluruh portal berjalan di atas infrastruktur server terdedikasi dengan enkripsi SSL aktif, konfigurasi domain terpisah, dan pemantauan berkelanjutan.',
    },
    {
      number: '03',
      title: 'Antarmuka Cepat & Siap di Lapangan',
      description:
        'Dirancang agar ringan dibuka di komputer kasir maupun ponsel anggota, meminimalkan waktu pelatihan petugas dan mempercepat layanan antrean.',
    },
    {
      number: '04',
      title: 'Dukungan Admin & Pendampingan Langsung',
      description:
        'Pembaruan fitur dan kendala operasional ditangani langsung oleh tim pengembang melalui kanal WhatsApp resmi tanpa birokrasi berbelit.',
    },
  ],

  processSteps: [
    {
      number: '01',
      title: 'Konsultasi & Pemetaan',
      description:
        'Diskusikan kebutuhan unit usaha, alur kasir, atau sistem kustom yang ingin dibangun melalui kontak resmi DigitalForApp.',
    },
    {
      number: '02',
      title: 'Penyiapan Tenant & Branding',
      description:
        'Kami menyiapkan subdomain khusus, sertifikat SSL, logo lembaga, dan struktur akun pengurus dalam hitungan hari.',
    },
    {
      number: '03',
      title: 'Peluncuran & Pendampingan',
      description:
        'Sistem siap digunakan langsung di operasional harian dengan pendampingan penuh dan opsi penambahan modul seiring pertumbuhan usaha.',
    },
  ],
};
