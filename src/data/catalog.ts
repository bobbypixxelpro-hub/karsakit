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
  article_type?: string;
  author?: string;
  excerpt: string;
  content: string;
  published_at: string;
  read_time: string;
  image: string;
  image_caption?: string;
  secondary_image?: string;
  secondary_caption?: string;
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
    title: 'Souvenir Custom untuk Perusahaan di Malang per Acara',
    slug: 'souvenir-custom-untuk-perusahaan-di-malang-per-acara',
    category: 'Souvenir Perusahaan',
    article_type: 'Artikel Pilar',
    author: 'Tim KarsaKit',
    excerpt:
      'Souvenir custom untuk perusahaan di Malang mulai Rp14.500 per pcs. Pilih paket seminar, welcome kit, corporate gift, dan hampers sesuai acara perusahaan.',
    image_caption: 'Souvenir custom untuk perusahaan di Malang untuk seminar, karyawan baru, dan klien',
    secondary_image: '/assets/img/kit-vip.webp',
    secondary_caption: 'Paket souvenir perusahaan Malang berisi tumbler, agenda, lanyard, dan tote bag custom',
    content: `Souvenir custom untuk perusahaan di Malang paling tepat dipilih berdasarkan jenis acara, penerima, budget per orang, MOQ, dan tenggat produksi.

## Ringkasan Inti
- Katalog KarsaKit pada 16 Desember 2026 memuat 10 produk dengan harga mulai Rp14.500 sampai Rp285.000 per pcs atau paket.
- Seminar dan diklat cocok memakai seminar kit, lanyard, agenda, tote bag, atau pulpen promosi.
- Karyawan baru cocok menerima employee welcome kit, tumbler, agenda, dan lanyard identitas.
- Klien dan mitra penting cocok menerima corporate gift hardbox atau hampers custom.
- MOQ katalog berkisar 25 sampai 100 pcs dengan waktu produksi 4 sampai 14 hari kerja.

## Mengapa Jenis Acara Menentukan Souvenir Perusahaan?
Jenis acara menentukan souvenir perusahaan karena penerima, tujuan pemberian, dan kesan yang ingin dibangun berbeda pada seminar, onboarding, dan kunjungan klien.
Peserta seminar membutuhkan perlengkapan yang langsung dipakai selama acara, seperti tas, agenda, pulpen, dan lanyard. Karyawan baru membutuhkan perlengkapan kerja dan identitas perusahaan yang membuat hari pertama terasa disiapkan.
Klien VIP membutuhkan hadiah yang rapi dan berkelas untuk memperkuat relasi bisnis.
Panitia yang memulai dari jenis acara akan lebih mudah menentukan produk, jumlah, dan budget. Sebaliknya, panitia yang memulai dari katalog tanpa tujuan sering memilih barang menarik tetapi tidak relevan bagi penerima.

## Souvenir Apa yang Cocok untuk Seminar dan Diklat?
Souvenir seminar perusahaan yang cocok adalah seminar kit, lanyard, agenda, tote bag, dan pulpen promosi karena langsung dipakai peserta selama acara.
Berdasarkan katalog KarsaKit yang diakses pada 16 Desember 2026, pilihan untuk seminar dan diklat meliputi produk berikut.

| Produk | Harga Mulai | MOQ | Produksi |
| --- | --- | --- | --- |
| Paket Seminar Kit Eksklusif | Rp145.000 | 50 | 10-14 hari kerja |
| Paket Seminar Kit Ekonomis | Rp45.000 | 100 | 7-10 hari kerja |
| Lanyard Tisu Printing 2 Sisi | Rp14.500 | 100 | 4-7 hari kerja |
| Buku Agenda dan Notebook A5 | Rp38.000 | 50 | 7-12 hari kerja |
| Tote Bag Kanvas dan Pouch | Rp39.000 | 50 | 7-10 hari kerja |
| Pulpen Promosi Metal Grafir | Rp19.500 | 100 | 5-9 hari kerja |

Seminar kit ekonomis cocok untuk diklat dan acara kampus dengan peserta banyak. Seminar kit eksklusif cocok untuk simposium, pelatihan eksekutif, atau acara yang ingin memberi kesan premium.
Lanyard dan pulpen cocok sebagai pelengkap identitas dan alat tulis peserta.
Panitia perlu menyesuaikan isi kit dengan kebutuhan nyata. Peserta yang menerima materi digital mungkin tidak membutuhkan agenda tebal. Peserta pelatihan lapangan mungkin lebih membutuhkan tote bag kuat dan tumbler.

## Souvenir Apa yang Cocok untuk Karyawan Baru?
Souvenir karyawan baru yang cocok adalah employee welcome kit, tumbler stainless, agenda custom, dan lanyard identitas perusahaan.
Employee Welcome Kit dan Onboarding Box pada katalog mulai Rp215.000 dengan MOQ 25 dan waktu produksi 10-14 hari kerja. MOQ yang relatif kecil membantu perusahaan yang merekrut karyawan secara bertahap.
Tumbler Stainless SUS304 mulai Rp68.000 dengan MOQ 50 dan produksi 5-8 hari kerja.
Welcome kit yang baik berisi barang yang dipakai sejak minggu pertama kerja. Agenda membantu karyawan mencatat orientasi, tumbler mendukung kebiasaan membawa minuman sendiri, dan lanyard membantu identitas di lingkungan kantor.
Kartu ucapan selamat datang dapat menambahkan kesan personal tanpa biaya besar.
HRD perlu memastikan stok welcome kit tersedia sebelum gelombang rekrutmen dimulai. Karyawan baru yang menerima perlengkapan lengkap pada hari pertama akan merasa perusahaan siap menyambut mereka.

## Souvenir Apa yang Cocok untuk Klien dan Mitra?
Souvenir klien perusahaan yang cocok adalah corporate gift hardbox, hampers custom, agenda kulit, dan tumbler premium dengan kemasan rapi.
Executive VIP Corporate Gift Set Hardbox pada katalog mulai Rp285.000 dengan MOQ 30 dan waktu produksi 10-14 hari kerja. Custom Hampers dan Corporate Gift Box mulai Rp195.000 dengan MOQ 30 dan waktu produksi 10-14 hari kerja.
Hadiah untuk klien tidak harus paling mahal, tetapi harus terlihat dipikirkan. Kemasan rapi, logo yang tidak berlebihan, kartu ucapan, dan isi yang berguna memberi kesan profesional.
Panitia perlu menghindari logo terlalu besar pada hadiah premium karena penerima mungkin enggan memakainya di luar konteks perusahaan.
Untuk mitra instansi, panitia juga perlu memperhatikan aturan gratifikasi dan kebijakan hadiah penerima. Hadiah yang wajar dan transparan lebih aman bagi hubungan bisnis jangka panjang.

## Bagaimana Cara Memilih Souvenir Sesuai Budget per Orang?
Cara memilih souvenir perusahaan sesuai budget adalah menentukan budget per penerima, jumlah penerima, lalu mencocokkan produk dengan MOQ dan waktu produksi.
Sebagai contoh, budget Rp50.000 per peserta seminar dapat diarahkan ke seminar kit ekonomis mulai Rp45.000 dengan MOQ 100. Budget Rp100.000 per penerima dapat diarahkan ke tumbler mulai Rp68.000 atau kombinasi agenda dan pulpen.
Budget di atas Rp200.000 per penerima membuka pilihan welcome kit, hampers, atau corporate gift.
Perhitungan tersebut menggunakan harga mulai katalog pada 16 Desember 2026. Harga final dapat berubah mengikuti spesifikasi bahan, teknik cetak, jumlah warna, kemasan, dan jumlah pesanan.
Panitia perlu meminta penawaran tertulis sebelum mengajukan persetujuan budget.
Jumlah penerima juga menentukan kelayakan MOQ. Acara dengan 30 peserta VIP lebih cocok memilih produk MOQ 25 atau 30. Acara dengan 200 peserta seminar lebih fleksibel memilih produk MOQ 100.

## Berapa Lama Waktu Produksi Souvenir Custom Perusahaan?
Waktu produksi souvenir custom perusahaan pada katalog berkisar 4 sampai 14 hari kerja, tergantung produk, MOQ, dan kompleksitas desain custom.
Lanyard tercantum diproduksi 4-7 hari kerja. Tumbler tercantum 5-8 hari kerja. Seminar kit ekonomis tercantum 7-10 hari kerja.
Seminar kit eksklusif, welcome kit, corporate gift, dan hampers tercantum 10-14 hari kerja.
Panitia sebaiknya memesan jauh sebelum acara agar ada waktu untuk persetujuan desain, produksi, pemeriksaan kualitas, dan pengiriman. Tenggat yang terlalu mepet membatasi pilihan produk dan meningkatkan risiko kesalahan desain.
Tanggal acara, jumlah penerima, dan kebutuhan kemasan perlu disampaikan sejak awal. Vendor dapat memberi rekomendasi produk yang realistis berdasarkan tenggat tersebut.

## Kesalahan Apa yang Sering Terjadi saat Memesan Souvenir Perusahaan?
Kesalahan pemesanan souvenir perusahaan yang sering terjadi adalah logo tidak siap cetak, jumlah penerima belum pasti, MOQ tidak diperiksa, dan tenggat produksi terlalu mepet.
Logo beresolusi rendah dapat menghasilkan cetakan buram. Panitia perlu menyiapkan file logo vektor atau gambar resolusi tinggi, warna brand, dan contoh penempatan logo.
Persetujuan desain tertulis membantu mencegah perbedaan ekspektasi.
Jumlah penerima yang berubah dapat memengaruhi MOQ dan total biaya. Panitia sebaiknya menyiapkan jumlah realistis dan cadangan secukupnya untuk tamu tambahan atau produk cacat. Cadangan yang berlebihan akan menjadi stok tidak terpakai.
Kesalahan lain adalah memilih produk hanya karena murah. Barang yang cepat rusak atau tidak dipakai penerima dapat merusak kesan perusahaan. Kualitas bahan, kerapian cetak, dan kemasan perlu dinilai bersama harga.

## Bagaimana Cara Pesan Souvenir Custom Perusahaan via WhatsApp?
Cara pesan souvenir custom perusahaan via WhatsApp adalah mengirim jenis acara, jumlah penerima, budget per orang, tanggal acara, dan produk yang diminati.
Contoh pesan yang dapat digunakan panitia adalah sebagai berikut.
> Halo admin KarsaKit, kami dari [nama perusahaan] berencana memesan souvenir custom untuk acara [seminar, onboarding, atau klien] pada [tanggal]. Jumlah penerima [jumlah] orang dengan budget sekitar [budget] per orang. Kami tertarik dengan [nama produk]. Mohon info harga final, MOQ, waktu produksi, pilihan custom logo, kemasan, dan ketentuan pemesanan. Terima kasih.
Setelah penawaran diterima, periksa spesifikasi produk, teknik custom, jumlah, harga satuan, total biaya, waktu produksi, ongkos kirim, uang muka, dan pelunasan.
Simpan bukti percakapan dan persetujuan desain untuk administrasi perusahaan.
Panduan lanjutan tersedia pada artikel cara memilih souvenir custom perusahaan, souvenir custom perusahaan untuk seminar, dan souvenir perusahaan untuk karyawan baru.

## Kesimpulan
Souvenir custom untuk perusahaan di Malang dapat dipilih berdasarkan jenis acara, penerima, budget per orang, MOQ, dan tenggat produksi.
Seminar membutuhkan kit fungsional, karyawan baru membutuhkan welcome kit, dan klien VIP membutuhkan corporate gift atau hampers yang rapi.
Langkah berikutnya adalah menentukan jumlah penerima, budget per orang, dan tanggal acara, lalu meminta penawaran tertulis melalui WhatsApp resmi KarsaKit (+62 895-6372-80400) agar spesifikasi produk, kemasan, dan jadwal produksi tercatat jelas sejak awal pemesanan. Persiapan yang jelas membantu panitia mendapatkan souvenir yang dipakai penerima dan memperkuat citra perusahaan.`,
    published_at: '2026-12-18',
    read_time: '9 mnt baca',
    image: '/assets/img/kit-eksklusif.webp',
  },
  {
    id: 8,
    title: 'Cara Memilih Souvenir Custom Perusahaan yang Tepat',
    slug: 'cara-memilih-souvenir-custom-perusahaan',
    category: 'Panduan Pemilihan',
    article_type: 'Artikel Cluster',
    author: 'Tim KarsaKit',
    excerpt:
      'Cara memilih souvenir custom perusahaan berdasarkan acara, penerima, budget, MOQ, dan deadline. Bandingkan produk KarsaKit dan pesan via WhatsApp resmi.',
    image_caption: 'Panitia membandingkan cara memilih souvenir custom perusahaan berdasarkan budget dan acara',
    secondary_image: '/assets/img/kit-tumbler.webp',
    secondary_caption: 'Contoh tumbler agenda dan lanyard untuk memilih souvenir custom perusahaan di Malang',
    content: `Cara memilih souvenir custom perusahaan adalah menentukan jenis acara, penerima, budget per orang, jumlah pesanan, MOQ, dan tenggat produksi.

## Ringkasan Inti
- Produk souvenir harus sesuai dengan penerima dan momen pemberian.
- Katalog KarsaKit pada 16 Desember 2026 memuat harga mulai Rp14.500 sampai Rp285.000.
- MOQ produk berkisar 25 sampai 100 pcs, sedangkan produksi berkisar 4 sampai 14 hari kerja.
- Budget per orang membantu menyaring produk sebelum panitia melihat katalog terlalu luas.
- Desain logo, kemasan, dan persetujuan tertulis perlu diperiksa sebelum produksi dimulai.

## Mengapa Banyak Souvenir Perusahaan Tidak Dipakai Penerima?
Souvenir perusahaan tidak dipakai penerima karena produk tidak relevan, kualitas rendah, logo terlalu besar, atau barang sulit dibawa dan disimpan.
Panitia sering memilih produk berdasarkan harga termurah atau tampilan katalog. Padahal penerima menilai souvenir dari kegunaannya dalam aktivitas sehari-hari.
Tumbler, agenda, tote bag, dan lanyard lebih mudah dipakai dibandingkan barang dekoratif yang tidak memiliki fungsi jelas.
Logo perusahaan juga perlu proporsional. Logo yang terlalu besar dapat membuat penerima enggan memakai barang di luar acara. Desain yang bersih dan elegan lebih mendukung citra perusahaan.

## Langkah Pertama Apa yang Harus Ditentukan Panitia?
Langkah pertama memilih souvenir perusahaan adalah menentukan jenis acara, profil penerima, tujuan pemberian, dan kesan yang ingin dibangun perusahaan.
Seminar dan diklat membutuhkan perlengkapan peserta. Onboarding membutuhkan welcome kit. Kunjungan klien membutuhkan corporate gift.
Perayaan akhir tahun membutuhkan hampers. Setiap momen memiliki ekspektasi produk dan kemasan yang berbeda.
Profil penerima juga penting. Peserta seminar kampus mungkin menyukai tote bag dan notebook. Karyawan kantor mungkin memakai tumbler dan agenda.
Direksi dan mitra VIP mungkin lebih menghargai hardbox rapi dengan isi premium.
Tujuan pemberian membantu panitia menilai keberhasilan souvenir. Jika tujuan adalah branding harian, produk harus sering dipakai. Jika tujuan adalah apresiasi, kemasan dan kartu ucapan menjadi lebih penting.

## Bagaimana Mencocokkan Budget dengan Produk Souvenir?
Budget souvenir perusahaan dicocokkan dengan membagi total anggaran dengan jumlah penerima, lalu memilih produk yang harga mulainya berada dalam kisaran tersebut.
Berdasarkan katalog KarsaKit pada 16 Desember 2026, kisaran produk dapat dipetakan sebagai berikut.

| Budget per Orang | Pilihan Produk | Harga Mulai |
| --- | --- | --- |
| Di bawah Rp25.000 | Lanyard atau pulpen promosi | Rp14.500 |
| Rp35.000-Rp50.000 | Agenda, tote bag, seminar kit ekonomis | Rp38.000 |
| Rp60.000-Rp100.000 | Tumbler stainless custom | Rp68.000 |
| Rp140.000-Rp200.000 | Seminar kit eksklusif atau hampers | Rp145.000 |
| Di atas Rp200.000 | Welcome kit atau corporate gift VIP | Rp215.000 |

Harga tersebut adalah harga mulai dan dapat berubah mengikuti spesifikasi, teknik cetak, kemasan, serta jumlah pesanan. Panitia perlu menyisihkan anggaran untuk pengiriman dan kebutuhan kemasan tambahan.
Budget yang sehat tidak selalu berarti memilih produk termahal. Produk sederhana yang dipakai setiap hari dapat memberi nilai branding lebih besar daripada hadiah mahal yang disimpan di lemari.

## Bagaimana Memeriksa MOQ dan Jumlah Penerima?
MOQ souvenir perusahaan diperiksa dengan membandingkan jumlah penerima realistis dengan minimum order produk yang dipilih panitia.
Katalog KarsaKit mencantumkan MOQ 25 untuk welcome kit, 30 untuk corporate gift dan hampers, 50 untuk seminar kit eksklusif, tumbler, agenda, dan tote bag, serta 100 untuk seminar kit ekonomis, lanyard, dan pulpen promosi.
Jika penerima hanya 40 orang, produk MOQ 100 dapat menyisakan stok besar. Panitia dapat memilih produk MOQ lebih kecil atau menggunakan sisa stok untuk acara berikutnya.
Keputusan tersebut perlu mempertimbangkan apakah desain acara bersifat umum atau bertanggal khusus.
Jumlah cadangan juga perlu direncanakan. Tamu tambahan, perubahan daftar peserta, dan produk cacat dapat membuat jumlah akhir kurang. Cadangan secukupnya lebih aman daripada memesan tepat tanpa ruang kesalahan.

## Bagaimana Menghitung Deadline Produksi Souvenir?
Deadline produksi souvenir perusahaan dihitung mundur dari tanggal acara, dikurangi waktu persetujuan desain, produksi, pemeriksaan kualitas, dan pengiriman.
Waktu produksi katalog berkisar 4 sampai 14 hari kerja. Lanyard tercantum 4-7 hari kerja, tumbler 5-8 hari kerja, seminar kit ekonomis 7-10 hari kerja, sedangkan welcome kit, corporate gift, dan hampers 10-14 hari kerja.
Panitia sebaiknya tidak menunggu daftar penerima final untuk mulai berkonsultasi. Jenis produk, kisaran jumlah, dan desain awal dapat dibahas lebih dulu. Jumlah final dapat dikunci mendekati produksi sesuai kesepakatan vendor.
Jika tenggat sangat mepet, pilihan produk menjadi terbatas. Panitia perlu memprioritaskan produk dengan produksi lebih cepat dan desain sederhana.

## Desain Logo Seperti Apa yang Aman untuk Souvenir?
Desain logo souvenir perusahaan yang aman adalah file resolusi tinggi, warna brand jelas, ukuran proporsional, dan penempatan disetujui sebelum produksi.
Panitia perlu menyiapkan logo dalam format vektor atau gambar resolusi tinggi. Logo kecil yang dipaksakan besar dapat terlihat buram. Warna logo juga perlu kontras dengan warna produk agar mudah dibaca.
Mockup desain membantu panitia melihat posisi dan ukuran logo. Persetujuan mockup sebaiknya dilakukan tertulis melalui WhatsApp atau email. Langkah sederhana ini mengurangi risiko salah cetak dan perbedaan ekspektasi.
Untuk hadiah premium, logo dapat dibuat lebih subtil melalui grafir atau emboss. Pendekatan tersebut terasa elegan dan membuat penerima lebih nyaman memakai produk.

## Pertanyaan Apa yang Harus Diajukan kepada Vendor?
Pertanyaan kepada vendor souvenir perusahaan meliputi harga final, MOQ, spesifikasi bahan, teknik custom, waktu produksi, kemasan, pengiriman, dan ketentuan pembayaran.
Panitia juga perlu menanyakan apakah harga sudah termasuk custom logo, kemasan, dan pengiriman. Perbedaan fasilitas termasuk dapat membuat penawaran murah terlihat lebih mahal pada total akhir.
Contoh produk, foto hasil produksi, atau portofolio dapat membantu menilai kualitas. Jika jumlah pesanan besar, panitia dapat menanyakan kemungkinan melihat sampel sebelum produksi massal.
Semua kesepakatan penting sebaiknya tercatat tertulis. Catatan tersebut melindungi panitia dan vendor jika terjadi perbedaan pemahaman.

## Bagaimana Cara Pesan Setelah Produk Dipilih?
Cara pesan souvenir custom perusahaan adalah mengirim jenis acara, jumlah penerima, budget, tanggal acara, dan produk pilihan melalui WhatsApp.
Contoh pesan panitia adalah sebagai berikut.
> Halo admin KarsaKit, kami dari [nama perusahaan] membutuhkan souvenir custom untuk acara [jenis acara] pada [tanggal]. Jumlah penerima [jumlah] orang dengan budget sekitar [budget] per orang. Kami tertarik dengan [nama produk]. Mohon info harga final, MOQ, waktu produksi, custom logo, kemasan, dan ketentuan pemesanan. Terima kasih.
Panduan berdasarkan jenis acara tersedia pada artikel souvenir custom untuk perusahaan di Malang.
Pilihan seminar dibahas pada souvenir custom perusahaan untuk seminar, sedangkan onboarding dibahas pada souvenir perusahaan untuk karyawan baru.

## Kesimpulan
Cara memilih souvenir custom perusahaan yang tepat adalah memulai dari acara dan penerima, lalu mencocokkan budget, MOQ, deadline, dan desain logo.
Urutan tersebut membantu panitia menghindari produk yang tidak dipakai dan biaya yang membengkak.
Setelah pilihan mengerucut, minta penawaran tertulis melalui WhatsApp resmi KarsaKit (+62 895-6372-80400) dan periksa semua ketentuan sebelum produksi dimulai.`,
    published_at: '2026-12-18',
    read_time: '8 mnt baca',
    image: '/assets/img/hero-seminarkit.webp',
  },
  {
    id: 9,
    title: 'Souvenir Custom Perusahaan untuk Seminar dan Diklat',
    slug: 'souvenir-custom-perusahaan-untuk-seminar',
    category: 'Seminar & Diklat',
    article_type: 'Artikel Cluster',
    author: 'Tim KarsaKit',
    excerpt:
      'Souvenir custom perusahaan untuk seminar mulai Rp14.500 per pcs. Bandingkan seminar kit, lanyard, agenda, tote bag, MOQ, dan waktu produksi untuk peserta.',
    image_caption: 'Souvenir custom perusahaan untuk seminar berisi tas agenda pulpen dan lanyard peserta',
    secondary_image: '/assets/img/kit-totebag.webp',
    secondary_caption: 'Seminar kit custom Malang untuk peserta diklat dan pelatihan perusahaan',
    content: `Souvenir custom perusahaan untuk seminar yang paling berguna adalah seminar kit, lanyard, agenda, tote bag, dan pulpen promosi peserta.

## Ringkasan Inti
- Harga souvenir seminar pada katalog KarsaKit mulai Rp14.500 per pcs untuk lanyard custom.
- Seminar kit ekonomis mulai Rp45.000 dengan MOQ 100 dan produksi 7-10 hari kerja.
- Seminar kit eksklusif mulai Rp145.000 dengan MOQ 50 dan produksi 10-14 hari kerja.
- Isi kit sebaiknya disesuaikan dengan format acara, materi, dan kebutuhan peserta.
- Panitia perlu memesan lebih awal agar desain logo dan produksi tidak terburu-buru.

## Mengapa Peserta Seminar Membutuhkan Souvenir Fungsional?
Peserta seminar membutuhkan souvenir fungsional karena perlengkapan acara membantu mereka mengikuti materi, mencatat, membawa dokumen, dan mengingat penyelenggara.
Souvenir seminar yang baik dipakai sejak registrasi sampai acara selesai. Lanyard membantu identifikasi peserta, agenda membantu pencatatan, tote bag membantu membawa materi, dan pulpen mendukung aktivitas menulis.
Setelah acara, barang tersebut dapat terus dipakai di kantor atau kampus.
Sebaliknya, souvenir yang tidak berhubungan dengan kegiatan seminar mudah tertinggal di kursi atau disimpan tanpa dipakai. Panitia perlu memilih produk berdasarkan aktivitas peserta, bukan hanya tampilan katalog.

## Produk Apa Saja yang Cocok untuk Seminar Perusahaan?
Produk souvenir seminar perusahaan yang cocok meliputi seminar kit, lanyard, agenda, tote bag, pulpen promosi, dan tumbler untuk acara tertentu.
Berdasarkan katalog KarsaKit yang diakses pada 16 Desember 2026, pilihan produknya adalah sebagai berikut.

| Produk | Harga Mulai | MOQ | Produksi |
| --- | --- | --- | --- |
| Lanyard Tisu Printing 2 Sisi | Rp14.500 | 100 | 4-7 hari kerja |
| Pulpen Promosi Metal Grafir | Rp19.500 | 100 | 5-9 hari kerja |
| Buku Agenda dan Notebook A5 | Rp38.000 | 50 | 7-12 hari kerja |
| Tote Bag Kanvas dan Pouch | Rp39.000 | 50 | 7-10 hari kerja |
| Seminar Kit Ekonomis | Rp45.000 | 100 | 7-10 hari kerja |
| Tumbler Stainless Custom | Rp68.000 | 50 | 5-8 hari kerja |
| Seminar Kit Eksklusif | Rp145.000 | 50 | 10-14 hari kerja |

Harga tersebut adalah harga mulai katalog. Harga final dapat berubah mengikuti bahan, teknik cetak, jumlah warna, kemasan, dan jumlah pesanan.

## Kapan Panitia Memilih Seminar Kit Ekonomis?
Panitia memilih seminar kit ekonomis apabila peserta berjumlah besar, budget terbatas, dan kebutuhan utama adalah perlengkapan dasar diklat atau acara kampus.
Seminar Kit Ekonomis Diklat dan Campus mulai Rp45.000 dengan MOQ 100 dan waktu produksi 7-10 hari kerja. Paket ini relevan untuk pelatihan internal, seminar kampus, dan diklat dengan peserta ratusan orang.
Panitia perlu menanyakan isi pasti paket sebelum memesan. Isi kit dapat memengaruhi nilai yang dirasakan peserta. Tas, alat tulis, dan buku catatan yang rapi lebih berguna daripada banyak barang kecil yang tidak dibutuhkan.

## Kapan Panitia Memilih Seminar Kit Eksklusif?
Panitia memilih seminar kit eksklusif apabila acara bersifat premium, peserta eksekutif, atau perusahaan ingin memberi kesan profesional yang lebih kuat.
Paket Seminar Kit Eksklusif berisi tas, agenda, pulpen, dan tumbler dengan harga mulai Rp145.000, MOQ 50, dan produksi 10-14 hari kerja. Kombinasi tersebut cocok untuk simposium, pelatihan pimpinan, konferensi, dan acara mitra.
Nilai eksklusif tidak hanya berasal dari jumlah isi. Kualitas bahan, kerapian logo, warna yang konsisten, dan kemasan rapi menentukan kesan akhir. Panitia perlu memeriksa mockup dan spesifikasi sebelum menyetujui produksi.

## Bagaimana Memilih Isi Seminar Kit Berdasarkan Format Acara?
Isi seminar kit dipilih berdasarkan durasi acara, format materi, aktivitas peserta, dan kebutuhan membawa perlengkapan setelah acara selesai.
Seminar setengah hari dengan materi digital cukup membutuhkan lanyard, notebook ringkas, dan pulpen. Pelatihan dua hari dengan modul cetak membutuhkan tas yang kuat dan agenda.
Workshop praktik membutuhkan pouch atau tote bag untuk membawa alat dan hasil kerja.
Peserta dari luar kota membutuhkan barang yang mudah dibawa pulang. Produk besar dan rapuh dapat merepotkan perjalanan. Produk ringkas dan kuat lebih aman untuk peserta yang menggunakan transportasi umum.
Panitia juga perlu mempertimbangkan keberlanjutan. Barang yang dipakai berulang lebih baik daripada barang sekali pakai yang cepat menjadi sampah.

## Berapa Budget Souvenir Seminar untuk 100 Peserta?
Budget dasar souvenir seminar untuk 100 peserta berkisar Rp1.450.000 sampai Rp14.500.000, tergantung produk dan paket yang dipilih panitia.
Contoh perhitungan berdasarkan harga mulai katalog adalah sebagai berikut.

| Pilihan | Harga Mulai | Estimasi 100 Peserta |
| --- | --- | --- |
| Lanyard custom | Rp14.500 | Rp1.450.000 |
| Pulpen promosi | Rp19.500 | Rp1.950.000 |
| Seminar kit ekonomis | Rp45.000 | Rp4.500.000 |
| Tumbler stainless | Rp68.000 | Rp6.800.000 |
| Seminar kit eksklusif | Rp145.000 | Rp14.500.000 |

Estimasi tersebut belum tentu termasuk kemasan khusus, pengiriman, atau tambahan desain. Panitia perlu meminta penawaran tertulis agar total budget acara dapat disetujui dengan akurat.

## Kapan Panitia Harus Memesan Souvenir Seminar?
Panitia harus memesan souvenir seminar minimal mengikuti waktu produksi produk terlama, ditambah waktu persetujuan desain dan pengiriman.
Lanyard tercantum diproduksi 4-7 hari kerja, sedangkan seminar kit eksklusif 10-14 hari kerja. Panitia yang memesan pada minggu acara akan memiliki pilihan terbatas dan risiko kesalahan lebih tinggi.
Konsultasi awal dapat dilakukan sebelum jumlah peserta final. Panitia menyampaikan kisaran peserta, tanggal acara, dan budget. Vendor dapat merekomendasikan produk yang realistis dan menyiapkan desain awal.
Jumlah final, daftar nama jika diperlukan, dan persetujuan desain perlu dikunci sebelum produksi. Perubahan mendadak dapat memengaruhi jadwal dan biaya.

## Kesalahan Apa yang Sering Terjadi pada Souvenir Seminar?
Kesalahan souvenir seminar yang sering terjadi adalah isi kit tidak sesuai kebutuhan, logo buram, jumlah kurang, dan pemesanan dilakukan terlalu dekat dengan acara.
Panitia juga sering melupakan cadangan untuk tamu undangan dan peserta tambahan. Jumlah souvenir yang kurang dapat membuat sebagian peserta tidak menerima perlengkapan yang sama.
Desain bertanggal acara perlu dipikirkan dengan hati-hati. Sisa stok dengan tanggal lama sulit digunakan untuk acara berikutnya. Desain umum perusahaan lebih fleksibel untuk stok cadangan.
Logo perlu terlihat jelas tetapi tidak berlebihan. Peserta lebih nyaman memakai tas atau tumbler dengan desain bersih setelah acara selesai.

## Bagaimana Cara Pesan Souvenir Seminar via WhatsApp?
Cara pesan souvenir seminar via WhatsApp adalah mengirim tanggal acara, jumlah peserta, budget per orang, format seminar, dan produk yang diminati.
Contoh pesan panitia adalah sebagai berikut.
> Halo admin KarsaKit, kami dari [nama perusahaan atau institusi] akan mengadakan seminar pada [tanggal] untuk [jumlah] peserta. Budget souvenir kami sekitar [budget] per peserta. Kami tertarik dengan [nama produk atau paket]. Mohon info isi paket, harga final, MOQ, waktu produksi, custom logo, kemasan, dan ketentuan pemesanan. Terima kasih.
Panduan umum tersedia pada artikel souvenir custom untuk perusahaan di Malang.
Cara menyaring produk dibahas pada cara memilih souvenir custom perusahaan, sedangkan kebutuhan onboarding dibahas pada souvenir perusahaan untuk karyawan baru.

## Kesimpulan
Souvenir custom perusahaan untuk seminar sebaiknya fungsional, sesuai format acara, dan dipesan mengikuti waktu produksi. Seminar kit ekonomis cocok untuk peserta besar, sedangkan seminar kit eksklusif cocok untuk acara premium.
Panitia dapat memulai dengan jumlah peserta dan budget per orang, lalu meminta penawaran tertulis melalui WhatsApp resmi KarsaKit (+62 895-6372-80400).`,
    published_at: '2026-12-18',
    read_time: '8 mnt baca',
    image: '/assets/img/kit-ekonomis.webp',
  },
  {
    id: 10,
    title: 'Souvenir Perusahaan untuk Karyawan Baru yang Berkesan',
    slug: 'souvenir-perusahaan-untuk-karyawan-baru',
    category: 'Onboarding & HRD',
    article_type: 'Artikel Cluster',
    author: 'Tim KarsaKit',
    excerpt:
      'Souvenir perusahaan untuk karyawan baru: welcome kit, tumbler, agenda, dan lanyard. Cek harga mulai, MOQ, produksi, lalu pesan via WhatsApp resmi sekarang.',
    image_caption: 'Souvenir perusahaan untuk karyawan baru berisi welcome kit tumbler agenda dan lanyard',
    secondary_image: '/assets/img/kit-agenda.webp',
    secondary_caption: 'Employee welcome kit Malang untuk onboarding karyawan baru perusahaan',
    content: `Souvenir perusahaan untuk karyawan baru yang berkesan adalah welcome kit berisi perlengkapan kerja fungsional, identitas perusahaan, dan kartu ucapan selamat datang.

## Ringkasan Inti
- Employee Welcome Kit KarsaKit mulai Rp215.000 dengan MOQ 25 dan produksi 10-14 hari kerja.
- Tumbler stainless mulai Rp68.000, agenda mulai Rp38.000, dan lanyard mulai Rp14.500.
- Isi welcome kit sebaiknya dipakai sejak minggu pertama kerja.
- HRD perlu menyiapkan stok sebelum gelombang rekrutmen atau program magang dimulai.
- Desain logo yang bersih membuat perlengkapan nyaman dipakai setiap hari.

## Mengapa Karyawan Baru Membutuhkan Welcome Kit?
Karyawan baru membutuhkan welcome kit karena perlengkapan yang siap pada hari pertama membantu mereka merasa diterima dan memahami budaya perusahaan.
Hari pertama kerja sering dipenuhi administrasi, perkenalan, dan informasi baru. Welcome kit yang rapi memberi sinyal bahwa perusahaan telah mempersiapkan kedatangan karyawan.
Kesan tersebut sederhana tetapi berpengaruh pada rasa percaya diri karyawan.
Perlengkapan fungsional juga membantu onboarding berjalan lancar. Agenda dipakai mencatat materi orientasi, lanyard membantu identitas, dan tumbler mendukung kebiasaan kerja sehari-hari.
Karyawan tidak perlu menunggu perlengkapan dasar setelah mulai bekerja.

## Apa Isi Welcome Kit Karyawan Baru yang Ideal?
Isi welcome kit karyawan baru yang ideal meliputi agenda, pulpen, tumbler, lanyard, tote bag, kartu ucapan, dan panduan singkat perusahaan.
Isi kit perlu disesuaikan dengan jenis pekerjaan. Karyawan kantor membutuhkan agenda dan perlengkapan meja. Karyawan lapangan membutuhkan tas kuat dan botol minum.
Peserta magang membutuhkan perlengkapan belajar dan identitas program.
Kartu ucapan selamat datang memberi sentuhan personal. Nama karyawan, nama tim, dan pesan singkat dari pimpinan dapat membuat kit terasa tidak generik.
Panduan singkat berisi nilai perusahaan, kontak penting, dan denah kantor juga membantu adaptasi.
HRD sebaiknya menghindari isi yang hanya bersifat dekoratif. Setiap barang perlu memiliki fungsi jelas agar welcome kit tidak menjadi biaya tanpa nilai.

## Berapa Harga Welcome Kit dan Produk Pendukungnya?
Harga welcome kit perusahaan mulai Rp215.000 per paket, sedangkan produk pendukungnya mulai Rp14.500 sampai Rp68.000 per pcs.
Berdasarkan katalog KarsaKit yang diakses pada 16 Desember 2026, pilihan produk untuk karyawan baru adalah sebagai berikut.

| Produk | Harga Mulai | MOQ | Produksi |
| --- | --- | --- | --- |
| Employee Welcome Kit | Rp215.000 | 25 | 10-14 hari kerja |
| Tumbler Stainless Custom | Rp68.000 | 50 | 5-8 hari kerja |
| Buku Agenda dan Notebook A5 | Rp38.000 | 50 | 7-12 hari kerja |
| Tote Bag Kanvas dan Pouch | Rp39.000 | 50 | 7-10 hari kerja |
| Pulpen Promosi Metal Grafir | Rp19.500 | 100 | 5-9 hari kerja |
| Lanyard Tisu Printing 2 Sisi | Rp14.500 | 100 | 4-7 hari kerja |

Harga tersebut adalah harga mulai katalog. Harga final dapat berubah mengikuti isi paket, bahan, teknik custom, kemasan, dan jumlah pesanan.
MOQ welcome kit sebesar 25 membantu perusahaan dengan rekrutmen bertahap. Perusahaan tidak harus menunggu jumlah karyawan baru mencapai ratusan untuk menyiapkan onboarding yang rapi.

## Bagaimana Memilih Welcome Kit Sesuai Budget HRD?
Welcome kit sesuai budget HRD dipilih dengan menentukan budget per karyawan, jumlah rekrutmen, dan perlengkapan yang paling dibutuhkan sejak hari pertama.
Budget terbatas dapat diarahkan ke kombinasi agenda, pulpen, dan lanyard. Budget menengah dapat menambahkan tumbler atau tote bag. Budget lebih besar dapat memakai welcome kit lengkap dengan kemasan onboarding box.
HRD perlu menghitung kebutuhan satu periode rekrutmen, bukan hanya gelombang terdekat. Pemesanan berkala dengan desain konsisten membantu stok selalu tersedia dan identitas perusahaan terlihat seragam.
Desain yang tidak mencantumkan tanggal atau nama program lebih fleksibel untuk stok jangka panjang. Nama karyawan dapat ditambahkan melalui kartu ucapan terpisah.

## Kapan HRD Harus Menyiapkan Souvenir Onboarding?
HRD harus menyiapkan souvenir onboarding sebelum gelombang rekrutmen dimulai, dengan memperhitungkan produksi 10-14 hari kerja untuk welcome kit lengkap.
Perusahaan yang merekrut secara berkala sebaiknya memiliki stok pengaman. Stok tersebut mengantisipasi karyawan yang bergabung di luar jadwal gelombang utama.
Jumlah stok pengaman disesuaikan dengan pola rekrutmen dan ruang penyimpanan.
Program magang juga membutuhkan perencanaan serupa. Peserta magang yang menerima perlengkapan lengkap akan merasa program disiapkan secara profesional. Welcome kit magang dapat dibuat lebih sederhana dibandingkan karyawan tetap.
HRD perlu berkoordinasi dengan tim rekrutmen mengenai perkiraan jumlah karyawan baru. Data tersebut membantu menentukan MOQ dan jadwal pemesanan ulang.

## Desain Seperti Apa yang Cocok untuk Perlengkapan Karyawan?
Desain perlengkapan karyawan yang cocok adalah logo proporsional, warna brand konsisten, bahan nyaman, dan tampilan bersih untuk pemakaian harian.
Logo yang terlalu besar dapat membuat karyawan enggan membawa tumbler atau tote bag ke luar kantor. Desain minimalis lebih elegan dan tetap memperkuat identitas perusahaan.
Warna produk perlu disesuaikan dengan identitas visual perusahaan. Konsistensi warna pada agenda, lanyard, dan kemasan membuat welcome kit terlihat sebagai satu paket yang dipikirkan.
Nama karyawan dapat ditambahkan pada kartu atau label tertentu. Personalisasi penuh pada setiap produk dapat memengaruhi biaya dan waktu produksi, sehingga perlu ditanyakan sejak awal.

## Kesalahan Apa yang Sering Terjadi pada Welcome Kit?
Kesalahan welcome kit yang sering terjadi adalah stok habis, isi tidak fungsional, ukuran atau kebutuhan karyawan tidak diperhatikan, dan desain terlalu ramai.
Stok habis membuat sebagian karyawan menerima perlengkapan lengkap, sedangkan karyawan lain menunggu. Perbedaan pengalaman tersebut dapat terasa tidak adil. HRD perlu memantau stok dan memesan ulang sebelum persediaan kritis.
Isi yang tidak fungsional juga mengurangi nilai kit. Barang yang cepat rusak atau sulit dibawa akan ditinggalkan. Kualitas bahan dan kerapian custom perlu diperiksa sebelum pemesanan besar.
HRD juga perlu memperhatikan kebutuhan karyawan dengan kondisi khusus. Perlengkapan yang inklusif dan mudah digunakan menunjukkan perusahaan peduli pada pengalaman semua karyawan.

## Bagaimana Cara Pesan Welcome Kit via WhatsApp?
Cara pesan welcome kit via WhatsApp adalah mengirim jumlah karyawan baru, budget per orang, tanggal onboarding, isi kit yang diinginkan, dan kebutuhan custom logo.
Contoh pesan HRD adalah sebagai berikut.
> Halo admin KarsaKit, kami dari [nama perusahaan] berencana memesan welcome kit untuk [jumlah] karyawan baru dengan onboarding mulai [tanggal]. Budget kami sekitar [budget] per orang. Kami tertarik dengan [nama produk atau paket]. Mohon info isi paket, harga final, MOQ, waktu produksi, custom logo, kemasan, dan ketentuan pemesanan. Terima kasih.
Panduan umum tersedia pada artikel souvenir custom untuk perusahaan di Malang.
Cara menyaring produk dibahas pada cara memilih souvenir custom perusahaan, sedangkan kebutuhan seminar dibahas pada souvenir custom perusahaan untuk seminar.

## Kesimpulan
Souvenir perusahaan untuk karyawan baru sebaiknya fungsional, rapi, dan siap sebelum hari pertama kerja. Welcome kit lengkap cocok untuk onboarding premium, sedangkan kombinasi agenda, tumbler, dan lanyard cocok untuk budget bertahap.
HRD dapat memulai dengan perkiraan jumlah rekrutmen dan budget per orang, lalu meminta penawaran tertulis melalui WhatsApp resmi KarsaKit (+62 895-6372-80400).`,
    published_at: '2026-12-18',
    read_time: '8 mnt baca',
    image: '/assets/img/kit-welcome.webp',
  },
  {
    id: 11,
    title: 'Souvenir Custom untuk Acara Kampus yang Berkesan',
    slug: 'souvenir-custom-untuk-acara-kampus',
    category: 'Acara Kampus',
    article_type: 'Artikel Pilar',
    author: 'Tim KarsaKit',
    excerpt:
      'Souvenir custom untuk acara kampus mulai Rp14.500 per pcs. Pilih seminar kit, lanyard, tote bag, dan tumbler sesuai budget mahasiswa dan kebutuhan acara kampus.',
    image_caption: 'Souvenir custom untuk acara kampus berisi seminar kit lanyard tote bag dan agenda mahasiswa',
    secondary_image: '/assets/img/kit-ekonomis.webp',
    secondary_caption: 'Panitia membagikan souvenir seminar kampus Malang kepada peserta acara mahasiswa',
    content: `Souvenir custom untuk acara kampus paling tepat dipilih berdasarkan jenis acara, jumlah peserta, budget per orang, MOQ, dan tenggat produksi.

## Ringkasan Inti
- Katalog KarsaKit pada 16 Desember 2026 memuat produk mulai Rp14.500 sampai Rp145.000 untuk kebutuhan acara kampus.
- Seminar dan workshop cocok memakai seminar kit ekonomis, lanyard, agenda, tote bag, atau pulpen.
- Ospek dan penerimaan mahasiswa baru cocok memakai lanyard, tote bag, notebook, dan tumbler.
- Lomba dan wisuda membutuhkan souvenir yang terasa sebagai apresiasi, bukan sekadar perlengkapan peserta.
- MOQ produk kampus berkisar 50 sampai 100 pcs dengan produksi 4 sampai 14 hari kerja.

## Mengapa Acara Kampus Membutuhkan Souvenir yang Fungsional?
Acara kampus membutuhkan souvenir fungsional karena peserta mahasiswa lebih menghargai barang yang dipakai untuk kuliah, organisasi, dan kegiatan sehari-hari.
Tote bag dipakai membawa laptop dan buku. Agenda dipakai mencatat materi. Tumbler dipakai di kelas dan perpustakaan.
Lanyard dipakai panitia dan peserta selama acara. Barang fungsional membuat nama acara dan organisasi terus terlihat setelah kegiatan selesai.
Sebaliknya, souvenir yang hanya dekoratif mudah tertinggal di kursi atau disimpan tanpa dipakai. Panitia dengan budget terbatas perlu memastikan setiap rupiah menghasilkan manfaat dan kesan yang nyata.

## Souvenir Apa yang Cocok untuk Seminar dan Workshop Kampus?
Souvenir seminar kampus yang cocok adalah seminar kit ekonomis, lanyard, agenda, tote bag, dan pulpen karena langsung dipakai peserta selama acara.
Berdasarkan katalog KarsaKit yang diakses pada 16 Desember 2026, pilihan produk untuk acara kampus adalah sebagai berikut.

| Produk | Harga Mulai | MOQ | Produksi |
| --- | --- | --- | --- |
| Lanyard Tisu Printing 2 Sisi | Rp14.500 | 100 | 4-7 hari kerja |
| Pulpen Promosi Metal Grafir | Rp19.500 | 100 | 5-9 hari kerja |
| Buku Agenda dan Notebook A5 | Rp38.000 | 50 | 7-12 hari kerja |
| Tote Bag Kanvas dan Pouch | Rp39.000 | 50 | 7-10 hari kerja |
| Seminar Kit Ekonomis | Rp45.000 | 100 | 7-10 hari kerja |
| Tumbler Stainless Custom | Rp68.000 | 50 | 5-8 hari kerja |
| Seminar Kit Eksklusif | Rp145.000 | 50 | 10-14 hari kerja |

Seminar kit ekonomis cocok untuk seminar dan diklat mahasiswa dengan peserta besar. Seminar kit eksklusif cocok untuk simposium, konferensi, atau acara dengan pembicara dan tamu penting.
Panitia perlu menyesuaikan isi kit dengan format acara. Workshop praktik membutuhkan pouch atau tote bag untuk membawa alat. Seminar daring dan hybrid membutuhkan souvenir yang mudah dikirim atau dibagikan saat registrasi ulang.

## Souvenir Apa yang Cocok untuk Ospek dan Mahasiswa Baru?
Souvenir ospek yang cocok adalah lanyard, tote bag, notebook, pulpen, dan tumbler karena membantu mahasiswa baru beradaptasi dengan kehidupan kampus.
Lanyard membantu identifikasi peserta dan panitia selama rangkaian pengenalan kampus. Tote bag membantu membawa perlengkapan ospek dan kebutuhan kuliah awal.
Notebook dan pulpen membantu mahasiswa mencatat informasi penting dari fakultas dan program studi.
Desain souvenir ospek sebaiknya mencantumkan identitas universitas, fakultas, atau angkatan secara bersih. Desain yang terlalu ramai dan bertanggal dapat membuat barang sulit dipakai setelah acara selesai.
Panitia juga perlu memperhatikan kenyamanan dan keamanan peserta. Souvenir tidak boleh menjadi beban fisik atau alat perpeloncoan. Kegiatan pengenalan kampus yang baik menekankan adaptasi, kebersamaan, dan informasi akademik.

## Souvenir Apa yang Cocok untuk Lomba dan Wisuda Kampus?
Souvenir lomba dan wisuda kampus yang cocok adalah tumbler, agenda premium, tote bag berkualitas, dan paket apresiasi dengan kemasan rapi.
Pemenang lomba membutuhkan hadiah yang terasa menghargai pencapaian. Tumbler custom, agenda, dan paket seminar kit eksklusif dapat menjadi pilihan sesuai tingkat acara. Kartu ucapan dan sertifikat melengkapi kesan apresiasi.
Wisudawan membutuhkan kenang-kenangan yang pantas disimpan dan dipakai. Agenda, tumbler, dan tote bag berkualitas dapat mencantumkan identitas universitas atau program studi secara elegan.
Panitia perlu membedakan souvenir peserta, panitia, pembicara, juri, dan pemenang. Perbedaan tingkat apresiasi membantu budget digunakan secara adil dan proporsional.

## Bagaimana Memilih Souvenir Kampus Sesuai Budget Mahasiswa?
Souvenir kampus sesuai budget mahasiswa dipilih dengan menentukan budget per peserta, jumlah penerima, lalu mencocokkan produk dengan MOQ dan deadline.
Budget di bawah Rp25.000 per peserta dapat diarahkan ke lanyard atau pulpen. Budget Rp35.000 sampai Rp50.000 dapat diarahkan ke agenda, tote bag, atau seminar kit ekonomis. Budget Rp60.000 sampai Rp100.000 dapat diarahkan ke tumbler.
Sebagai contoh, 200 peserta seminar kit ekonomis seharga mulai Rp45.000 memiliki estimasi dasar Rp9.000.000. Jumlah yang sama untuk lanyard seharga mulai Rp14.500 memiliki estimasi dasar Rp2.900.000.
Perbedaan tersebut perlu dinilai dari kebutuhan peserta dan kesan acara.
Harga katalog adalah harga mulai pada 16 Desember 2026. Harga final dapat berubah mengikuti bahan, teknik cetak, jumlah warna, kemasan, dan jumlah pesanan.

## Bagaimana Mengatur MOQ dan Jumlah Peserta Acara Kampus?
MOQ souvenir kampus diatur dengan membandingkan jumlah peserta realistis dengan minimum order produk yang dipilih panitia acara.
Produk seperti agenda, tote bag, tumbler, dan seminar kit eksklusif tercantum MOQ 50. Lanyard, pulpen, dan seminar kit ekonomis tercantum MOQ 100.
Acara dengan 60 peserta lebih fleksibel memilih produk MOQ 50. Acara dengan 200 peserta dapat memilih produk MOQ 100 tanpa sisa stok berlebihan. Panitia perlu menyiapkan cadangan untuk tamu, pembicara, dan peserta tambahan.
Desain umum organisasi atau universitas lebih fleksibel untuk sisa stok. Desain dengan tanggal acara tertentu sulit digunakan kembali pada kegiatan berikutnya.

## Berapa Lama Waktu Produksi Souvenir Acara Kampus?
Waktu produksi souvenir acara kampus berkisar 4 sampai 14 hari kerja, tergantung produk, jumlah pesanan, dan kompleksitas desain custom.
Lanyard tercantum diproduksi 4-7 hari kerja. Tumbler tercantum 5-8 hari kerja. Seminar kit ekonomis dan tote bag tercantum 7-10 hari kerja.
Agenda tercantum 7-12 hari kerja. Seminar kit eksklusif tercantum 10-14 hari kerja.
Panitia sebaiknya memesan jauh sebelum acara agar ada waktu untuk persetujuan desain, produksi, pemeriksaan kualitas, dan distribusi. Proposal kegiatan dan pencairan dana kampus juga membutuhkan waktu administrasi.
Konsultasi awal dapat dilakukan sebelum jumlah peserta final. Panitia menyampaikan kisaran peserta, tanggal acara, dan budget agar vendor memberi rekomendasi realistis.

## Kesalahan Apa yang Sering Terjadi pada Souvenir Kampus?
Kesalahan souvenir kampus yang sering terjadi adalah desain terlalu ramai, jumlah peserta belum pasti, MOQ tidak diperiksa, dan pemesanan terlalu mepet.
Logo organisasi yang beresolusi rendah dapat menghasilkan cetakan buram. Panitia perlu menyiapkan file logo berkualitas, warna identitas, dan contoh penempatan desain. Persetujuan mockup tertulis membantu mencegah salah cetak.
Kesalahan lain adalah memilih produk hanya karena terlihat menarik di katalog. Produk harus sesuai aktivitas peserta dan mudah dibawa pulang. Barang besar dan rapuh dapat merepotkan peserta dari luar kota.
Panitia juga perlu membedakan kebutuhan peserta dan panitia. Lanyard panitia, kaos panitia, dan souvenir peserta memiliki fungsi serta budget yang berbeda.

## Bagaimana Cara Pesan Souvenir Acara Kampus via WhatsApp?
Cara pesan souvenir acara kampus via WhatsApp adalah mengirim jenis acara, jumlah peserta, budget per orang, tanggal acara, dan produk yang diminati.
Contoh pesan panitia adalah sebagai berikut.
> Halo admin KarsaKit, kami dari [nama organisasi atau kampus] berencana memesan souvenir custom untuk acara [seminar, ospek, lomba, atau wisuda] pada [tanggal]. Jumlah penerima [jumlah] orang dengan budget sekitar [budget] per orang. Kami tertarik dengan [nama produk]. Mohon info harga final, MOQ, waktu produksi, custom logo, kemasan, dan ketentuan pemesanan. Terima kasih.
Setelah penawaran diterima, periksa spesifikasi produk, teknik custom, jumlah, harga satuan, total biaya, waktu produksi, pengiriman, uang muka, dan pelunasan.
Panduan lanjutan tersedia pada artikel souvenir acara kampus budget mahasiswa, souvenir ospek mahasiswa baru, dan checklist panitia souvenir kampus.

## Kesimpulan
Souvenir custom untuk acara kampus dapat dipilih berdasarkan jenis acara, jumlah peserta, budget per orang, MOQ, dan tenggat produksi.
Seminar membutuhkan kit fungsional, ospek membutuhkan perlengkapan adaptasi, sedangkan lomba dan wisuda membutuhkan apresiasi yang berkesan.
Panitia dapat memulai dengan jumlah peserta, budget realistis, dan tanggal acara yang jelas, lalu meminta penawaran tertulis melalui WhatsApp resmi KarsaKit (+62 895-6372-80400) agar spesifikasi produk, desain logo, kemasan, jadwal produksi, dan ketentuan pembayaran tercatat rapi untuk laporan kegiatan organisasi maupun administrasi kampus.`,
    published_at: '2026-12-19',
    read_time: '9 mnt baca',
    image: '/assets/img/kit-totebag.webp',
  },
  {
    id: 12,
    title: 'Souvenir Acara Kampus Budget Mahasiswa Mulai Rp14500',
    slug: 'souvenir-acara-kampus-budget-mahasiswa',
    category: 'Budget Mahasiswa',
    article_type: 'Artikel Cluster',
    author: 'Tim KarsaKit',
    excerpt:
      'Souvenir acara kampus budget mahasiswa mulai Rp14.500 per pcs. Bandingkan lanyard, pulpen, agenda, tote bag, dan seminar kit, lalu pesan via WhatsApp.',
    image_caption: 'Panitia menghitung souvenir acara kampus budget mahasiswa untuk seminar dan workshop',
    secondary_image: '/assets/img/kit-lanyard.webp',
    secondary_caption: 'Lanyard tote bag dan agenda sebagai souvenir kampus murah yang bermanfaat',
    content: `Souvenir acara kampus budget mahasiswa mulai Rp14.500 per pcs untuk lanyard dan Rp45.000 per paket untuk seminar kit ekonomis.

## Ringkasan Inti
- Lanyard dan pulpen cocok untuk budget di bawah Rp25.000 per peserta.
- Agenda, tote bag, dan seminar kit ekonomis cocok untuk budget Rp35.000 sampai Rp50.000.
- Tumbler cocok untuk budget Rp60.000 sampai Rp100.000 dan apresiasi peserta.
- MOQ produk berkisar 50 sampai 100 pcs dengan produksi 4 sampai 12 hari kerja.
- Desain bersih dan produk fungsional membuat souvenir hemat tetap terlihat profesional.

## Mengapa Budget Mahasiswa Harus Dihitung per Peserta?
Budget souvenir mahasiswa harus dihitung per peserta karena total biaya acara sangat dipengaruhi jumlah penerima dan pilihan produk.
Panitia sering menetapkan total anggaran tanpa membaginya dengan jumlah peserta. Akibatnya, produk yang terlihat murah dapat melampaui anggaran saat dikalikan ratusan peserta.
Perhitungan per orang membantu bendahara menyaring produk sejak awal.
Jumlah penerima juga perlu dibedakan. Peserta, panitia, pembicara, juri, dan tamu undangan dapat menerima tingkat souvenir berbeda. Pembagian tersebut membuat budget digunakan lebih adil.

## Produk Apa yang Cocok untuk Budget di Bawah Rp25.000?
Souvenir kampus budget di bawah Rp25.000 yang cocok adalah lanyard custom dan pulpen promosi karena fungsional untuk peserta acara.
Lanyard Tisu Printing 2 Sisi mulai Rp14.500 dengan MOQ 100 dan produksi 4-7 hari kerja. Produk ini cocok untuk seminar, lomba, ospek, dan kepanitiaan yang membutuhkan identitas peserta.
Pulpen Promosi Metal Grafir mulai Rp19.500 dengan MOQ 100 dan produksi 5-9 hari kerja. Pulpen cocok sebagai pelengkap seminar kit atau souvenir peserta workshop.
Budget hemat tidak berarti desain asal. Logo yang jelas, warna konsisten, dan kemasan sederhana yang rapi membuat souvenir tetap terlihat profesional.

## Produk Apa yang Cocok untuk Budget Rp35.000 sampai Rp50.000?
Souvenir kampus budget Rp35.000 sampai Rp50.000 yang cocok adalah agenda, tote bag, dan seminar kit ekonomis untuk peserta acara.
Buku Agenda dan Notebook A5 mulai Rp38.000 dengan MOQ 50 dan produksi 7-12 hari kerja. Tote Bag Kanvas dan Pouch mulai Rp39.000 dengan MOQ 50 dan produksi 7-10 hari kerja.
Seminar Kit Ekonomis mulai Rp45.000 dengan MOQ 100 dan produksi 7-10 hari kerja. Paket ini cocok untuk seminar dan diklat mahasiswa dengan peserta besar.
Panitia perlu menanyakan isi pasti seminar kit ekonomis sebelum memesan. Isi yang relevan lebih penting daripada jumlah barang yang banyak tetapi tidak dipakai.

## Produk Apa yang Cocok untuk Budget Rp60.000 sampai Rp100.000?
Souvenir kampus budget Rp60.000 sampai Rp100.000 yang cocok adalah tumbler stainless custom untuk peserta, pemenang lomba, dan tamu acara.
Tumbler Stainless SUS304 mulai Rp68.000 dengan MOQ 50 dan produksi 5-8 hari kerja. Tumbler dipakai mahasiswa di kelas, perpustakaan, dan kegiatan organisasi, sehingga nilai brandingnya panjang.
Budget pada kisaran ini juga dapat digunakan untuk kombinasi agenda dan pulpen atau tote bag dan lanyard. Kombinasi perlu dihitung berdasarkan harga final dan kemasan.
Untuk pembicara dan juri, panitia dapat memilih produk lebih premium dibandingkan peserta umum. Perbedaan tersebut menunjukkan apresiasi tanpa membebani seluruh budget acara.

## Berapa Estimasi Budget untuk 100 dan 200 Peserta?
Estimasi budget souvenir kampus dihitung dari harga mulai per pcs dikalikan jumlah penerima, sebelum kemasan khusus dan pengiriman.
Contoh perhitungan berdasarkan katalog KarsaKit pada 16 Desember 2026 adalah sebagai berikut.

| Produk | Harga Mulai | 100 Peserta | 200 Peserta |
| --- | --- | --- | --- |
| Lanyard custom | Rp14.500 | Rp1.450.000 | Rp2.900.000 |
| Pulpen promosi | Rp19.500 | Rp1.950.000 | Rp3.900.000 |
| Agenda custom | Rp38.000 | Rp3.800.000 | Rp7.600.000 |
| Tote bag custom | Rp39.000 | Rp3.900.000 | Rp7.800.000 |
| Seminar kit ekonomis | Rp45.000 | Rp4.500.000 | Rp9.000.000 |
| Tumbler stainless | Rp68.000 | Rp6.800.000 | Rp13.600.000 |

Harga tersebut adalah harga mulai dan dapat berubah mengikuti spesifikasi, teknik cetak, kemasan, dan jumlah pesanan. Bendahara perlu meminta penawaran tertulis untuk proposal dan laporan pertanggungjawaban.

## Bagaimana Cara Menghemat Biaya Souvenir Kampus?
Cara menghemat biaya souvenir kampus adalah memilih produk fungsional, desain umum, jumlah realistis, dan pemesanan lebih awal sebelum deadline acara.
Desain umum organisasi atau universitas dapat memakai sisa stok untuk acara berikutnya. Desain bertanggal dan bertema sangat spesifik sulit digunakan kembali.
Panitia juga dapat membedakan souvenir peserta dan apresiasi tamu. Peserta menerima produk hemat fungsional, sedangkan pembicara dan pemenang menerima produk lebih premium.
Pemesanan lebih awal memberi pilihan produk lebih luas. Pemesanan mepet dapat memaksa panitia memilih produk tersedia dengan harga atau spesifikasi yang kurang ideal.

## Kesalahan Apa yang Membuat Budget Souvenir Membengkak?
Budget souvenir kampus membengkak karena jumlah peserta tidak realistis, kemasan khusus tidak dihitung, dan perubahan desain dilakukan mendekati produksi.
Panitia perlu mengunci jumlah penerima, desain logo, dan spesifikasi produk sebelum produksi. Perubahan berulang dapat memengaruhi jadwal dan biaya.
Biaya pengiriman dan distribusi juga perlu dihitung. Souvenir untuk peserta hybrid atau luar kota membutuhkan pengemasan dan pengiriman tambahan.
Cadangan jumlah perlu secukupnya. Cadangan terlalu sedikit membuat peserta tambahan tidak kebagian, sedangkan cadangan terlalu besar menjadi stok tidak terpakai.

## Bagaimana Cara Pesan Souvenir Kampus Hemat via WhatsApp?
Cara pesan souvenir kampus hemat via WhatsApp adalah mengirim jenis acara, jumlah peserta, budget per orang, tanggal acara, dan produk yang diminati.
Contoh pesan panitia adalah sebagai berikut.
> Halo admin KarsaKit, kami dari [nama organisasi atau kampus] berencana memesan souvenir untuk acara [jenis acara] pada [tanggal]. Jumlah penerima [jumlah] orang dengan budget sekitar [budget] per orang. Mohon rekomendasi produk yang sesuai, harga final, MOQ, waktu produksi, custom logo, kemasan, dan ketentuan pemesanan. Terima kasih.
Panduan umum tersedia pada artikel souvenir custom untuk acara kampus. Kebutuhan mahasiswa baru dibahas pada souvenir ospek mahasiswa baru, sedangkan persiapan panitia dibahas pada checklist panitia souvenir kampus.

## Kesimpulan
Souvenir acara kampus budget mahasiswa dapat dimulai dari lanyard Rp14.500, seminar kit ekonomis Rp45.000, sampai tumbler Rp68.000 per pcs. Pilihan terbaik ditentukan oleh jumlah peserta, fungsi produk, dan kesan acara.
Bendahara dapat menghitung budget per orang, lalu meminta penawaran tertulis melalui WhatsApp resmi KarsaKit (+62 895-6372-80400).`,
    published_at: '2026-12-19',
    read_time: '8 mnt baca',
    image: '/assets/img/kit-pulpen.webp',
  },
  {
    id: 13,
    title: 'Souvenir Ospek Mahasiswa Baru yang Berguna dan Berkesan',
    slug: 'souvenir-ospek-mahasiswa-baru',
    category: 'Ospek & Maba',
    article_type: 'Artikel Cluster',
    author: 'Tim KarsaKit',
    excerpt:
      'Souvenir ospek mahasiswa baru: lanyard, tote bag, notebook, pulpen, dan tumbler. Cek harga, MOQ, produksi, lalu pesan via WhatsApp resmi KarsaKit sekarang.',
    image_caption: 'Souvenir ospek mahasiswa baru berisi lanyard tote bag notebook dan tumbler kampus',
    secondary_image: '/assets/img/kit-welcome.webp',
    secondary_caption: 'Mahasiswa baru menerima perlengkapan pengenalan kampus dari panitia ospek',
    content: `Souvenir ospek mahasiswa baru yang berguna adalah lanyard, tote bag, notebook, pulpen, dan tumbler untuk adaptasi kehidupan kampus.

## Ringkasan Inti
- Lanyard mulai Rp14.500 membantu identifikasi peserta dan panitia selama ospek.
- Notebook mulai Rp38.000 dan tote bag mulai Rp39.000 membantu kebutuhan kuliah awal.
- Tumbler mulai Rp68.000 cocok untuk apresiasi dan perlengkapan harian mahasiswa.
- MOQ produk berkisar 50 sampai 100 pcs dengan produksi 4 sampai 12 hari kerja.
- Desain identitas kampus yang bersih membuat souvenir tetap dipakai setelah ospek selesai.

## Mengapa Mahasiswa Baru Membutuhkan Souvenir Fungsional?
Mahasiswa baru membutuhkan souvenir fungsional karena perlengkapan ospek sebaiknya membantu adaptasi akademik, sosial, dan kehidupan kampus.
Hari-hari awal kuliah dipenuhi informasi tentang fakultas, program studi, organisasi, dan layanan kampus. Notebook dan pulpen membantu mencatat informasi penting. Tote bag membantu membawa perlengkapan.
Lanyard membantu identifikasi peserta dan panitia.
Souvenir yang fungsional juga membangun rasa memiliki terhadap kampus. Identitas universitas, fakultas, atau angkatan yang tercetak rapi menjadi kenang-kenangan awal perjalanan kuliah.
Sebaliknya, atribut yang hanya dipakai untuk seremonial dan tidak memiliki fungsi lanjutan mudah dibuang. Panitia perlu memilih produk yang menghormati peserta dan budget kegiatan.

## Produk Apa Saja yang Cocok untuk Souvenir Ospek?
Produk souvenir ospek yang cocok meliputi lanyard, pulpen, notebook, tote bag, seminar kit ekonomis, dan tumbler custom.
Berdasarkan katalog KarsaKit yang diakses pada 16 Desember 2026, pilihan produknya adalah sebagai berikut.

| Produk | Harga Mulai | MOQ | Produksi |
| --- | --- | --- | --- |
| Lanyard Tisu Printing 2 Sisi | Rp14.500 | 100 | 4-7 hari kerja |
| Pulpen Promosi Metal Grafir | Rp19.500 | 100 | 5-9 hari kerja |
| Buku Agenda dan Notebook A5 | Rp38.000 | 50 | 7-12 hari kerja |
| Tote Bag Kanvas dan Pouch | Rp39.000 | 50 | 7-10 hari kerja |
| Seminar Kit Ekonomis | Rp45.000 | 100 | 7-10 hari kerja |
| Tumbler Stainless Custom | Rp68.000 | 50 | 5-8 hari kerja |

Harga tersebut adalah harga mulai katalog. Harga final dapat berubah mengikuti bahan, teknik cetak, jumlah warna, kemasan, dan jumlah pesanan.

## Bagaimana Memilih Souvenir Ospek Sesuai Budget?
Souvenir ospek sesuai budget dipilih dengan menentukan biaya per mahasiswa baru, jumlah peserta, lalu mencocokkan produk dengan MOQ.
Budget di bawah Rp25.000 per peserta dapat diarahkan ke lanyard atau pulpen. Budget Rp35.000 sampai Rp50.000 dapat diarahkan ke notebook, tote bag, atau seminar kit ekonomis. Budget lebih besar dapat diarahkan ke tumbler.
Sebagai contoh, 500 mahasiswa baru yang menerima lanyard mulai Rp14.500 memiliki estimasi dasar Rp7.250.000. Jumlah yang sama untuk seminar kit ekonomis mulai Rp45.000 memiliki estimasi dasar Rp22.500.000.
Perhitungan tersebut membantu panitia menyusun proposal kepada fakultas atau universitas. Bendahara perlu menambahkan kemasan, distribusi, dan cadangan jumlah peserta.

## Desain Souvenir Ospek Seperti Apa yang Baik?
Desain souvenir ospek yang baik adalah identitas kampus jelas, warna konsisten, logo proporsional, dan tidak memuat unsur perpeloncoan.
Nama universitas, fakultas, program studi, atau angkatan dapat menjadi elemen utama. Desain yang bersih membuat tote bag, notebook, dan tumbler tetap nyaman dipakai setelah ospek selesai.
Panitia perlu menyiapkan file logo berkualitas dan warna identitas kampus. Mockup desain sebaiknya disetujui tertulis sebelum produksi massal.
Tanggal acara dapat dicantumkan secara kecil jika memang dibutuhkan. Desain umum angkatan lebih fleksibel untuk sisa stok dan kenang-kenangan jangka panjang.

## Bagaimana Mengatur Distribusi Souvenir Ospek?
Distribusi souvenir ospek diatur berdasarkan daftar peserta, kelompok, fakultas, atau program studi agar pembagian cepat dan tidak menimbulkan antrean panjang.
Panitia dapat menyiapkan paket berdasarkan kelompok sebelum hari acara. Setiap paket diberi label kelompok dan jumlah isi. Penanggung jawab kelompok memeriksa penerimaan dan melaporkan kekurangan.
Cadangan perlu disiapkan untuk peserta tambahan, panitia, dan produk cacat. Jumlah cadangan disesuaikan dengan kepastian data mahasiswa baru.
Distribusi yang rapi mengurangi kerumunan dan membantu rundown ospek berjalan tepat waktu. Informasi titik pembagian perlu disampaikan melalui koordinator kelompok.

## Kapan Panitia Harus Memesan Souvenir Ospek?
Panitia harus memesan souvenir ospek jauh sebelum pengenalan kampus, dengan memperhitungkan produksi 4 sampai 12 hari kerja dan administrasi kampus.
Lanyard tercantum diproduksi 4-7 hari kerja. Tote bag dan seminar kit ekonomis tercantum 7-10 hari kerja. Notebook tercantum 7-12 hari kerja.
Tumbler tercantum 5-8 hari kerja.
Jumlah mahasiswa baru sering berubah mendekati penerimaan. Panitia dapat berkonsultasi lebih awal dengan kisaran jumlah, lalu mengunci jumlah final sebelum produksi.
Persetujuan desain, proposal dana, dan pembayaran juga membutuhkan waktu. Jadwal pemesanan yang realistis mencegah panitia terburu-buru.

## Kesalahan Apa yang Sering Terjadi pada Souvenir Ospek?
Kesalahan souvenir ospek yang sering terjadi adalah desain terlalu ramai, jumlah peserta belum pasti, distribusi tidak diatur, dan pemesanan terlalu mepet.
Panitia juga perlu menghindari souvenir yang membebani peserta secara fisik atau finansial. Kegiatan pengenalan kampus seharusnya membantu adaptasi, bukan menciptakan tekanan baru.
Produk yang cepat rusak dapat merusak kesan pertama mahasiswa terhadap kampus. Kualitas bahan, kerapian cetak, dan kemasan perlu diperiksa sebelum produksi besar.
Logo yang salah warna atau salah nama fakultas adalah risiko serius. Persetujuan mockup oleh penanggung jawab resmi membantu mencegah kesalahan tersebut.

## Bagaimana Cara Pesan Souvenir Ospek via WhatsApp?
Cara pesan souvenir ospek via WhatsApp adalah mengirim nama kampus, jumlah mahasiswa baru, budget per orang, tanggal ospek, dan produk yang diminati.
Contoh pesan panitia adalah sebagai berikut.
> Halo admin KarsaKit, kami dari [nama kampus atau fakultas] berencana memesan souvenir ospek untuk [jumlah] mahasiswa baru pada [tanggal]. Budget kami sekitar [budget] per orang. Kami tertarik dengan [nama produk]. Mohon info harga final, MOQ, waktu produksi, custom logo, kemasan, dan ketentuan pemesanan. Terima kasih.
Panduan umum tersedia pada artikel souvenir custom untuk acara kampus. Perhitungan hemat dibahas pada souvenir acara kampus budget mahasiswa, sedangkan persiapan panitia dibahas pada checklist panitia souvenir kampus.

## Kesimpulan
Souvenir ospek mahasiswa baru sebaiknya fungsional, beridentitas kampus, dan siap didistribusikan secara rapi. Lanyard, notebook, tote bag, dan tumbler membantu mahasiswa baru memulai kuliah dengan perlengkapan yang berguna.
Panitia dapat memulai dengan jumlah peserta dan budget per orang, lalu meminta penawaran tertulis melalui WhatsApp resmi KarsaKit (+62 895-6372-80400).`,
    published_at: '2026-12-19',
    read_time: '8 mnt baca',
    image: '/assets/img/kit-lanyard.webp',
  },
  {
    id: 14,
    title: 'Checklist Panitia Souvenir Kampus agar Tidak Salah Pesan',
    slug: 'checklist-panitia-souvenir-kampus',
    category: 'Panduan Panitia',
    article_type: 'Artikel Cluster',
    author: 'Tim KarsaKit',
    excerpt:
      'Checklist panitia souvenir kampus untuk seminar, ospek, dan lomba. Siapkan budget, desain, MOQ, deadline, lalu pesan mudah via WhatsApp resmi KarsaKit sekarang.',
    image_caption: 'Panitia memeriksa checklist souvenir kampus sebelum memesan seminar kit dan lanyard',
    secondary_image: '/assets/img/about-production.webp',
    secondary_caption: 'Mahasiswa menyiapkan distribusi souvenir acara kampus berdasarkan daftar peserta',
    content: `Checklist panitia souvenir kampus membantu mahasiswa menyiapkan budget, desain logo, MOQ, deadline produksi, dan distribusi sebelum hari acara.

## Ringkasan Inti
- Persiapan souvenir kampus dimulai dari jenis acara, jumlah penerima, dan budget per orang.
- Produk katalog KarsaKit untuk kampus memiliki MOQ 50 sampai 100 pcs.
- Waktu produksi berkisar 4 sampai 14 hari kerja, tergantung produk yang dipilih.
- Desain logo dan mockup perlu disetujui tertulis sebelum produksi massal.
- Distribusi berdasarkan daftar peserta atau kelompok membuat pembagian souvenir lebih rapi.

## Mengapa Panitia Kampus Membutuhkan Checklist Souvenir?
Panitia kampus membutuhkan checklist souvenir karena acara mahasiswa melibatkan budget terbatas, banyak divisi, dan tenggat kegiatan yang sering berubah.
Tanpa checklist, panitia mudah melewatkan hal penting. Jumlah peserta berubah tetapi pesanan tidak disesuaikan. Logo belum siap saat vendor meminta file desain.
Dana belum cair ketika produksi harus dimulai.
Checklist membantu divisi acara, bendahara, perlengkapan, dan humas bekerja dengan informasi yang sama. Setiap keputusan tercatat dan dapat dipertanggungjawabkan dalam laporan kegiatan.

## Apa Checklist Sebelum Memilih Produk Souvenir?
Checklist sebelum memilih souvenir kampus meliputi jenis acara, profil penerima, jumlah peserta, budget per orang, dan tanggal kegiatan.
Gunakan daftar berikut pada tahap perencanaan awal.
1. Tentukan jenis acara, misalnya seminar, ospek, lomba, wisuda, atau gathering organisasi.
2. Tentukan penerima souvenir, termasuk peserta, panitia, pembicara, juri, dan tamu.
3. Hitung jumlah penerima realistis dan cadangan secukupnya.
4. Tentukan budget per orang dan total anggaran souvenir.
5. Tentukan tanggal acara dan tanggal souvenir harus diterima panitia.
6. Siapkan logo organisasi, universitas, atau acara dalam file berkualitas.
7. Tentukan kebutuhan kemasan dan distribusi peserta.
Informasi tersebut membantu vendor memberi rekomendasi produk yang realistis. Panitia tidak perlu langsung menentukan produk sebelum berkonsultasi.

## Bagaimana Mencocokkan Budget, MOQ, dan Produk?
Budget, MOQ, dan produk souvenir kampus dicocokkan dengan membagi total anggaran dengan jumlah penerima, lalu memeriksa minimum order.
Berdasarkan katalog KarsaKit pada 16 Desember 2026, lanyard mulai Rp14.500 dengan MOQ 100, pulpen mulai Rp19.500 dengan MOQ 100, agenda mulai Rp38.000 dengan MOQ 50, tote bag mulai Rp39.000 dengan MOQ 50, seminar kit ekonomis mulai Rp45.000 dengan MOQ 100, dan tumbler mulai Rp68.000 dengan MOQ 50.
Acara dengan 60 peserta lebih fleksibel memilih produk MOQ 50. Acara dengan 200 peserta dapat memilih produk MOQ 100 tanpa sisa stok berlebihan.
Bendahara perlu menghitung total biaya, termasuk kemasan khusus, pengiriman, dan cadangan. Harga katalog adalah harga mulai yang perlu dikonfirmasi ulang.

## Bagaimana Menyiapkan Desain Logo dan Mockup?
Desain logo souvenir kampus disiapkan dengan file berkualitas, warna identitas jelas, ukuran proporsional, dan persetujuan mockup tertulis.
Panitia perlu memastikan logo organisasi dan universitas digunakan sesuai ketentuan. Nama acara, tanggal, dan tema dapat ditambahkan secara proporsional.
Desain yang terlalu ramai dapat membuat tote bag, agenda, dan tumbler sulit dipakai setelah acara. Desain bersih lebih fleksibel dan terlihat profesional.
Mockup membantu panitia melihat posisi logo sebelum produksi. Persetujuan mockup sebaiknya dilakukan oleh ketua panitia atau penanggung jawab resmi.
Perubahan desain setelah produksi dimulai dapat memengaruhi jadwal dan biaya. Desain final perlu dikunci sebelum vendor memulai pengerjaan.

## Bagaimana Menghitung Deadline Produksi Souvenir Kampus?
Deadline produksi souvenir kampus dihitung mundur dari tanggal acara, dikurangi persetujuan desain, produksi, pemeriksaan kualitas, dan distribusi.
Waktu produksi katalog berkisar 4 sampai 14 hari kerja. Lanyard tercantum 4-7 hari kerja, tumbler 5-8 hari kerja, tote bag dan seminar kit ekonomis 7-10 hari kerja, agenda 7-12 hari kerja, dan seminar kit eksklusif 10-14 hari kerja.
Panitia juga perlu memperhitungkan proposal, pencairan dana, dan pembayaran. Administrasi kampus dapat membutuhkan waktu lebih lama daripada perkiraan panitia.
Konsultasi awal sebaiknya dilakukan sebelum jumlah peserta final. Panitia menyampaikan kisaran jumlah dan budget agar pilihan produk dapat disiapkan.

## Bagaimana Mengatur Pembayaran dan Administrasi Panitia?
Pembayaran souvenir kampus diatur dengan penawaran tertulis, bukti pembayaran, dan catatan spesifikasi untuk laporan pertanggungjawaban kegiatan.
Bendahara perlu menyimpan penawaran, invoice atau nota, bukti transfer, dan persetujuan desain. Dokumen tersebut membantu audit internal organisasi dan laporan kepada kampus.
Ketentuan uang muka, pelunasan, pengiriman, dan perubahan jumlah peserta perlu ditanyakan sejak awal. Kesepakatan tertulis melindungi panitia dan vendor.
Panitia juga perlu menentukan satu penanggung jawab komunikasi dengan vendor. Komunikasi yang terpusat mengurangi instruksi ganda dan perubahan desain yang tidak tercatat.

## Bagaimana Mengatur Distribusi Souvenir pada Hari Acara?
Distribusi souvenir kampus diatur berdasarkan daftar peserta, kelompok, atau sesi registrasi agar pembagian cepat dan jumlah tercatat rapi.
Panitia dapat menyiapkan paket souvenir sebelum acara dan memberi label berdasarkan kelompok. Meja distribusi perlu dipisahkan dari meja registrasi jika jumlah peserta besar.
Souvenir pembicara, juri, dan tamu penting sebaiknya disiapkan terpisah. Pemisahan tersebut mencegah paket apresiasi tertukar dengan souvenir peserta umum.
Cadangan perlu disimpan oleh divisi perlengkapan. Cadangan digunakan untuk peserta tambahan, tamu, atau produk yang ditemukan cacat saat pemeriksaan.

## Pertanyaan Apa yang Harus Diajukan kepada Vendor?
Pertanyaan kepada vendor souvenir kampus meliputi harga final, MOQ, spesifikasi bahan, teknik custom, waktu produksi, kemasan, pengiriman, dan pembayaran.
Panitia juga perlu menanyakan apakah harga sudah termasuk custom logo dan kemasan. Perbedaan fasilitas termasuk dapat mengubah total budget acara.
Contoh produk atau foto hasil produksi dapat membantu menilai kualitas. Jika jumlah pesanan besar, panitia dapat menanyakan kemungkinan melihat sampel.
Ketentuan perubahan jumlah peserta dan desain juga penting. Acara kampus sering mengalami perubahan daftar peserta mendekati hari kegiatan.

## Bagaimana Cara Pesan Souvenir Kampus via WhatsApp?
Cara pesan souvenir kampus via WhatsApp adalah mengirim jenis acara, jumlah penerima, budget per orang, tanggal acara, dan produk yang diminati.
Contoh pesan panitia adalah sebagai berikut.
> Halo admin KarsaKit, kami dari [nama organisasi atau kampus] berencana memesan souvenir untuk acara [jenis acara] pada [tanggal]. Jumlah penerima [jumlah] orang dengan budget sekitar [budget] per orang. Kami tertarik dengan [nama produk]. Mohon info harga final, MOQ, waktu produksi, custom logo, kemasan, dan ketentuan pemesanan. Terima kasih.
Panduan umum tersedia pada artikel souvenir custom untuk acara kampus. Perhitungan hemat dibahas pada souvenir acara kampus budget mahasiswa, sedangkan kebutuhan mahasiswa baru dibahas pada souvenir ospek mahasiswa baru.

## Kesimpulan
Checklist panitia souvenir kampus membantu mahasiswa mengelola budget, desain, MOQ, deadline, pembayaran, dan distribusi secara rapi. Persiapan yang jelas mengurangi risiko salah pesan dan acara kekurangan souvenir.
Setelah checklist siap, minta penawaran tertulis melalui WhatsApp resmi KarsaKit (+62 895-6372-80400) dan periksa semua ketentuan sebelum produksi dimulai.`,
    published_at: '2026-12-19',
    read_time: '9 mnt baca',
    image: '/assets/img/kit-agenda.webp',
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
    (a, b) => b.published_at.localeCompare(a.published_at) || a.id - b.id
  );
}
