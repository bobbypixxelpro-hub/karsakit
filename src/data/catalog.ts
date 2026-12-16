export interface ProductCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
}

export interface Product {
  id: number;
  category_id: number;
  name: string;
  slug: string;
  summary: string;
  description: string;
  moq: number;
  price_start: number;
  material: string;
  print_method: string;
  lead_time: string;
  image: string;
  is_popular: number;
  status: 'active' | 'inactive';
}

export interface ProductWithCategory extends Product {
  category_name: string;
  category_slug: string;
}

export interface PortfolioItem {
  id: number;
  category: string;
  title: string;
  slug: string;
  summary: string;
  rating: string;
  tag_1: string;
  tag_2: string;
  tag_3: string;
  client_name: string;
  image: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  published_at: string;
  read_time: string;
  image: string;
}

export const productCategories: ProductCategory[] = [
  {
    id: 1,
    name: 'Seminar Kit',
    slug: 'seminar-kit',
    description: 'Paket lengkap tas, notebook, pulpen, dan lanyard custom untuk seminar, simposium, & diklat.',
  },
  {
    id: 2,
    name: 'Souvenir',
    slug: 'souvenir',
    description: 'Souvenir kantor, acara instansi, wisuda, dan event perusahaan dengan branding logo custom.',
  },
  {
    id: 3,
    name: 'Hampers',
    slug: 'hampers',
    description: 'Hampers eksklusif dan custom gift box untuk momen korporat, hari raya, dan apresiasi mitra.',
  },
  {
    id: 4,
    name: 'Corporate Gift',
    slug: 'corporate-gift',
    description: 'Bingkisan VIP eksekutif dengan hardbox mewah, tumbler grafir, powerbank, dan agenda kulit.',
  },
  {
    id: 5,
    name: 'Merchandise',
    slug: 'merchandise',
    description: 'Merchandise promosi untuk pameran, gathering, campus fair, dan aktivasi brand.',
  },
  {
    id: 6,
    name: 'Tumbler Custom',
    slug: 'tumbler-custom',
    description: 'Tumbler stainless SUS304 tahan panas/dingin dengan cetak laser grafir atau UV print full color.',
  },
  {
    id: 7,
    name: 'Lanyard Custom',
    slug: 'lanyard-custom',
    description: 'Lanyard tisu & polyester printing 2 sisi lengkap dengan card holder ID peserta.',
  },
  {
    id: 8,
    name: 'Pulpen Promosi',
    slug: 'pulpen-promosi',
    description: 'Pulpen metal grafir, pulpen gel, dan pulpen ramah lingkungan untuk event skala besar.',
  },
  {
    id: 9,
    name: 'Agenda Custom',
    slug: 'agenda-custom',
    description: 'Buku agenda hardcover, kulit sintetis emboss logo, dan spiral notebook custom.',
  },
  {
    id: 10,
    name: 'Kalender Custom',
    slug: 'kalender-custom',
    description: 'Kalender meja & dinding custom perusahaan dengan kertas art carton premium.',
  },
];

export const products: Product[] = [
  {
    id: 1,
    category_id: 1,
    name: 'Paket Seminar Kit Eksklusif (Tas + Agenda + Pulpen + Tumbler)',
    slug: 'paket-seminar-kit-eksklusif',
    summary: 'Paket best-seller untuk simposium, diklat BUMN, dan konferensi nasional dengan kemasan rapi siap bagi.',
    description:
      'Paket Seminar Kit Eksklusif memadukan tote bag kanvas/goodie bag spunbond premium, buku agenda A5 hardcover emboss logo, pulpen metal grafir, serta tumbler stainless SUS304. Cocok untuk pengadaan instansi pemerintah, kampus, maupun perusahaan swasta dengan dukungan SPK & Faktur Pajak PPN.',
    moq: 50,
    price_start: 145000,
    material: 'Kanvas Tebal + Kulit Sintetis + Stainless SUS304',
    print_method: 'Sablon DTF, Emboss Logo & Laser Grafir',
    lead_time: '10-14 Hari Kerja',
    image: '/assets/img/kit-eksklusif.webp',
    is_popular: 1,
    status: 'active',
  },
  {
    id: 2,
    category_id: 1,
    name: 'Paket Seminar Kit Ekonomis Diklat & Campus',
    slug: 'paket-seminar-kit-ekonomis',
    summary: 'Solusi hemat untuk pelatihan mahasiswa, bimtek massal, dan workshop dengan kualitas terjaga.',
    description:
      'Berisi goodie bag spunbond press/tote bag blacu, blocknote isi 50 lembar cover full color, pulpen promosi sablon, dan lanyard tisu + ID holder. Siap diproduksi dalam kapasitas ribuan paket tepat waktu.',
    moq: 100,
    price_start: 45000,
    material: 'Blacu / Spunbond 75gsm + Art Carton 260gsm',
    print_method: 'Offset Full Color & Sublimasi',
    lead_time: '7-10 Hari Kerja',
    image: '/assets/img/kit-ekonomis.webp',
    is_popular: 1,
    status: 'active',
  },
  {
    id: 3,
    category_id: 4,
    name: 'Executive VIP Corporate Gift Set Hardbox',
    slug: 'executive-vip-corporate-gift-set',
    summary: 'Set hadiah premium dengan hardbox magnet custom foam untuk direksi, pembicara, dan tamu VIP.',
    description:
      'Terdiri dari tumbler LED temperature SUS304, agenda kulit PU dengan pengunci magnet, pulpen metal eksklusif, dan flashdisk/powerbank custom dalam satu kotak hardbox berlapis busa eva presisi.',
    moq: 30,
    price_start: 285000,
    material: 'Hardbox Linen + Stainless 304 + PU Leather',
    print_method: 'Laser Grafir + Hot Foil Stamping',
    lead_time: '10-14 Hari Kerja',
    image: '/assets/img/kit-vip.webp',
    is_popular: 1,
    status: 'active',
  },
  {
    id: 4,
    category_id: 6,
    name: 'Tumbler Stainless SUS304 Vacuum Flask Custom',
    slug: 'tumbler-stainless-sus304-custom',
    summary: 'Botol minum insulated tahan panas & dingin hingga 12 jam dengan grafir logo permanen.',
    description:
      'Tumbler kapasitas 500ml berbahan stainless steel food-grade SUS304 anti karat. Tersedia pilihan warna hitam matte, navy, putih, dan emerald dengan hasil cetak laser grafir atau UV Print 360 derajat.',
    moq: 50,
    price_start: 68000,
    material: 'Stainless Steel SUS304 Food Grade',
    print_method: 'Laser Grafir / UV Print Full Wrap',
    lead_time: '5-8 Hari Kerja',
    image: '/assets/img/kit-tumbler.webp',
    is_popular: 1,
    status: 'active',
  },
  {
    id: 5,
    category_id: 7,
    name: 'Lanyard Tisu Printing 2 Sisi + Card Holder',
    slug: 'lanyard-tisu-printing-custom',
    summary: 'Tali ID card halus tidak mudah kusut dengan hasil cetak full color tajam dan stopper pengaman.',
    description:
      'Lanyard lebar 2 cm berbahan tisu lembut dilengkapi kait besi nikel/oval dan stopper. Dapat dipesan sepaket dengan ID card PVC maupun card holder kulit sintetis.',
    moq: 100,
    price_start: 14500,
    material: 'Polyester Tisu Grade A + Kait Nikel',
    print_method: 'Sublimasi Digital Full Color 2 Sisi',
    lead_time: '4-7 Hari Kerja',
    image: '/assets/img/kit-lanyard.webp',
    is_popular: 0,
    status: 'active',
  },
  {
    id: 6,
    category_id: 9,
    name: 'Buku Agenda Kulit Custom & Spiral Notebook A5',
    slug: 'buku-agenda-kulit-custom',
    summary: 'Notebook eksklusif A5 untuk rapat, seminar, dan employee welcome kit perusahaan.',
    description:
      'Isi 100 lembar kertas bookpaper cream 80gsm nyaman di mata, dengan sisipan halaman profil perusahaan full color. Cover dapat memilih kulit PU emboss atau hardcover laminasi doff.',
    moq: 50,
    price_start: 38000,
    material: 'PU Leather / Hardcover + Bookpaper 80gsm',
    print_method: 'Blind Emboss, Foil Emas/Perak & UV Print',
    lead_time: '7-12 Hari Kerja',
    image: '/assets/img/kit-agenda.webp',
    is_popular: 0,
    status: 'active',
  },
  {
    id: 7,
    category_id: 3,
    name: 'Custom Hampers & Corporate Gift Box Lebaran / Tahun Baru',
    slug: 'custom-hampers-corporate-gift-box',
    summary: 'Hampers tematik dengan kartu ucapan custom, pita satin, dan pilihan isian premium.',
    description:
      'Dirancang khusus untuk kebutuhan bingkisan perusahaan kepada klien dan karyawan. Isi dapat disesuaikan: reed diffuser, mug keramik custom, teh/kopi artisan, tumbler, dan pouch kanvas.',
    moq: 30,
    price_start: 195000,
    material: 'Rigid Box Custom + Keramik / Kanvas',
    print_method: 'UV Print & Pita Sablon Brand',
    lead_time: '10-14 Hari Kerja',
    image: '/assets/img/kit-hampers.webp',
    is_popular: 0,
    status: 'active',
  },
  {
    id: 8,
    category_id: 5,
    name: 'Tote Bag Kanvas Marsoto & Pouch Diklat Custom',
    slug: 'tote-bag-kanvas-pouch-custom',
    summary: 'Tas seminar berdaya tahan tinggi dengan jahitan rapi, resleting kuat, dan sablon tajam.',
    description:
      'Menggunakan bahan kanvas marsoto atau baby canvas premium yang mampu menahan beban laptop dan modul seminar. Tersedia ukuran potrait maupun landscape dengan furing dalam.',
    moq: 50,
    price_start: 39000,
    material: 'Kanvas Marsoto / Drill + Resleting YKK',
    print_method: 'Sablon Plastisol / DTF / Bordir Komputer',
    lead_time: '7-10 Hari Kerja',
    image: '/assets/img/kit-totebag.webp',
    is_popular: 0,
    status: 'active',
  },
  {
    id: 9,
    category_id: 2,
    name: 'Employee Welcome Kit & Onboarding Box',
    slug: 'employee-welcome-kit-onboarding',
    summary: 'Paket penyambutan karyawan baru untuk memperkuat employer branding sejak hari pertama.',
    description:
      'Kombinasi kaos polo/t-shirt katun combed 24s, lanyard ID karyawan, tumbler grafir nama, notebook, dan stiker pack perusahaan dalam custom corrugated box berprinting.',
    moq: 25,
    price_start: 215000,
    material: 'Cotton Combed 24s + Box E-Flute Printing',
    print_method: 'DTF, Laser Grafir & Offset Box',
    lead_time: '10-14 Hari Kerja',
    image: '/assets/img/kit-welcome.webp',
    is_popular: 1,
    status: 'active',
  },
  {
    id: 10,
    category_id: 8,
    name: 'Pulpen Promosi Metal Grafir & Kalender Meja 2026',
    slug: 'pulpen-promosi-metal-kalender',
    summary: 'Paket alat tulis branding untuk pameran, meja kerja klien, dan distribusi massal.',
    description:
      'Pulpen metal elegan dengan mekanisme putar dan tinta hitam lancar, dipadukan kalender meja hardboard 7 lembar full color dua sisi.',
    moq: 100,
    price_start: 19500,
    material: 'Metal Aluminium + Art Carton 260gsm',
    print_method: 'Laser Grafir + Offset Full Color',
    lead_time: '5-9 Hari Kerja',
    image: '/assets/img/kit-pulpen.webp',
    is_popular: 0,
    status: 'active',
  },
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    category: 'Seminar Kit',
    title: 'Seminar Kit Simposium Nasional',
    slug: 'seminar-kit-simposium-nasional',
    summary: 'Pengadaan tas seminar laptop, agenda emboss, dan pulpen grafir untuk peserta simposium skala nasional.',
    rating: '5.0',
    tag_1: 'Simposium',
    tag_2: '3 Hari',
    tag_3: '500 Paket',
    client_name: 'Kementerian & Asosiasi Profesi',
    image: '/assets/img/kit-eksklusif.webp',
  },
  {
    id: 2,
    category: 'Tas & Konveksi',
    title: 'Tote Bag Kanvas & Pouch Diklat',
    slug: 'tote-bag-kanvas-pouch-diklat',
    summary: 'Produksi tote bag kanvas marsoto dan pouch organizer jahitan presisi untuk diklat pemerintah daerah.',
    rating: '4.9',
    tag_1: 'Diklat Pemda',
    tag_2: 'Jahit Presisi',
    tag_3: '1.000 Pcs',
    client_name: 'BPSDM Provinsi',
    image: '/assets/img/kit-totebag.webp',
  },
  {
    id: 3,
    category: 'Wisuda & Plakat',
    title: 'Souvenir & Plakat Wisuda Kampus',
    slug: 'souvenir-plakat-wisuda-kampus',
    summary: 'Plakat akrilik cetak UV presisi beserta map ijazah dan souvenir wisudawan universitas negeri.',
    rating: '5.0',
    tag_1: 'Wisuda',
    tag_2: 'Akrilik UV',
    tag_3: '2.500 Paket',
    client_name: 'Universitas Negeri',
    image: '/assets/img/kit-ekonomis.webp',
  },
  {
    id: 4,
    category: 'Seminar Kit',
    title: 'Paket Seminar Kit Diklat & Bimtek',
    slug: 'paket-seminar-kit-diklat-bimtek',
    summary: 'Paket pengadaan resmi BUMN lengkap dengan berita acara serah terima, SPK, dan Faktur Pajak PPN.',
    rating: '4.9',
    tag_1: 'Bimtek BUMN',
    tag_2: 'Faktur PPN',
    tag_3: '350 Paket',
    client_name: 'Korporasi BUMN',
    image: '/assets/img/kit-eksklusif.webp',
  },
  {
    id: 5,
    category: 'Corporate Gift',
    title: 'Executive VIP Corporate Gift Set',
    slug: 'executive-vip-corporate-gift',
    summary: 'Set bingkisan direksi dalam hardbox magnet mewah berisi tumbler LED, agenda PU leather, dan pulpen metal.',
    rating: '5.0',
    tag_1: 'VIP Korporat',
    tag_2: 'Hardbox Mewah',
    tag_3: '200 Set',
    client_name: 'Perbankan Nasional',
    image: '/assets/img/kit-vip.webp',
  },
  {
    id: 6,
    category: 'Merchandise',
    title: 'Merchandise Edukasi Sekolah & Kids Kit',
    slug: 'merchandise-edukasi-sekolah',
    summary: 'Botol minum BPA-free, tas serut custom, dan alat tulis edukatif untuk program literasi sekolah.',
    rating: '4.9',
    tag_1: 'Edukasi',
    tag_2: 'BPA-Free',
    tag_3: '500 Paket',
    client_name: 'Yayasan Pendidikan',
    image: '/assets/img/kit-ekonomis.webp',
  },
  {
    id: 7,
    category: 'Merchandise',
    title: 'Merchandise Dies Natalis & Milad Lembaga',
    slug: 'merchandise-dies-natalis',
    summary: 'Kaos polo bordir komputer, topi event, dan pin custom perayaan hari jadi lembaga pendidikan.',
    rating: '4.9',
    tag_1: 'HUT Lembaga',
    tag_2: 'Bordir Komputer',
    tag_3: '1.500 Pcs',
    client_name: 'Institut Teknologi',
    image: '/assets/img/kit-welcome.webp',
  },
  {
    id: 8,
    category: 'Merchandise',
    title: 'Merchandise Outbound & Gathering Karyawan',
    slug: 'merchandise-outbound-gathering',
    summary: 'Jersey dryfit anti-UV, topi rimba, dan string bag tahan air untuk acara company gathering.',
    rating: '5.0',
    tag_1: 'Gathering',
    tag_2: 'Dryfit Anti-UV',
    tag_3: '300 Peserta',
    client_name: 'Perusahaan Energi',
    image: '/assets/img/kit-welcome.webp',
  },
  {
    id: 9,
    category: 'Corporate Gift',
    title: 'Cinderamata Kunjungan Dinas Instansi',
    slug: 'cinderamata-kunjungan-dinas',
    summary: 'Plakat kombinasi kayu jati dan kuningan dalam kotak beludru eksklusif untuk tamu kehormatan.',
    rating: '4.8',
    tag_1: 'Instansi Pemda',
    tag_2: 'Kayu Jati',
    tag_3: '150 Set',
    client_name: 'Pemerintah Kota',
    image: '/assets/img/kit-vip.webp',
  },
  {
    id: 10,
    category: 'Corporate Gift',
    title: 'Tech Corporate Gift Set Eksklusif',
    slug: 'tech-corporate-gift-set',
    summary: 'Powerbank 10.000mAh fast charging + USB flashdisk kulit custom dengan garansi tukar unit 1 tahun.',
    rating: '4.9',
    tag_1: 'Tech Event',
    tag_2: 'Garansi 1 Tahun',
    tag_3: '400 Pcs',
    client_name: 'Perusahaan Teknologi',
    image: '/assets/img/kit-vip.webp',
  },
  {
    id: 11,
    category: 'Hampers',
    title: 'Buku Agenda & Kalender Meja Custom',
    slug: 'buku-agenda-kalender-meja',
    summary: 'Agenda kerja hardcover bookpaper dan kalender meja perusahaan untuk distribusi akhir tahun.',
    rating: '4.9',
    tag_1: 'Percetakan',
    tag_2: 'Bookpaper',
    tag_3: '1.000 Pcs',
    client_name: 'Grup Manufaktur',
    image: '/assets/img/kit-agenda.webp',
  },
  {
    id: 12,
    category: 'Tumbler Custom',
    title: 'Tumbler Stainless SUS304 Laser Grafir',
    slug: 'tumbler-stainless-laser-grafir',
    summary: 'Tumbler vacuum insulated tahan 12 jam dengan grafir logo presisi anti pudar untuk event ESG.',
    rating: '5.0',
    tag_1: 'Tumbler SUS304',
    tag_2: 'Laser Grafir',
    tag_3: '500 Pcs',
    client_name: 'Asuransi & Finansial',
    image: '/assets/img/kit-tumbler.webp',
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: '7 Tips Memilih Paket Seminar Kit yang Berkesan',
    slug: 'tips-memilih-paket-seminar-kit-berkesan',
    category: 'Panduan Pengadaan',
    excerpt: 'Memilih isi seminar kit tidak cukup hanya murah—pertimbangkan fungsi harian peserta agar logo instansi Anda terus diingat.',
    content:
      'Pemilihan seminar kit yang tepat berperan besar dalam membangun kesan profesional sebuah acara. Utamakan produk fungsional seperti tumbler stainless SUS304, tote bag kanvas kuat, dan notebook bookpaper agar tetap digunakan peserta setelah acara berakhir.\n\nPastikan pula vendor menyediakan mockup 3D pra-produksi serta sampel fisik (dummy) untuk memverifikasi ketajaman warna sablon maupun presisi grafir sebelum produksi massal dimulai.',
    published_at: '2026-12-03',
    read_time: '4 mnt baca',
    image: '/assets/img/kit-eksklusif.webp',
  },
  {
    id: 2,
    title: 'Panduan Dokumen Pengadaan B2B SPK PKP dan PPN',
    slug: 'panduan-dokumen-pengadaan-b2b-spk-ppn',
    category: 'Pengadaan Instansi',
    excerpt: 'Hal-hal administratif yang wajib disiapkan tim procurement perusahaan, BUMN, dan dinas saat memesan merchandise custom.',
    content:
      'Untuk pengadaan instansi pemerintah dan BUMN, kelengkapan legalitas vendor sama pentingnya dengan kualitas barang. Vendor terpercaya harus mampu menerbitkan penawaran harga resmi ber-kop perusahaan, menerima Surat Perintah Kerja (SPK), mendukung termin pembayaran sesuai kesepakatan, serta menerbitkan Faktur Pajak PPN 11% dan bukti potong PPh 22/23 secara tertib.',
    published_at: '2026-12-04',
    read_time: '5 mnt baca',
    image: '/assets/img/kit-vip.webp',
  },
  {
    id: 3,
    title: 'Laser Grafir vs UV Print pada Tumbler Stainless',
    slug: 'perbedaan-laser-grafir-uv-print-tumbler',
    category: 'Edukasi Produk',
    excerpt: 'Kapan sebaiknya memilih laser grafir yang elegan atau UV print full color untuk branding tumbler perusahaan Anda?',
    content:
      'Laser grafir mengikis lapisan powder coating tumbler sehingga menampilkan warna asli logam stainless di bawahnya—hasilnya permanen, elegan, dan tahan cuci seumur hidup. Sementara UV print mampu mencetak logo gradasi penuh warna (CMYK + white ink) secara presisi pada permukaan melengkung.\n\nPilih laser grafir untuk corporate gift eksekutif, dan UV print untuk event brand aktivasi yang membutuhkan warna logo cerah.',
    published_at: '2026-12-05',
    read_time: '3 mnt baca',
    image: '/assets/img/kit-tumbler.webp',
  },
  {
    id: 4,
    title: 'Ide Employee Welcome Kit Modern untuk Karyawan Baru',
    slug: 'ide-employee-welcome-kit-modern',
    category: 'Corporate Culture',
    excerpt: 'Kombinasi merchandise harian yang membuat karyawan baru langsung merasa menjadi bagian dari tim sejak hari pertama.',
    content:
      'Onboarding box yang dirancang rapi menciptakan pengalaman pertama yang hangat. Kombinasikan kaos polo/t-shirt katun combed 24s, lanyard tisu full printing dengan ID holder, tumbler meja kerja, serta buku panduan budaya perusahaan yang dikemas dalam corrugated box berlogo.',
    published_at: '2026-12-06',
    read_time: '4 mnt baca',
    image: '/assets/img/kit-welcome.webp',
  },
  {
    id: 5,
    title: 'Memilih Bahan Tas Seminar Kanvas Drill atau Spunbond',
    slug: 'memilih-bahan-tas-seminar-kanvas-drill-spunbond',
    category: 'Edukasi Produk',
    excerpt: 'Kenali karakteristik ketebalan kain, kapasitas beban, dan estimasi anggaran untuk masing-masing jenis tas seminar.',
    content:
      'Untuk acara diklat atau simposium yang menyertakan modul cetak tebal maupun laptop, bahan kanvas marsoto atau dinir D300/D1680 sangat disarankan karena jahitan bartack-nya kuat. Sedangkan untuk seminar mahasiswa berkapasitas ribuan peserta dengan anggaran ketat, tas blacu atau spunbond 75–100gsm menjadi opsi yang paling efisien.',
    published_at: '2026-12-07',
    read_time: '4 mnt baca',
    image: '/assets/img/kit-totebag.webp',
  },
  {
    id: 6,
    title: 'Strategi Menyiapkan Hampers dan Gift Box Akhir Tahun',
    slug: 'strategi-hampers-corporate-gift-akhir-tahun',
    category: 'Corporate Gift',
    excerpt: 'Timeline pemesanan ideal H-30 sebelum acara agar proses mockup, produksi massal, dan QC berjalan mulus.',
    content:
      'Periode kuartal keempat dan menjelang hari raya biasanya mengalami lonjakan antrean produksi percetakan dan konveksi. Mengamankan jadwal produksi minimal 3–4 minggu sebelum tanggal pengiriman memberi ruang cukup untuk persetujuan dummy fisik dan inspeksi kualitas sebelum distribusi ke berbagai kota.',
    published_at: '2026-12-08',
    read_time: '3 mnt baca',
    image: '/assets/img/kit-hampers.webp',
  },
  {
    id: 7,
    title: 'Souvenir Custom Malang untuk Kantor Pilihan dan Harga',
    slug: 'souvenir-custom-malang-untuk-kantor',
    category: 'Souvenir Kantor',
    excerpt:
      'Cari souvenir custom Malang untuk kantor? Lihat pilihan tumbler, notebook, gift set, kisaran harga 2026, MOQ, dan tips budget. Minta penawaran sekarang!',
    content: `Souvenir custom Malang untuk kantor umumnya berupa tumbler, notebook, pulpen, tote bag, atau gift set berlogo, dengan harga indikatif Rp15.000 sampai Rp350.000 lebih per pcs.

## Ringkasan Inti
- Alat tulis berkisar Rp15.000 sampai Rp40.000 per pcs, dan tumbler vakum premium Rp75.000 sampai Rp180.000 per pcs (corporategifts.id, 27 Juni 2026).
- Gift set VIP berkisar Rp150.000 sampai Rp350.000 lebih per pcs dengan MOQ 20 sampai 50 pcs.
- Barang massal umumnya MOQ 50 sampai 100 pcs, dan produksi standar 7 sampai 14 hari kerja.
- Pilih barang menurut penerima: harian untuk karyawan, premium untuk klien, dan plakat untuk penghargaan.
- Setujui mockup sebelum produksi agar logo dan ejaan nama tidak salah cetak.

## Souvenir Custom Apa yang Cocok untuk Karyawan Kantor?
Untuk karyawan, souvenir yang cocok adalah barang harian seperti tumbler, notebook, pulpen, tote bag, mousepad, atau polo seragam yang sering dipakai dan memperkuat identitas perusahaan.
Tumbler dan notebook mudah dipakai di meja kerja, sedangkan tote bag praktis untuk dibawa pulang. Apparel seperti polo dan topi bordir cocok untuk kegiatan outing atau acara internal.
Pilih desain yang sederhana dan logo yang jelas. Barang yang dipakai setiap hari memberi eksposur merek lebih sering dibanding barang yang disimpan.

## Souvenir Custom Apa yang Cocok untuk Klien dan Tamu VIP?
Untuk klien dan tamu VIP, gift set eksekutif seperti agenda kulit, pulpen logam, dan cardholder, atau plakat berlogo, memberi kesan lebih resmi dan berkelas.
corporategifts.id (27 Juni 2026) mencatat gift set VIP pada Rp150.000 sampai Rp350.000 lebih per pcs dengan MOQ 20 sampai 50 pcs. Plakat penghargaan berada pada Rp150.000 sampai Rp400.000 lebih per pcs dengan MOQ 1 sampai 10 pcs.
Kemasan juga berpengaruh pada kesan. Tanyakan apakah kotak hadiah atau kartu ucapan termasuk dalam harga atau dihitung terpisah.

## Berapa Harga Souvenir Custom Kantor per Kategori?
Harga indikatif souvenir kantor 2026 berkisar Rp15.000 sampai Rp40.000 untuk alat tulis hingga Rp150.000 sampai Rp350.000 lebih untuk gift set VIP, tergantung bahan.

| Kategori | Harga per pcs | MOQ |
| --- | --- | --- |
| Alat tulis dan kertas | Rp15.000 - Rp40.000 | 50 - 100 pcs |
| Tas dan pouch | Rp25.000 - Rp60.000 | 50 - 100 pcs |
| Drinkware (mug, tumbler plastik) | Rp40.000 - Rp80.000 | 50 - 100 pcs |
| Tumbler vakum premium | Rp75.000 - Rp180.000 | 50 - 100 pcs |
| Aksesori teknologi | Rp50.000 - Rp150.000 | 50 - 100 pcs |
| Apparel (polo, topi) | Rp60.000 - Rp150.000 | 24 - 50 pcs |
| Gift set VIP | Rp150.000 - Rp350.000+ | 20 - 50 pcs |
| Plakat dan penghargaan | Rp150.000 - Rp400.000+ | 1 - 10 pcs |

Sumber: corporategifts.id, 27 Juni 2026. Harga bersifat indikatif dan dapat berbeda antarvendor di Malang.

## Berapa Budget Souvenir Kantor untuk 100 Karyawan?
Budget untuk 100 karyawan dihitung dari harga per pcs dikali 100, sehingga notebook dan pulpen berkisar Rp1.500.000 sampai Rp4.000.000, dan tumbler premium Rp7.500.000 sampai Rp18.000.000.
Tote bag untuk 100 orang membutuhkan Rp2.500.000 sampai Rp6.000.000, dan powerbank Rp5.000.000 sampai Rp15.000.000. Sumber hitungan: kisaran harga corporategifts.id, 27 Juni 2026.
Untuk 50 polo bordir, kisaran Rp60.000 sampai Rp150.000 setara Rp3.000.000 sampai Rp7.500.000. Tambahkan ongkos kirim dan kemasan bila tidak termasuk.

## Bagaimana Menghemat Budget Souvenir Kantor tanpa Mengurangi Kualitas?
Hemat budget dengan menggabungkan pesanan antardivisi, memakai logo satu warna, memilih bahan kuat tetapi terjangkau, memesan lebih awal, dan menyetujui mockup digital sebelum produksi.
corporategifts.id (27 Juni 2026) menyarankan kanvas tebal sebagai pengganti kulit asli, logo satu warna yang kontras, dan pemesanan 3 sampai 4 minggu sebelum acara agar tidak terkena biaya kilat. Gabungan pesanan antardivisi membantu mencapai tingkat harga yang lebih murah.
Hindari memangkas kualitas pada barang yang bersentuhan dengan makanan atau minuman. Tanyakan bahan tumbler dan mug kepada vendor.

## Teknik Cetak Apa yang Cocok untuk Logo Perusahaan?
Tumbler stainless cocok memakai grafir laser, logo berwarna penuh cocok memakai UV print, dan logo satu warna dalam jumlah besar cocok memakai sablon.
Vendor tumbler Malang Raya (2026) menyebut grafir laser direkomendasikan untuk stainless dan UV print untuk gradasi serta foto. Sablon menjadi pilihan paling murah untuk jumlah besar dengan warna solid.
Siapkan file logo vektor seperti AI, CDR, atau PDF. Bila hanya memiliki JPG atau PNG, vendor yang sama menyebut tim dapat menggambar ulang logo.

## Berapa Lama Pesan Souvenir Kantor Sebelum Acara?
Pesan souvenir kantor 3 sampai 4 minggu sebelum acara, karena produksi standar memakan 7 sampai 14 hari kerja dan finishing detail lebih lama.
Waktu tersebut belum termasuk revisi mockup dan pengiriman. Vendor tumbler Malang Raya (2026) menyebut 3 sampai 7 hari kerja setelah desain disetujui, tetapi ini bergantung antrean.
Untuk kebutuhan mendesak, tanyakan opsi produksi kilat dan biayanya sejak awal. Biaya kilat umumnya menambah total anggaran.

## Bagaimana Memesan Souvenir Custom Kantor via WhatsApp?
Pesan lewat WhatsApp dengan menyebut jenis barang, jumlah, file logo, tanggal butuh, dan budget per pcs, lalu minta mockup serta penawaran tertulis sebelum DP.
Pesan yang lengkap mempercepat penawaran. Cantumkan juga apakah ada kebutuhan kemasan, kartu ucapan, atau pengiriman ke beberapa alamat.
Langkah lengkapnya ada di panduan cara pesan souvenir custom Malang via WhatsApp. Gambaran semua kategori ada di panduan souvenir custom Malang untuk kantor, kampus, dan acara.

## Kesimpulan Praktis
Souvenir custom Malang untuk kantor sebaiknya dipilih menurut penerima dan fungsi, dihitung dari budget per pcs, dan disetujui lewat mockup sebelum produksi dimulai.
- Karyawan: tumbler, notebook, tote bag, atau polo.
- Klien dan VIP: gift set atau plakat.
- Hitung budget dari harga per pcs dikali jumlah, ditambah kemasan dan pengiriman.
- Pesan 3 sampai 4 minggu sebelum acara.

Butuh penawaran souvenir kantor dengan logo perusahaan Anda? Hubungi tim KarsaKit di +62 812-5222-5479 untuk konsultasi gratis. Untuk acara kampus, baca panduan souvenir wisuda custom Malang.`,
    published_at: '2026-12-16',
    read_time: '8 mnt baca',
    image: '/assets/img/kit-vip.webp',
  },
  {
    id: 8,
    title: 'Souvenir Wisuda Custom Malang Ide Hemat untuk Angkatan',
    slug: 'souvenir-wisuda-custom-malang',
    category: 'Acara Kampus',
    excerpt:
      'Cari souvenir wisuda custom Malang? Lihat ide per budget Rp10.000 sampai Rp100.000, MOQ, waktu produksi, dan tips pesan untuk panitia. Minta mockup sekarang!',
    content: `Souvenir wisuda custom Malang paling praktis berupa tote bag, mug, tumbler, pulpen, notebook, stiker, atau gantungan kunci, dengan budget mulai Rp10.000 sampai Rp100.000 per orang.

## Ringkasan Inti
- Kisaran budget souvenir wisuda Rp10.000 sampai Rp100.000 tergantung jenis dan desain menurut Wahid Jaya (2025).
- Kategori budget yang dipakai: di bawah Rp20.000, Rp20.000 sampai Rp50.000, dan di atas Rp50.000.
- Alat tulis berkisar Rp15.000 sampai Rp40.000 dan tas Rp25.000 sampai Rp60.000 per pcs pada 2026 (corporategifts.id, 27 Juni 2026).
- MOQ barang massal umumnya 50 sampai 100 pcs, dan produksi standar 7 sampai 14 hari kerja.
- Pesan 3 sampai 4 minggu sebelum acara dan setujui mockup sebelum produksi.

## Souvenir Wisuda Apa yang Cocok untuk Budget di Bawah Rp20.000?
Untuk budget di bawah Rp20.000, pilihan yang cocok adalah gantungan kunci toga mini, stiker hologram angkatan, pulpen custom, atau tote bag sederhana dengan jumlah besar.
Wahid Jaya (2025) memasukkan gantungan kunci toga mini, stiker hologram angkatan, dan pulpen custom sebagai ide souvenir wisuda. Barang kecil seperti ini mudah dibagikan ke banyak orang.
Harga alat tulis pada tabel indikatif 2026 mulai Rp15.000 per pcs, sehingga pulpen cocok untuk kisaran ini bila jumlah besar. Harga final bergantung jumlah dan teknik cetak.

## Souvenir Wisuda Apa yang Cocok untuk Budget Rp20.000 sampai Rp50.000?
Untuk budget Rp20.000 sampai Rp50.000, pilihan yang cocok adalah tote bag atau pouch custom, notebook ramah lingkungan, mug, atau tas belanja lipat dengan desain angkatan.
Tas dan pouch berkisar Rp25.000 sampai Rp60.000 per pcs, dan alat tulis Rp15.000 sampai Rp40.000 menurut corporategifts.id (27 Juni 2026). Kisaran ini cocok untuk iuran angkatan yang moderat.
Tote bag memberi area cetak besar untuk logo kampus, nama angkatan, dan tahun. Barang ini juga sering dipakai penerima setelah acara.

## Souvenir Wisuda Apa yang Cocok untuk Budget di Atas Rp50.000?
Untuk budget di atas Rp50.000, pilihan yang cocok adalah tumbler, mug premium, plakat atau bingkai foto, mini hampers, atau agenda kulit.
Tumbler vakum premium berkisar Rp75.000 sampai Rp180.000, dan plakat Rp150.000 sampai Rp400.000 lebih per pcs pada tabel indikatif 2026. Plakat cocok untuk dosen pembimbing atau pembicara tamu.
Gunakan barang premium untuk penerima terbatas dan barang ringan untuk peserta umum. Pembagian ini menjaga total budget tetap terkendali.

## Berapa Budget Total Souvenir Wisuda untuk 100 Orang?
Budget total dihitung dari harga per pcs dikali 100, sehingga 100 tote bag pada Rp25.000 sampai Rp60.000 membutuhkan Rp2.500.000 sampai Rp6.000.000.
Untuk 100 pulpen atau notebook, kisaran Rp15.000 sampai Rp40.000 setara Rp1.500.000 sampai Rp4.000.000. Untuk 100 mug atau tumbler plastik, kisaran Rp40.000 sampai Rp80.000 setara Rp4.000.000 sampai Rp8.000.000.
Sumber hitungan: kisaran harga corporategifts.id, 27 Juni 2026. Tambahkan ongkos kirim dan kemasan, lalu bagi total dengan jumlah anggota angkatan untuk menentukan iuran.

## Bagaimana Mengatur Iuran Angkatan untuk Souvenir Wisuda?
Atur iuran dengan membagi total biaya souvenir, termasuk kemasan dan pengiriman, dengan jumlah peserta, lalu menyisakan cadangan kecil untuk revisi atau tambahan pesanan.
Tentukan lebih dulu apakah souvenir ditanggung iuran, kas organisasi, atau sponsor. Dengan begitu pilihan barang dapat disesuaikan sejak awal.
Bila jumlah peserta di bawah MOQ, gabungkan pesanan beberapa kelompok atau acara dalam satu semester. Cara ini membantu mencapai tingkat harga yang lebih murah.

## Berapa MOQ dan Waktu Produksi Souvenir Wisuda?
MOQ barang massal umumnya 50 sampai 100 pcs dan produksi standar 7 sampai 14 hari kerja, sehingga panitia sebaiknya memesan 3 sampai 4 minggu sebelumnya.
Vendor tumbler Malang Raya (2026) menyebut MOQ standar 50 pcs dan produksi 3 sampai 7 hari kerja setelah desain disetujui. Angka ini dapat berbeda untuk barang lain, sehingga tanyakan estimasi tertulis.
Jangan menunggu tanggal wisuda ditetapkan terlalu dekat. Jadwal wisuda yang bergeser dapat mengubah target selesai produksi.

## Apa yang Perlu Disiapkan Panitia Sebelum Memesan Souvenir Custom?
Panitia perlu menyiapkan jumlah penerima, budget per orang, jenis barang, file logo vektor, nama angkatan, tanggal butuh, dan alamat pengiriman sebelum menghubungi vendor.
Desain yang jelas mempercepat mockup. Vendor Malang Raya (2026) menyebut file AI, CDR, atau PDF lebih disarankan, dan JPG atau PNG masih dapat digambar ulang.
Periksa ejaan nama kampus, jurusan, dan tahun pada mockup. Libatkan minimal dua orang agar kesalahan cetak dapat dicegah.

## Apa Kesalahan Umum Panitia saat Memesan Souvenir Wisuda?
Kesalahan umum panitia meliputi memesan mepet wisuda, salah mengeja nama kampus atau jurusan, memilih barang tanpa menghitung kemasan, dan tidak membandingkan penawaran dari beberapa vendor.
- Menunggu jumlah peserta final terlalu lama sehingga jadwal produksi terlalu sempit.
- Memakai logo kampus beresolusi rendah yang tercetak buram.
- Tidak memeriksa mockup bersama minimal dua orang.
- Lupa menghitung ongkos kirim dan kemasan dalam iuran.
Kesalahan kecil pada nama atau tahun akan tercetak pada seluruh pesanan. Karena itu, mockup perlu diperiksa dengan teliti sebelum DP dibayarkan.

## Bagaimana Memesan Souvenir Wisuda Custom via WhatsApp?
Pesan lewat WhatsApp dengan mengirim jumlah, jenis barang, file logo, tanggal butuh, dan budget per orang, lalu minta mockup dan penawaran tertulis.
Setelah mockup disetujui, sepakati harga dan jadwal, lalu bayar DP sesuai kesepakatan. Simpan percakapan WhatsApp sebagai bukti.
Langkah lengkapnya ada di panduan cara pesan souvenir custom Malang via WhatsApp. Gambaran semua kategori ada di panduan souvenir custom Malang untuk kantor, kampus, dan acara.

## Kesimpulan Praktis
Souvenir wisuda custom Malang sebaiknya dipilih berdasarkan budget per orang, dipesan 3 sampai 4 minggu sebelum acara, dan disetujui lewat mockup yang diperiksa bersama.
- Di bawah Rp20.000: gantungan kunci, stiker, pulpen.
- Rp20.000 sampai Rp50.000: tote bag, notebook, mug.
- Di atas Rp50.000: tumbler, plakat, mini hampers.
- Hitung iuran dari total biaya ditambah kemasan dan pengiriman.

Butuh penawaran souvenir wisuda untuk angkatan Anda? Hubungi tim KarsaKit di +62 812-5222-5479 untuk konsultasi gratis. Untuk kebutuhan perusahaan, baca panduan souvenir custom Malang untuk kantor.`,
    published_at: '2026-12-16',
    read_time: '8 mnt baca',
    image: '/assets/img/kit-totebag.webp',
  },
  {
    id: 9,
    title: 'Cara Pesan Souvenir Custom Malang via WhatsApp Mudah',
    slug: 'cara-pesan-souvenir-custom-malang-via-whatsapp',
    category: 'Panduan Pemesanan',
    excerpt:
      'Panduan cara pesan souvenir custom Malang via WhatsApp: template pesan, file logo, mockup, DP, waktu produksi, dan tips aman. Chat sekarang untuk penawaran!',
    content: `Cara pesan souvenir custom Malang via WhatsApp adalah mengirim jenis barang, jumlah, file logo, tanggal butuh, dan budget, lalu menyetujui mockup sebelum membayar DP.

## Ringkasan Inti
- MOQ standar salah satu vendor tumbler Malang Raya adalah 50 pcs, dengan rekomendasi 100 pcs untuk tumbler plastik promosi (2026).
- Produksi 3 sampai 7 hari kerja setelah desain disetujui pada vendor tersebut, sedangkan standar umum 7 sampai 14 hari kerja (corporategifts.id, 27 Juni 2026).
- File logo vektor seperti AI, CDR, atau PDF lebih disarankan.
- Mockup perlu disetujui sebelum produksi massal dimulai.
- Pesan 3 sampai 4 minggu sebelum acara agar terhindar dari biaya produksi kilat.

## Apa yang Harus Ditulis dalam Pesan WhatsApp Pertama?
Tulis jenis barang, jumlah, tanggal dibutuhkan, budget per pcs, teknik cetak yang diinginkan, dan lampiran file logo agar vendor dapat langsung membuat penawaran dan mockup.
Pesan yang lengkap menghemat bolak-balik tanya jawab. Vendor dapat langsung menghitung harga grosir dan memeriksa apakah jumlah Anda memenuhi MOQ.
Berikut contoh isi pesan yang dapat disalin:
- Perkenalan: nama, instansi, dan keperluan acara.
- Barang: misalnya tumbler stainless 500 ml atau tote bag kanvas.
- Jumlah: misalnya 100 pcs.
- Tanggal butuh: tanggal barang harus diterima.
- Budget: perkiraan per pcs atau total.
- Lampiran: file logo atau desain, dan alamat pengiriman.

## Format File Logo Apa yang Disarankan?
Format file yang disarankan adalah vektor seperti AI, CDR, atau PDF, karena logo tetap tajam saat diperbesar dan lebih mudah disiapkan untuk cetak.
Vendor tumbler Malang Raya (2026) menyebut file AI, CDR, dan PDF lebih disarankan. Bila Anda hanya memiliki JPG atau PNG, vendor tersebut menyebut tim dapat menggambar ulang desain.
Proses gambar ulang dapat menambah waktu atau biaya, sehingga tanyakan sejak awal. Kirim logo dalam resolusi setinggi mungkin bila tidak ada file vektor.

## Berapa MOQ yang Harus Dipenuhi saat Memesan?
MOQ umumnya 50 sampai 100 pcs untuk barang massal, sehingga jumlah pesanan di bawah angka itu mungkin memerlukan negosiasi atau penggabungan dengan pesanan lain.
Vendor tumbler Malang Raya (2026) menyebut MOQ standar 50 pcs dan rekomendasi 100 pcs untuk tumbler plastik promosi demi harga grosir terbaik. Gift set premium umumnya mulai 20 pcs dan plakat mulai 1 pcs menurut corporategifts.id (27 Juni 2026).
Bila jumlah Anda sedikit, tanyakan apakah ada opsi pesanan khusus. Permintaan semacam ini biasanya dibahas langsung dengan admin.

## Bagaimana Alur Pesan Souvenir Custom dari Chat Pertama sampai Barang Diterima?
Alur pesan terdiri dari tujuh langkah: kirim kebutuhan, terima penawaran, setujui mockup, sepakati harga dan jadwal, bayar DP, produksi, lalu pelunasan dan pengiriman.
Tujuh langkah tersebut dapat dirinci sebagai berikut:
1. Kirim kebutuhan lewat WhatsApp beserta file logo.
2. Terima penawaran tertulis berisi harga per pcs, jumlah, dan biaya tambahan.
3. Periksa mockup dan minta revisi sampai sesuai.
4. Sepakati harga, jumlah, dan tanggal selesai secara tertulis.
5. Bayar DP sesuai kesepakatan.
6. Produksi dimulai setelah desain disetujui.
7. Pelunasan dan pengiriman atau pengambilan barang.
Ketentuan tiap vendor dapat berbeda. Baca kesepakatan dengan teliti sebelum membayar.

## Apakah Mockup Gratis dan Perlu Disetujui?
Mockup perlu disetujui sebelum produksi massal dimulai, dan sebagian vendor menawarkannya gratis, sehingga tanyakan ketentuan biaya mockup dan jumlah revisi pada chat pertama.
Vendor tumbler Malang Raya (2026) menyebut admin WhatsApp melayani permintaan penawaran grosir dan mockup gratis. corporategifts.id (27 Juni 2026) juga menyarankan menyetujui mockup digital sebelum produksi massal.
Periksa ejaan nama, posisi logo, warna, dan ukuran pada mockup. Satu kesalahan yang lolos akan tercetak pada seluruh pesanan.

## Berapa Lama Produksi dan Kapan Sebaiknya Memesan?
Produksi standar memakan 7 sampai 14 hari kerja, finishing detail 14 sampai 21 hari kerja, sehingga sebaiknya memesan 3 sampai 4 minggu sebelum acara.
Salah satu vendor tumbler Malang Raya menyebut 3 sampai 7 hari kerja setelah desain disetujui, tergantung antrean dan jumlah pesanan. Perbedaan angka ini menunjukkan perlunya estimasi tertulis dari vendor yang Anda pilih.
Opsi produksi kilat tersedia pada sebagian vendor, biasanya dengan biaya tambahan. Hindari opsi ini dengan memesan lebih awal.

## Bagaimana Memastikan Pesanan Aman dan Tepat Waktu?
Pastikan pesanan aman dengan meminta penawaran tertulis, mockup yang disetujui, tanggal selesai yang jelas, dan bukti pembayaran, serta menyimpan seluruh percakapan WhatsApp.
Minta contoh hasil produksi sebelumnya bila memungkinkan. Pastikan identitas vendor, alamat, dan nama penerima pembayaran jelas.
Cek juga bahan untuk barang yang bersentuhan dengan makanan atau minuman. Konfirmasikan biaya kemasan dan pengiriman agar tidak muncul tagihan tambahan di akhir.

## Berapa Budget yang Perlu Disiapkan Sebelum Chat?
Siapkan budget dengan mengalikan harga per pcs dengan jumlah, sehingga 100 tote bag pada kisaran Rp25.000 sampai Rp60.000 membutuhkan Rp2.500.000 sampai Rp6.000.000.
Kisaran tersebut berasal dari corporategifts.id (27 Juni 2026) dan bersifat indikatif. Tambahkan ongkos kirim, kemasan, dan biaya desain bila ada.
Pembahasan kategori dan budget untuk perusahaan ada di panduan souvenir custom Malang untuk kantor. Ide per budget untuk acara kampus ada di panduan souvenir wisuda custom Malang.

## Kesimpulan Praktis
Pesan souvenir custom Malang via WhatsApp paling aman dengan pesan lengkap, logo vektor, mockup disetujui, penawaran tertulis, dan jadwal yang disepakati sebelum DP.
- Kirim jenis, jumlah, tanggal butuh, budget, dan file logo pada chat pertama.
- Setujui mockup dan periksa ejaan.
- Pesan 3 sampai 4 minggu sebelum acara.
- Simpan penawaran dan percakapan sebagai bukti.

Siap memesan? Hubungi tim KarsaKit di +62 812-5222-5479 untuk penawaran dan mockup. Gambaran semua kategori ada di panduan souvenir custom Malang untuk kantor, kampus, dan acara.`,
    published_at: '2026-12-16',
    read_time: '8 mnt baca',
    image: '/assets/img/about-production.webp',
  },
  {
    id: 10,
    title: 'Souvenir Custom Malang untuk Kantor Kampus dan Acara',
    slug: 'souvenir-custom-malang-untuk-kantor-kampus-acara',
    category: 'Panduan Pengadaan',
    excerpt:
      'Bingung pilih souvenir custom Malang? Bandingkan jenis, harga 2026, MOQ, dan cara pesan via WhatsApp untuk kantor, kampus, dan acara. Minta mockup sekarang!',
    content: `Souvenir custom Malang adalah souvenir bercetak logo atau desain pesanan sendiri dari vendor Malang Raya, cocok untuk kantor, kampus, dan acara dengan budget terukur.

## Ringkasan Inti
- Harga indikatif souvenir custom 2026 berkisar Rp15.000 sampai Rp400.000 lebih per pcs, tergantung kategori dan jumlah pesanan (corporategifts.id, 27 Juni 2026).
- MOQ barang massal umumnya 50 sampai 100 pcs, sedangkan plakat dapat dipesan mulai 1 pcs.
- Waktu produksi standar 7 sampai 14 hari kerja, dan finishing detail 14 sampai 21 hari kerja.
- Salah satu vendor tumbler Malang Raya menyebut produksi 3 sampai 7 hari kerja setelah desain disetujui (2026).
- Pesan via WhatsApp dengan mengirim jenis barang, jumlah, file logo, tanggal butuh, dan budget, lalu setujui mockup sebelum produksi.

## Apa Itu Souvenir Custom Malang dan Siapa yang Membutuhkannya?
Souvenir custom adalah barang cenderamata yang logo, nama, atau desainnya dicetak sesuai pesanan, berbeda dari souvenir ready stock yang desainnya sudah seragam dari pabrik.
Souvenir custom dibutuhkan kantor untuk hadiah klien dan karyawan, kampus untuk wisuda dan kegiatan organisasi, serta panitia acara seperti seminar, gathering, dan pernikahan. Pemesan di Malang dan Malang Raya dapat memilih vendor lokal agar komunikasi, pengambilan barang, dan revisi desain lebih mudah.
Nilai utamanya ada pada identitas. Logo atau pesan yang tercetak membuat penerima mengingat acara atau institusi pemberi.

### Apa bedanya souvenir custom dengan souvenir ready stock?
Souvenir ready stock siap beli dengan desain umum, sedangkan souvenir custom diproduksi setelah desain disetujui sehingga membutuhkan waktu produksi dan jumlah pesanan minimum.
Ready stock cocok untuk kebutuhan mendadak dengan jumlah kecil. Custom lebih cocok bila Anda membutuhkan logo, warna, atau nama penerima yang konsisten.

## Souvenir Custom Apa yang Umum Dipesan untuk Kantor, Kampus, dan Acara?
Jenis yang umum dipesan meliputi tumbler, mug, tote bag, pulpen, notebook, powerbank, polo, plakat, dan gift set, dengan harga yang bervariasi menurut bahan.
corporategifts.id (27 Juni 2026) mengelompokkan souvenir ke dalam alat tulis, tas dan pouch, drinkware, tumbler vakum premium, aksesori teknologi, apparel, gift set VIP, serta plakat dan penghargaan. Pengelompokan ini membantu menyesuaikan pilihan dengan budget dan penerima.
Untuk acara kampus, ide yang sering muncul adalah mug, tumbler, tote bag, pulpen, notebook, stiker angkatan, dan gantungan kunci menurut Wahid Jaya (2025). Pilih barang yang benar-benar dipakai penerima agar logo Anda sering terlihat.

## Berapa Harga Souvenir Custom Malang per Pcs pada 2026?
Harga indikatif souvenir custom pada 2026 berkisar Rp15.000 sampai Rp400.000 lebih per pcs, tergantung kategori, bahan, dan jumlah pesanan puluhan hingga ratusan pcs.
Tabel berikut merangkum harga indikatif dari corporategifts.id (27 Juni 2026). Harga bersifat indikatif dan dapat berbeda pada tiap vendor di Malang.

| Kategori | Contoh Barang | Harga per pcs | MOQ |
| --- | --- | --- | --- |
| Alat tulis dan kertas | Pulpen, blocknote, notebook | Rp15.000 - Rp40.000 | 50 - 100 pcs |
| Tas dan pouch | Tote bag spunbond, pouch, goodie bag kanvas | Rp25.000 - Rp60.000 | 50 - 100 pcs |
| Drinkware | Mug keramik, tumbler plastik | Rp40.000 - Rp80.000 | 50 - 100 pcs |
| Tumbler vakum premium | Stainless SUS 304 | Rp75.000 - Rp180.000 | 50 - 100 pcs |
| Aksesori teknologi | Powerbank, flashdisk kartu, mousepad | Rp50.000 - Rp150.000 | 50 - 100 pcs |
| Apparel | Polo, topi bordir | Rp60.000 - Rp150.000 | 24 - 50 pcs |
| Gift set VIP | Agenda kulit, pulpen logam, cardholder | Rp150.000 - Rp350.000+ | 20 - 50 pcs |
| Plakat dan penghargaan | Plakat akrilik, plakat kayu | Rp150.000 - Rp400.000+ | 1 - 10 pcs |

Sebagai pembanding eceran, listing Tokopedia menampilkan tote bag kanvas custom sekitar Rp13.400, mug keramik custom sekitar Rp30.000, dan tumbler stainless 500 ml sekitar Rp100.000. Harga marketplace berubah-ubah dan umumnya untuk jumlah kecil.

### Berapa total budget untuk 100 pcs souvenir custom?
Total budget dihitung dari harga per pcs dikali jumlah, sehingga 100 pcs tote bag pada kisaran Rp25.000 sampai Rp60.000 membutuhkan Rp2.500.000 sampai Rp6.000.000.
Untuk 100 pcs, alat tulis setara Rp1.500.000 sampai Rp4.000.000 dan drinkware setara Rp4.000.000 sampai Rp8.000.000. Tumbler vakum premium setara Rp7.500.000 sampai Rp18.000.000.
Perhitungan ini belum termasuk ongkos kirim, kemasan khusus, atau biaya desain tambahan. Minta vendor mencantumkannya di penawaran tertulis.

## Berapa Minimal Order (MOQ) Souvenir Custom di Malang?
Minimal order souvenir custom umumnya 50 sampai 100 pcs untuk barang massal, sedangkan gift set premium umumnya mulai 20 pcs dan plakat mulai 1 pcs.
Halaman vendor tumbler Malang Raya (2026) menyebut MOQ standar 50 pcs dan merekomendasikan 100 pcs untuk tumbler plastik promosi agar harga grosir terbaik. Permintaan khusus dapat dibicarakan langsung dengan admin.
Bila jumlah Anda di bawah MOQ, pertimbangkan menggabungkan pesanan beberapa divisi atau acara dalam satu semester. Cara ini membantu mencapai tingkat harga yang lebih murah.

## Berapa Lama Waktu Produksi Souvenir Custom?
Waktu produksi standar souvenir custom adalah 7 sampai 14 hari kerja, sedangkan finishing detail 14 sampai 21 hari kerja, dan sebagian vendor menawarkan opsi kilat.
corporategifts.id (27 Juni 2026) menyebut produksi kilat tersedia pada sebagian vendor dengan biaya tambahan. Vendor tumbler Malang Raya (2026) menyebut 3 sampai 7 hari kerja setelah desain disetujui, tergantung antrean dan jumlah pesanan.
Karena angka berbeda antarvendor, tanyakan estimasi tertulis saat meminta penawaran. Pesan 3 sampai 4 minggu sebelum acara agar tidak terkena biaya kilat.

## Teknik Cetak Apa yang Cocok untuk Logo Anda?
Teknik cetak yang umum meliputi grafir laser untuk stainless, UV print untuk full color, sablon untuk logo satu warna, dan decal untuk mug keramik.
Vendor tumbler Malang Raya (2026) menyebut grafir laser direkomendasikan untuk tumbler stainless, UV print untuk warna penuh dan foto, serta sablon sebagai pilihan paling murah untuk jumlah besar dengan warna solid. Tumbler plastik juga dapat memakai kertas sisipan berwarna penuh.
Logo satu warna yang kontras dengan warna barang umumnya lebih hemat. Siapkan file vektor seperti AI, CDR, atau PDF agar hasil cetak tajam.

## Souvenir Custom Apa yang Cocok untuk Kantor?
Souvenir kantor umumnya memakai tumbler, notebook, pulpen, tote bag, powerbank, atau gift set eksekutif, dipilih menurut penerima, fungsi, dan citra perusahaan.
Untuk karyawan dan peserta acara, barang yang dipakai harian seperti tumbler dan notebook lebih mudah diterima. Untuk klien atau tamu VIP, gift set dan plakat memberi kesan lebih resmi.
Pembahasan kategori, budget per divisi, dan contoh pilihan untuk kantor ada di panduan souvenir custom Malang untuk kantor.

## Souvenir Custom Apa yang Cocok untuk Wisuda dan Acara Kampus?
Souvenir wisuda dan acara kampus umumnya berupa tote bag, mug, tumbler, pulpen, notebook, stiker, atau gantungan kunci dengan budget mulai Rp10.000 sampai Rp100.000.
Wahid Jaya (2025) membagi pilihan menjadi budget di bawah Rp20.000, Rp20.000 sampai Rp50.000, dan di atas Rp50.000. Pembagian ini memudahkan panitia menyesuaikan barang dengan iuran atau dana kegiatan.
Ide lengkap untuk mahasiswa dan pelajar ada di panduan souvenir wisuda custom Malang untuk mahasiswa dan panitia.

## Bagaimana Memilih Souvenir Custom Sesuai Budget?
Pilih souvenir dengan membagi total budget dengan jumlah penerima, lalu mencocokkannya dengan kategori harga: di bawah Rp20.000, Rp20.000 sampai Rp50.000, atau di atas Rp50.000.
Langkah praktisnya sebagai berikut:
1. Tentukan total dana dan jumlah penerima.
2. Hitung budget per pcs, lalu sisakan ruang untuk kemasan dan ongkos kirim.
3. Pilih kategori barang yang masuk kisaran tersebut.
4. Gunakan logo satu warna dan bahan yang awet untuk menekan biaya.
Barang yang murah tetapi tidak dipakai penerima tidak memberi manfaat promosi. Lebih baik jumlah sedikit dengan barang berguna daripada banyak tetapi cepat dibuang.

## Bagaimana Cara Pesan Souvenir Custom Malang via WhatsApp?
Pesan lewat WhatsApp dengan mengirim jenis barang, jumlah, file logo, tanggal butuh, dan budget, lalu minta mockup dan penawaran harga tertulis.
Vendor tumbler Malang Raya (2026) menyebut admin WhatsApp melayani permintaan penawaran grosir dan mockup gratis. Ketentuan ini dapat berbeda antarvendor, sehingga konfirmasikan sejak chat pertama.
Setelah mockup disetujui, sepakati harga, jumlah, dan jadwal, lalu bayar DP sesuai kesepakatan. Contoh pesan dan langkah lengkap ada di panduan cara pesan souvenir custom Malang via WhatsApp.

## Apa yang Harus Dicek sebelum Membayar DP Souvenir Custom?
Cek kejelasan harga per pcs, jumlah minimum, waktu produksi, persetujuan mockup, bahan, dan identitas vendor sebelum membayar DP agar pesanan tidak bermasalah.
Minta contoh barang atau foto hasil produksi sebelumnya bila memungkinkan. Pastikan penawaran tertulis memuat biaya desain, kemasan, dan pengiriman.
Untuk barang yang bersentuhan dengan makanan atau minuman, seperti mug dan tumbler, tanyakan jenis bahan yang dipakai. Informasi keamanan kemasan pangan dapat dicek di situs resmi BPOM.

## Apa Kesalahan Umum saat Memesan Souvenir Custom?
Kesalahan umum meliputi memesan terlalu mepet jadwal acara, memakai logo beresolusi rendah, tidak menyetujui mockup, dan membandingkan harga tanpa membandingkan bahan serta jumlah.
- Memesan kurang dari dua minggu sebelum acara sehingga terkena biaya kilat.
- Mengirim logo JPG kecil yang buram saat dicetak.
- Tidak memeriksa ejaan nama dan logo di mockup.
- Memilih barang berdasarkan harga termurah tanpa memeriksa bahan.
- Tidak menanyakan biaya tambahan seperti kemasan dan pengiriman.
Satu kali pemeriksaan mockup dengan teliti sering menghemat biaya cetak ulang. Libatkan minimal dua orang untuk memeriksa nama dan logo.

## Kesimpulan Praktis
Pilih souvenir custom Malang berdasarkan penerima, fungsi, dan budget per pcs, lalu pastikan MOQ, mockup, waktu produksi, dan jadwal pesan sudah disepakati tertulis.
- Gunakan kisaran 2026 sebagai pembanding awal, lalu minta penawaran tertulis.
- Pesan 3 sampai 4 minggu sebelum acara.
- Siapkan logo berformat vektor.
- Setujui mockup sebelum produksi dimulai.

Ingin penawaran dan mockup souvenir custom untuk acara Anda? Hubungi tim KarsaKit di +62 812-5222-5479 untuk konsultasi gratis.`,
    published_at: '2026-12-16',
    read_time: '12 mnt baca',
    image: '/assets/img/hero-seminarkit.webp',
  },
];

const categoryMap = new Map(productCategories.map((c) => [c.id, c]));

export function getProductsWithCategory(): ProductWithCategory[] {
  return products
    .filter((p) => p.status === 'active')
    .map((p) => {
      const cat = categoryMap.get(p.category_id);
      return {
        ...p,
        category_name: cat?.name ?? 'Lainnya',
        category_slug: cat?.slug ?? '',
      };
    })
    .sort((a, b) => Number(b.is_popular) - Number(a.is_popular) || a.id - b.id);
}

export function getBlogPostsSorted(): BlogPost[] {
  return [...blogPosts].sort(
    (a, b) => b.published_at.localeCompare(a.published_at) || b.id - a.id
  );
}
