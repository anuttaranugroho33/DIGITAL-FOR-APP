/**
 * ============================================================================
 * DATA KATALOG & DIREKTORI PORTAL — DIGITALFORAPP (digitalforapp.com)
 * ============================================================================
 * File ini adalah satu-satunya pusat data untuk seluruh isi katalog aplikasi
 * dan direktori portal klien di website utama digitalforapp.com.
 *
 * KEBIJAKAN KEAMANAN PRATINJAU PORTAL:
 * - Seluruh portal klien dibuka dalam mode **Pratinjau Dashboard (Read-Only)**
 *   dan **Tur Video Singkat** demi menjaga keamanan akun pengurus dan mencegah
 *   akses input username/password secara terbuka dari website katalog.
 * - Jika Anda memiliki rekaman video MP4 asli (misalnya rekaman layar aplikasi),
 *   isi field `videoUrl: 'assets/videos/nama-video.mp4'` pada objek aplikasi
 *   atau portal terkait agar pemutar video otomatis memutar file tersebut.
 *
 * CARA MENAMBAH APLIKASI BARU:
 * 1. Gulir ke bagian `applications: [ ... ]` di bawah.
 * 2. Salin salah satu blok `{ ... }`, tempel di posisi yang diinginkan.
 * 3. Ubah `id`, `name`, `category`, `status`, `tagline`, `description`,
 *    `highlights`, `targetUsers`, `image`, serta objek `preview` (opsional).
 *
 * CARA MENAMBAH PORTAL KELURAHAN / TENANT BARU:
 * 1. Gulir ke bagian `tenantPortals: [ ... ]` di bawah.
 * 2. Salin satu blok `{ ... }`, lalu sesuaikan `name`, `region`, `domain`,
 *    `badge`, `note`, `videoUrl`, dan data simulasi `preview`.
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
      previewPortalId: 'cililitan',
      previewLabel: 'Tonton Video & Dashboard',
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
      previewAppId: 'warung-kdkmp',
      previewLabel: 'Tonton Video & Dashboard',
      videoUrl: '',
      preview: {
        subtitle: 'Unit Usaha Sembako & Retail Koperasi',
        domain: 'Modul Unit Warung KDKMP',
        accessPolicy: 'Mode Pratinjau Read-Only',
        narration: [
          'Ringkasan omzet warung koperasi, selisih harga anggota, dan kesehatan stok terpantau seketika dalam satu layar eksekutif.',
          'Alur kasir warung membedakan harga khusus anggota dan pelanggan umum secara otomatis saat barang dipindai.',
          'Anggota dapat memantau akumulasi poin belanja warung serta potongan harga anggota langsung dari layar informasi.',
          'Rekap shift harian, barang terlaris, dan pengingat stok menipis tersusun rapi tanpa hitung manual.',
        ],
        metrics: [
          { label: 'Omzet Harian (Simulasi)', value: 'Rp 8.450.000', delta: '+14,2% vs kemarin' },
          { label: 'Transaksi Tercatat', value: '142', delta: 'Rata-rata 48 detik/struk' },
          { label: 'Item Terjual', value: '386', delta: '24 kategori sembako' },
          { label: 'Stok Terpantau', value: '98%', delta: '3 item perlu restok' },
        ],
        chartBars: [
          { day: 'Sen', pct: 64, valueLabel: 'Rp 5,9 jt' },
          { day: 'Sel', pct: 72, valueLabel: 'Rp 6,6 jt' },
          { day: 'Rab', pct: 68, valueLabel: 'Rp 6,2 jt' },
          { day: 'Kam', pct: 81, valueLabel: 'Rp 7,4 jt' },
          { day: 'Jum', pct: 88, valueLabel: 'Rp 8,0 jt' },
          { day: 'Sab', pct: 95, valueLabel: 'Rp 8,9 jt' },
          { day: 'Min', pct: 90, valueLabel: 'Rp 8,4 jt' },
        ],
        transactions: [
          { code: 'WRG-2041', time: '09:12 WIB', summary: 'Beras Premium 5kg, Minyak Goreng 2L', method: 'QRIS Koperasi', total: 'Rp 118.500' },
          { code: 'WRG-2042', time: '09:28 WIB', summary: 'Paket Sembako Anggota (4 item)', method: 'Potong Saldo', total: 'Rp 165.000' },
          { code: 'WRG-2043', time: '10:04 WIB', summary: 'Gula Pasir 2kg, Telur Ayam 1kg', method: 'Tunai', total: 'Rp 62.000' },
          { code: 'WRG-2044', time: '10:31 WIB', summary: 'Air Mineral Galon & Kebutuhan Dapur', method: 'QRIS Koperasi', total: 'Rp 89.000' },
        ],
        inventory: [
          { item: 'Beras Merah Putih 5kg', stock: '64 karung', status: 'Aman', pct: 86 },
          { item: 'Minyak Goreng Kemasan 2L', stock: '42 pouch', status: 'Aman', pct: 78 },
          { item: 'Gula Pasir Kristal 1kg', stock: '18 pack', status: 'Perlu Restok', pct: 34 },
          { item: 'Telur Ayam Negeri Segar', stock: '52 tray', status: 'Aman', pct: 80 },
        ],
        memberSample: {
          code: 'ANG-WRG-0219',
          name: 'Anggota Simulasi #0219',
          savings: 'Rp 1.850.000',
          points: '940 Poin',
          lastTx: 'Belanja Paket Sembako • +42 Poin',
        },
      },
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
      previewAppId: 'tarakasir-suite',
      previewLabel: 'Tonton Video & Dashboard',
      videoUrl: '',
      preview: {
        subtitle: 'Jaringan Retail & Kontrol Lisensi Cabang',
        domain: 'TaraKasir POS & License Engine',
        accessPolicy: 'Mode Pratinjau Read-Only',
        narration: [
          'Pantau performa omzet gabungan antar cabang retail serta status lisensi terminal kasir secara terpusat.',
          'Proses pindai barcode dan cetak struk termal berjalan kilat bahkan pada jam antrean padat.',
          'Pelanggan tetap terhubung ke program poin loyalitas gerai tanpa aplikasi tambahan.',
          'Tutup shift kasir mencocokkan kas tunai, transfer QRIS, dan margin laba kotor dalam hitungan detik.',
        ],
        metrics: [
          { label: 'Omzet Gerai (Simulasi)', value: 'Rp 14.280.000', delta: '+18,5% minggu ini' },
          { label: 'Total Transaksi POS', value: '218', delta: '2 terminal aktif' },
          { label: 'Gerai Terlisensi', value: '4 Cabang', delta: 'Lisensi terverifikasi' },
          { label: 'Shift Kasir Aktif', value: '2 Kasir', delta: 'Selisih kas Rp 0' },
        ],
        chartBars: [
          { day: 'Sen', pct: 58, valueLabel: 'Rp 9,4 jt' },
          { day: 'Sel', pct: 66, valueLabel: 'Rp 10,8 jt' },
          { day: 'Rab', pct: 74, valueLabel: 'Rp 11,9 jt' },
          { day: 'Kam', pct: 79, valueLabel: 'Rp 12,6 jt' },
          { day: 'Jum', pct: 91, valueLabel: 'Rp 14,9 jt' },
          { day: 'Sab', pct: 96, valueLabel: 'Rp 15,8 jt' },
          { day: 'Min', pct: 87, valueLabel: 'Rp 14,2 jt' },
        ],
        transactions: [
          { code: 'TKS-8812', time: '11:05 WIB', summary: 'Produk Retail FMCG (7 item)', method: 'QRIS Statis', total: 'Rp 214.000' },
          { code: 'TKS-8813', time: '11:19 WIB', summary: 'Perlengkapan Rumah Tangga (3 item)', method: 'Kartu Debit', total: 'Rp 345.000' },
          { code: 'TKS-8814', time: '11:36 WIB', summary: 'Minuman & Makanan Ringan (5 item)', method: 'Tunai', total: 'Rp 76.500' },
          { code: 'TKS-8815', time: '11:52 WIB', summary: 'Produk Kesehatan & Kebersihan', method: 'QRIS Dinamis', total: 'Rp 158.000' },
        ],
        inventory: [
          { item: 'SKU Fast-Moving Minuman', stock: '312 unit', status: 'Aman', pct: 92 },
          { item: 'Kebutuhan Rumah Tangga', stock: '184 unit', status: 'Aman', pct: 81 },
          { item: 'Kertas Struk Termal 58mm', stock: '14 roll', status: 'Perlu Restok', pct: 28 },
          { item: 'Produk Kesehatan Harian', stock: '96 unit', status: 'Aman', pct: 74 },
        ],
        memberSample: {
          code: 'MBR-TKS-0891',
          name: 'Pelanggan Simulasi #0891',
          savings: 'Voucher Rp 150.000',
          points: '1.620 Poin',
          lastTx: 'Transaksi Gerai Utama • +68 Poin',
        },
      },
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
      launchUrl: '',
      launchLabel: 'Lihat Pratinjau & Video',
      isInternalAnchor: false,
      previewPortalId: 'cililitan',
      previewDefaultScene: 2,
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
      accessPolicy: 'Akses Login Privat',
      badge: 'Kasir & Portal Anggota',
      status: 'Aktif',
      note: 'Portal operasional penuh meliputi sistem kasir digital dan layanan Cek Saldo & Poin Mandiri anggota.',
      videoUrl: '',
      preview: {
        subtitle: 'Koperasi Kelurahan Merah Putih • Jakarta Timur',
        domain: 'cililitan.digitalforapp.com',
        accessPolicy: 'Akses Login Privat',
        narration: [
          'Dashboard KKMP Cililitan merangkum omzet harian, jumlah transaksi kasir, dan pertumbuhan anggota dalam tampilan bersih.',
          'Kasir melayani transaksi anggota dengan pemindaian cepat, dukungan QRIS, serta struk digital otomatis.',
          'Layanan Cek Saldo & Poin Mandiri menampilkan simpanan serta poin belanja anggota secara transparan tanpa perlu antre.',
          'Laporan akhir shift, stok gerai, dan mutasi harian siap diaudit oleh pengurus kapan saja.',
        ],
        metrics: [
          { label: 'Omzet Harian (Simulasi)', value: 'Rp 12.840.000', delta: '+16,4% vs pekan lalu' },
          { label: 'Transaksi Kasir', value: '184', delta: 'Shift pagi & siang aktif' },
          { label: 'Anggota Terdaftar', value: '642', delta: '+18 anggota bulan ini' },
          { label: 'Poin Anggota Beredar', value: '48.200 Poin', delta: 'Sinkronisasi real-time' },
        ],
        chartBars: [
          { day: 'Sen', pct: 68, valueLabel: 'Rp 9,2 jt' },
          { day: 'Sel', pct: 74, valueLabel: 'Rp 10,1 jt' },
          { day: 'Rab', pct: 79, valueLabel: 'Rp 10,8 jt' },
          { day: 'Kam', pct: 84, valueLabel: 'Rp 11,4 jt' },
          { day: 'Jum', pct: 91, valueLabel: 'Rp 12,3 jt' },
          { day: 'Sab', pct: 97, valueLabel: 'Rp 13,4 jt' },
          { day: 'Min', pct: 93, valueLabel: 'Rp 12,8 jt' },
        ],
        transactions: [
          { code: 'KKMP-CLT-412', time: '09:14 WIB', summary: 'Paket Pangan Pokok Anggota (5 item)', method: 'QRIS Koperasi', total: 'Rp 185.000' },
          { code: 'KKMP-CLT-413', time: '09:32 WIB', summary: 'Beras Merah Putih 10kg & Minyak 2L', method: 'Saldo Anggota', total: 'Rp 196.000' },
          { code: 'KKMP-CLT-414', time: '10:08 WIB', summary: 'Kebutuhan Rumah Tangga Harian', method: 'Tunai', total: 'Rp 74.500' },
          { code: 'KKMP-CLT-415', time: '10:45 WIB', summary: 'Paket Usaha Mikro Anggota', method: 'QRIS Koperasi', total: 'Rp 320.000' },
        ],
        inventory: [
          { item: 'Beras Merah Putih 5kg', stock: '92 karung', status: 'Aman', pct: 90 },
          { item: 'Minyak Goreng Koperasi 2L', stock: '58 pouch', status: 'Aman', pct: 82 },
          { item: 'Gula Pasir Kemasan 1kg', stock: '22 pack', status: 'Perlu Restok', pct: 38 },
          { item: 'Tepung & Bahan Pokok', stock: '74 unit', status: 'Aman', pct: 84 },
        ],
        memberSample: {
          code: 'KKMP-CLT-0418',
          name: 'Anggota Simulasi #0418',
          savings: 'Rp 2.450.000',
          points: '1.280 Poin',
          lastTx: 'Belanja Paket Pangan • +55 Poin',
        },
      },
    },
    {
      id: 'durensawit',
      name: 'KKMP Duren Sawit',
      region: 'Jakarta Timur',
      domain: 'durensawit.digitalforapp.com',
      accessPolicy: 'Akses Login Privat',
      badge: 'Tenant Produksi',
      status: 'Aktif',
      note: 'Portal layanan kasir digital terdedikasi untuk wilayah Kelurahan Duren Sawit.',
      videoUrl: '',
      preview: {
        subtitle: 'Koperasi Kelurahan Merah Putih • Jakarta Timur',
        domain: 'durensawit.digitalforapp.com',
        accessPolicy: 'Akses Login Privat',
        narration: [
          'Dashboard KKMP Duren Sawit memantau kinerja unit kasir dan perputaran transaksi harian secara terpusat.',
          'Petugas kasir memproses pembayaran tunai, QRIS, maupun potong saldo anggota dalam satu antarmuka ringkas.',
          'Anggota dapat mengecek saldo simpanan dan riwayat perolehan poin dari browser ponsel secara transparan.',
          'Rekap stok dan laporan tutup buku harian tersusun otomatis untuk pengurus kelurahan.',
        ],
        metrics: [
          { label: 'Omzet Harian (Simulasi)', value: 'Rp 9.650.000', delta: '+11,8% vs pekan lalu' },
          { label: 'Transaksi Kasir', value: '139', delta: 'Pelayanan cepat < 1 menit' },
          { label: 'Anggota Terdaftar', value: '518', delta: '+12 anggota bulan ini' },
          { label: 'Poin Anggota Beredar', value: '36.900 Poin', delta: 'Terhubung ke POS' },
        ],
        chartBars: [
          { day: 'Sen', pct: 62, valueLabel: 'Rp 7,1 jt' },
          { day: 'Sel', pct: 70, valueLabel: 'Rp 7,9 jt' },
          { day: 'Rab', pct: 76, valueLabel: 'Rp 8,5 jt' },
          { day: 'Kam', pct: 80, valueLabel: 'Rp 8,9 jt' },
          { day: 'Jum', pct: 86, valueLabel: 'Rp 9,4 jt' },
          { day: 'Sab', pct: 94, valueLabel: 'Rp 10,3 jt' },
          { day: 'Min', pct: 88, valueLabel: 'Rp 9,6 jt' },
        ],
        transactions: [
          { code: 'KKMP-DRS-209', time: '08:55 WIB', summary: 'Beras 5kg & Telur Ayam 2kg', method: 'Tunai', total: 'Rp 128.000' },
          { code: 'KKMP-DRS-210', time: '09:21 WIB', summary: 'Paket Sembako Bulanan Anggota', method: 'Saldo Anggota', total: 'Rp 245.000' },
          { code: 'KKMP-DRS-211', time: '10:02 WIB', summary: 'Minyak Goreng & Gula Pasir', method: 'QRIS Koperasi', total: 'Rp 92.000' },
          { code: 'KKMP-DRS-212', time: '10:40 WIB', summary: 'Produk Minuman & Kebutuhan Dapur', method: 'QRIS Koperasi', total: 'Rp 68.500' },
        ],
        inventory: [
          { item: 'Beras Kemasan 5kg', stock: '76 karung', status: 'Aman', pct: 85 },
          { item: 'Minyak Goreng 2L', stock: '48 pouch', status: 'Aman', pct: 77 },
          { item: 'Susu & Nutrisi Keluarga', stock: '19 pack', status: 'Perlu Restok', pct: 35 },
          { item: 'Gula & Kopi Kemasan', stock: '65 unit', status: 'Aman', pct: 82 },
        ],
        memberSample: {
          code: 'KKMP-DRS-0312',
          name: 'Anggota Simulasi #0312',
          savings: 'Rp 1.980.000',
          points: '1.045 Poin',
          lastTx: 'Paket Sembako Bulanan • +62 Poin',
        },
      },
    },
    {
      id: 'pondokkelapa',
      name: 'KKMP Pondok Kelapa',
      region: 'Jakarta Timur',
      domain: 'pondokkelapa.digitalforapp.com',
      accessPolicy: 'Akses Login Privat',
      badge: 'Tenant Produksi',
      status: 'Aktif',
      note: 'Sistem kasir dan manajemen transaksi koperasi untuk Kelurahan Pondok Kelapa.',
      videoUrl: '',
      preview: {
        subtitle: 'Koperasi Kelurahan Merah Putih • Jakarta Timur',
        domain: 'pondokkelapa.digitalforapp.com',
        accessPolicy: 'Akses Login Privat',
        narration: [
          'Dashboard KKMP Pondok Kelapa menghadirkan ringkasan omzet harian, jumlah struk, dan aktivitas anggota.',
          'Meja kasir mencatat barang keluar beserta poin otomatis tanpa perhitungan manual.',
          'Anggota melihat saldo simpanan dan poin belanja secara langsung melalui portal mandiri.',
          'Pengurus memperoleh laporan inventaris serta rekonsiliasi pembayaran yang akurat setiap akhir hari.',
        ],
        metrics: [
          { label: 'Omzet Harian (Simulasi)', value: 'Rp 10.420.000', delta: '+13,5% vs pekan lalu' },
          { label: 'Transaksi Kasir', value: '156', delta: '0 selisih setoran' },
          { label: 'Anggota Terdaftar', value: '584', delta: '+15 anggota bulan ini' },
          { label: 'Poin Anggota Beredar', value: '41.500 Poin', delta: 'Aktif di unit gerai' },
        ],
        chartBars: [
          { day: 'Sen', pct: 66, valueLabel: 'Rp 7,8 jt' },
          { day: 'Sel', pct: 71, valueLabel: 'Rp 8,3 jt' },
          { day: 'Rab', pct: 78, valueLabel: 'Rp 9,1 jt' },
          { day: 'Kam', pct: 82, valueLabel: 'Rp 9,6 jt' },
          { day: 'Jum', pct: 89, valueLabel: 'Rp 10,2 jt' },
          { day: 'Sab', pct: 95, valueLabel: 'Rp 11,1 jt' },
          { day: 'Min', pct: 90, valueLabel: 'Rp 10,4 jt' },
        ],
        transactions: [
          { code: 'KKMP-PKL-501', time: '09:05 WIB', summary: 'Paket Sembako Hemat (4 item)', method: 'QRIS Koperasi', total: 'Rp 154.000' },
          { code: 'KKMP-PKL-502', time: '09:44 WIB', summary: 'Beras 5kg, Tepung Terigu 2kg', method: 'Tunai', total: 'Rp 102.000' },
          { code: 'KKMP-PKL-503', time: '10:19 WIB', summary: 'Kebutuhan Dapur & Kebersihan', method: 'Saldo Anggota', total: 'Rp 136.500' },
          { code: 'KKMP-PKL-504', time: '11:02 WIB', summary: 'Minyak Goreng 2L & Telur 1kg', method: 'QRIS Koperasi', total: 'Rp 71.000' },
        ],
        inventory: [
          { item: 'Beras Premium 5kg', stock: '84 karung', status: 'Aman', pct: 88 },
          { item: 'Minyak Goreng 2L', stock: '53 pouch', status: 'Aman', pct: 80 },
          { item: 'Sabun & Kebersihan', stock: '21 unit', status: 'Perlu Restok', pct: 37 },
          { item: 'Gula Pasir 1kg', stock: '68 pack', status: 'Aman', pct: 83 },
        ],
        memberSample: {
          code: 'KKMP-PKL-0507',
          name: 'Anggota Simulasi #0507',
          savings: 'Rp 2.180.000',
          points: '1.140 Poin',
          lastTx: 'Kebutuhan Dapur • +48 Poin',
        },
      },
    },
    {
      id: 'malakasari',
      name: 'KKMP Malaka Sari',
      region: 'Jakarta Timur',
      domain: 'malakasari.digitalforapp.com',
      accessPolicy: 'Akses Login Privat',
      badge: 'Tenant Produksi',
      status: 'Aktif',
      note: 'Portal operasional kasir dan pelaporan unit usaha Kelurahan Malaka Sari.',
      videoUrl: '',
      preview: {
        subtitle: 'Koperasi Kelurahan Merah Putih • Jakarta Timur',
        domain: 'malakasari.digitalforapp.com',
        accessPolicy: 'Akses Login Privat',
        narration: [
          'Dashboard KKMP Malaka Sari menyajikan status penjualan harian dan kontribusi anggota dalam tampilan rapi.',
          'Transaksi di meja kasir tercatat otomatis lengkap dengan rincian metode bayar.',
          'Anggota dapat melihat saldo simpanan serta poin belanja terbaru kapan saja.',
          'Pengurus memantau stok gudang kecil kelurahan beserta ringkasan laporan periodik.',
        ],
        metrics: [
          { label: 'Omzet Harian (Simulasi)', value: 'Rp 8.920.000', delta: '+10,6% vs pekan lalu' },
          { label: 'Transaksi Kasir', value: '128', delta: 'Rata-rata 45 detik/struk' },
          { label: 'Anggota Terdaftar', value: '476', delta: '+11 anggota bulan ini' },
          { label: 'Poin Anggota Beredar', value: '33.400 Poin', delta: 'Sinkronisasi otomatis' },
        ],
        chartBars: [
          { day: 'Sen', pct: 60, valueLabel: 'Rp 6,5 jt' },
          { day: 'Sel', pct: 68, valueLabel: 'Rp 7,2 jt' },
          { day: 'Rab', pct: 73, valueLabel: 'Rp 7,8 jt' },
          { day: 'Kam', pct: 79, valueLabel: 'Rp 8,3 jt' },
          { day: 'Jum', pct: 85, valueLabel: 'Rp 8,7 jt' },
          { day: 'Sab', pct: 92, valueLabel: 'Rp 9,4 jt' },
          { day: 'Min', pct: 87, valueLabel: 'Rp 8,9 jt' },
        ],
        transactions: [
          { code: 'KKMP-MLS-184', time: '09:10 WIB', summary: 'Beras 5kg & Minyak Goreng 1L', method: 'Tunai', total: 'Rp 98.000' },
          { code: 'KKMP-MLS-185', time: '09:49 WIB', summary: 'Paket Sembako Anggota', method: 'QRIS Koperasi', total: 'Rp 175.000' },
          { code: 'KKMP-MLS-186', time: '10:25 WIB', summary: 'Telur 2kg & Gula Pasir 1kg', method: 'Saldo Anggota', total: 'Rp 76.000' },
          { code: 'KKMP-MLS-187', time: '10:58 WIB', summary: 'Air Mineral & Bahan Pokok', method: 'QRIS Koperasi', total: 'Rp 64.000' },
        ],
        inventory: [
          { item: 'Beras Koperasi 5kg', stock: '70 karung', status: 'Aman', pct: 84 },
          { item: 'Minyak Goreng 2L', stock: '44 pouch', status: 'Aman', pct: 76 },
          { item: 'Telur Ayam Segar', stock: '16 tray', status: 'Perlu Restok', pct: 32 },
          { item: 'Gula Pasir 1kg', stock: '59 pack', status: 'Aman', pct: 81 },
        ],
        memberSample: {
          code: 'KKMP-MLS-0274',
          name: 'Anggota Simulasi #0274',
          savings: 'Rp 1.740.000',
          points: '890 Poin',
          lastTx: 'Paket Sembako Anggota • +50 Poin',
        },
      },
    },
    {
      id: 'papanggo',
      name: 'KKMP Papanggo',
      region: 'Jakarta Utara',
      domain: 'papanggo.digitalforapp.com',
      accessPolicy: 'Akses Login Privat',
      badge: 'Tenant Produksi',
      status: 'Aktif',
      note: 'Portal sistem kasir koperasi terpadu untuk wilayah Kelurahan Papanggo.',
      videoUrl: '',
      preview: {
        subtitle: 'Koperasi Kelurahan Merah Putih • Jakarta Utara',
        domain: 'papanggo.digitalforapp.com',
        accessPolicy: 'Akses Login Privat',
        narration: [
          'Dashboard KKMP Papanggo memantau perkembangan transaksi gerai kelurahan Jakarta Utara secara real-time.',
          'Kasir melayani pembelian cepat anggota dengan pencatatan pembayaran non-tunai dan tunai terpisah.',
          'Portal Cek Saldo & Poin memberi kepastian data simpanan kepada setiap anggota koperasi.',
          'Inventaris barang pokok dan rekap shift siap ditinjau pengurus tanpa kerumitan spreadsheet manual.',
        ],
        metrics: [
          { label: 'Omzet Harian (Simulasi)', value: 'Rp 11.150.000', delta: '+15,1% vs pekan lalu' },
          { label: 'Transaksi Kasir', value: '164', delta: '2 kasir terhubung' },
          { label: 'Anggota Terdaftar', value: '605', delta: '+21 anggota bulan ini' },
          { label: 'Poin Anggota Beredar', value: '44.800 Poin', delta: 'Tervalidasi sistem' },
        ],
        chartBars: [
          { day: 'Sen', pct: 65, valueLabel: 'Rp 8,2 jt' },
          { day: 'Sel', pct: 73, valueLabel: 'Rp 9,1 jt' },
          { day: 'Rab', pct: 77, valueLabel: 'Rp 9,6 jt' },
          { day: 'Kam', pct: 83, valueLabel: 'Rp 10,3 jt' },
          { day: 'Jum', pct: 90, valueLabel: 'Rp 11,0 jt' },
          { day: 'Sab', pct: 96, valueLabel: 'Rp 11,9 jt' },
          { day: 'Min', pct: 91, valueLabel: 'Rp 11,1 jt' },
        ],
        transactions: [
          { code: 'KKMP-PPG-308', time: '08:48 WIB', summary: 'Paket Bahan Pokok Keluarga', method: 'QRIS Koperasi', total: 'Rp 210.000' },
          { code: 'KKMP-PPG-309', time: '09:16 WIB', summary: 'Beras 5kg & Kecap/Saus', method: 'Tunai', total: 'Rp 96.500' },
          { code: 'KKMP-PPG-310', time: '09:53 WIB', summary: 'Minyak Goreng 2L (2 pouch)', method: 'Saldo Anggota', total: 'Rp 74.000' },
          { code: 'KKMP-PPG-311', time: '10:37 WIB', summary: 'Kebutuhan Sembako Anggota', method: 'QRIS Koperasi', total: 'Rp 148.000' },
        ],
        inventory: [
          { item: 'Beras Merah Putih 5kg', stock: '88 karung', status: 'Aman', pct: 89 },
          { item: 'Minyak Goreng 2L', stock: '61 pouch', status: 'Aman', pct: 84 },
          { item: 'Mie & Makanan Instan', stock: '20 dus', status: 'Perlu Restok', pct: 36 },
          { item: 'Gula & Kopi Kemasan', stock: '72 unit', status: 'Aman', pct: 85 },
        ],
        memberSample: {
          code: 'KKMP-PPG-0602',
          name: 'Anggota Simulasi #0602',
          savings: 'Rp 2.310.000',
          points: '1.350 Poin',
          lastTx: 'Paket Bahan Pokok • +64 Poin',
        },
      },
    },
    {
      id: 'masa',
      name: 'Portal Masa',
      region: 'Tenant Aktif',
      domain: 'masa.digitalforapp.com',
      accessPolicy: 'Akses Login Privat',
      badge: 'Tenant Produksi',
      status: 'Aktif',
      note: 'Portal aplikasi web terkelola di bawah infrastruktur DigitalForApp.',
      videoUrl: '',
      preview: {
        subtitle: 'Portal Terkelola • Ekosistem DigitalForApp',
        domain: 'masa.digitalforapp.com',
        accessPolicy: 'Akses Login Privat',
        narration: [
          'Dashboard Portal Masa menyajikan ringkasan aktivitas operasional dan metrik layanan secara real-time.',
          'Alur pencatatan transaksi berjalan terstruktur dengan validasi cepat di sisi pengguna internal.',
          'Pemegang akun terkelola memperoleh ringkasan riwayat dan poin/aktivitas dengan jelas.',
          'Laporan periodik dan kesehatan modul server terpantau stabil tanpa gangguan operasional.',
        ],
        metrics: [
          { label: 'Volume Harian (Simulasi)', value: 'Rp 7.840.000', delta: '+9,4% vs pekan lalu' },
          { label: 'Aktivitas Tercatat', value: '112', delta: 'Respons server < 120ms' },
          { label: 'Unit Terhubung', value: '3 Modul', delta: 'Terisolasi penuh' },
          { label: 'Ketersediaan Sistem', value: '99,9%', delta: 'SSL & CDN aktif' },
        ],
        chartBars: [
          { day: 'Sen', pct: 61, valueLabel: 'Rp 5,8 jt' },
          { day: 'Sel', pct: 67, valueLabel: 'Rp 6,4 jt' },
          { day: 'Rab', pct: 74, valueLabel: 'Rp 7,0 jt' },
          { day: 'Kam', pct: 78, valueLabel: 'Rp 7,3 jt' },
          { day: 'Jum', pct: 84, valueLabel: 'Rp 7,7 jt' },
          { day: 'Sab', pct: 89, valueLabel: 'Rp 8,2 jt' },
          { day: 'Min', pct: 85, valueLabel: 'Rp 7,8 jt' },
        ],
        transactions: [
          { code: 'MSA-1041', time: '09:08 WIB', summary: 'Transaksi Operasional Unit A', method: 'QRIS', total: 'Rp 195.000' },
          { code: 'MSA-1042', time: '09:41 WIB', summary: 'Layanan Paket Terkelola', method: 'Transfer Virtual', total: 'Rp 310.000' },
          { code: 'MSA-1043', time: '10:15 WIB', summary: 'Pembelian Item Operasional', method: 'Tunai', total: 'Rp 88.000' },
          { code: 'MSA-1044', time: '10:50 WIB', summary: 'Transaksi Unit Terintegrasi', method: 'QRIS', total: 'Rp 142.000' },
        ],
        inventory: [
          { item: 'Modul Kasir Utama', stock: 'Operasional', status: 'Aman', pct: 96 },
          { item: 'Modul Pelaporan Harian', stock: 'Operasional', status: 'Aman', pct: 94 },
          { item: 'Sinkronisasi Data Harian', stock: 'Terjadwal', status: 'Aman', pct: 90 },
          { item: 'Kapasitas Cadangan Server', stock: '72% tersedia', status: 'Aman', pct: 78 },
        ],
        memberSample: {
          code: 'MSA-USR-0109',
          name: 'Pengguna Simulasi #0109',
          savings: 'Rp 1.540.000',
          points: '760 Poin',
          lastTx: 'Transaksi Unit Terintegrasi • +38 Poin',
        },
      },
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
