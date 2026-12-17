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
    title: 'Souvenir Custom untuk Perusahaan di Malang Pilihannya',
    slug: 'souvenir-custom-untuk-perusahaan-di-malang',
    category: 'Souvenir Perusahaan',
    article_type: 'Artikel Pilar',
    author: 'Tim KarsaKit',
    excerpt:
      'Souvenir custom untuk perusahaan di Malang mulai Rp14.500 per pcs. Bandingkan seminar kit, tumbler, agenda, hampers, dan MOQ, lalu pesan via WhatsApp.',
    image_caption: 'Pilihan souvenir custom untuk perusahaan di Malang berupa seminar kit tumbler dan agenda berlogo',
    secondary_image: '/assets/img/kit-vip.webp',
    secondary_caption: 'Corporate gift dan hampers souvenir custom perusahaan di Malang untuk klien dan karyawan',
    content: `Souvenir custom untuk perusahaan di Malang adalah merchandise berlogo untuk karyawan, klien, dan peserta acara, dengan pilihan mulai lanyard sampai corporate gift premium.

## Ringkasan Inti
- Katalog KarsaKit yang diakses 16 Desember 2026 menampilkan 10 produk dengan harga mulai Rp14.500 sampai Rp285.000 per pcs atau paket.
- MOQ produk berkisar dari 25 pcs untuk Employee Welcome Kit sampai 100 pcs untuk beberapa item ekonomis.
- Waktu produksi tercantum 4-14 hari kerja, tergantung jenis produk, jumlah pesanan, dan kompleksitas custom.
- Souvenir yang baik dipilih berdasarkan penerima, tujuan acara, fungsi produk, budget, dan waktu yang tersedia.
- Pemesanan via WhatsApp sebaiknya mencantumkan produk, jumlah, kebutuhan logo, tanggal acara, dan kisaran budget.

## Mengapa Perusahaan Membutuhkan Souvenir Custom?
Perusahaan membutuhkan souvenir custom karena merchandise berlogo membantu memperkuat identitas brand, mengapresiasi penerima, dan membuat acara perusahaan lebih mudah diingat.
Souvenir perusahaan bukan sekadar barang pembagian. Produk yang dipakai setiap hari dapat membuat logo perusahaan terlihat berulang kali oleh karyawan, klien, dan peserta acara.
Tumbler yang dipakai di meja kerja, agenda yang dibawa ke rapat, atau tote bag yang digunakan untuk membawa dokumen memberi eksposur yang lebih lama daripada brosur sekali baca.
Souvenir juga memiliki fungsi relasi. Corporate gift untuk klien menunjukkan perhatian perusahaan, welcome kit membantu karyawan baru merasa diterima, dan seminar kit membuat peserta acara merasa disiapkan dengan baik.
Nilai tersebut hanya tercapai jika produk relevan dengan penerima. Souvenir yang tidak berguna, kualitasnya buruk, atau desain logonya terlalu memaksa dapat berakhir tidak dipakai.
Malang memiliki ekosistem usaha dan ekonomi kreatif yang aktif. Pemerintah Kota Malang secara rutin menampilkan pelaku UMKM lokal melalui kanal UMKM Pemerintah Kota Malang.
Bagi perusahaan di Malang, memesan souvenir dari vendor lokal juga memudahkan komunikasi, pemeriksaan contoh produk, dan koordinasi pengiriman untuk acara yang waktunya dekat.

## Pilihan Souvenir Custom Apa Saja untuk Perusahaan di Malang?
Pilihan souvenir custom perusahaan di Malang meliputi seminar kit, tumbler, lanyard, agenda, tote bag, pulpen, welcome kit, hampers, dan corporate gift premium.
Berikut produk yang tercantum pada halaman Produk KarsaKit saat diakses 16 Desember 2026. Harga adalah harga mulai, sehingga harga final dapat berubah mengikuti spesifikasi, jumlah, teknik custom, dan kebutuhan kemasan.

| Produk | Harga Mulai | MOQ | Produksi |
| --- | --- | --- | --- |
| Lanyard Tisu Printing 2 Sisi dan Card Holder | Rp14.500 | 100 pcs | 4-7 hari kerja |
| Pulpen Promosi Metal Grafir dan Kalender Meja 2026 | Rp19.500 | 100 pcs | 5-9 hari kerja |
| Buku Agenda Kulit Custom dan Spiral Notebook A5 | Rp38.000 | 50 pcs | 7-12 hari kerja |
| Tote Bag Kanvas Marsoto dan Pouch Diklat Custom | Rp39.000 | 50 pcs | 7-10 hari kerja |
| Paket Seminar Kit Ekonomis Diklat dan Campus | Rp45.000 | 100 paket | 7-10 hari kerja |
| Tumbler Stainless SUS304 Vacuum Flask Custom | Rp68.000 | 50 pcs | 5-8 hari kerja |
| Paket Seminar Kit Eksklusif | Rp145.000 | 50 paket | 10-14 hari kerja |
| Custom Hampers dan Corporate Gift Box | Rp195.000 | 30 paket | 10-14 hari kerja |
| Employee Welcome Kit dan Onboarding Box | Rp215.000 | 25 paket | 10-14 hari kerja |
| Executive VIP Corporate Gift Set Hardbox | Rp285.000 | 30 paket | 10-14 hari kerja |

Rentang harga Rp14.500 sampai Rp285.000 menunjukkan bahwa souvenir perusahaan dapat disesuaikan dengan banyak tingkat budget. Perusahaan tidak harus memilih produk termahal untuk terlihat profesional.
Produk sederhana dengan desain rapi, bahan layak, dan fungsi jelas sering memberi kesan lebih baik daripada paket mahal yang isinya tidak relevan.

## Souvenir Apa yang Cocok untuk Seminar dan Diklat?
Souvenir seminar dan diklat yang cocok adalah seminar kit berisi tas, agenda, pulpen, dan tumbler karena peserta dapat langsung menggunakannya selama acara.
Paket Seminar Kit Ekonomis tercantum mulai Rp45.000 dengan MOQ 100 paket dan produksi 7-10 hari kerja.
Paket Seminar Kit Eksklusif tercantum mulai Rp145.000 dengan MOQ 50 paket dan produksi 10-14 hari kerja, berisi tas, agenda, pulpen, dan tumbler.
Panitia perlu membandingkan isi paket, bahan tas, ukuran agenda, dan teknik cetak logo sebelum memutuskan.
Untuk acara dengan peserta besar dan budget terbatas, item tunggal seperti lanyard, pulpen, tote bag, atau agenda dapat lebih efisien. Untuk acara resmi dengan tamu penting, paket eksklusif memberi kesan lebih lengkap dan terkurasi.

## Souvenir Apa yang Cocok untuk Karyawan Baru?
Souvenir karyawan baru yang cocok adalah employee welcome kit karena produk di dalamnya membantu proses onboarding dan membangun rasa memiliki terhadap perusahaan.
Employee Welcome Kit dan Onboarding Box tercantum mulai Rp215.000 dengan MOQ 25 paket dan produksi 10-14 hari kerja. MOQ yang relatif kecil membuat produk ini relevan untuk perusahaan yang merekrut karyawan secara bertahap.
Isi welcome kit sebaiknya dipilih berdasarkan kebutuhan kerja nyata, bukan hanya tampilan kotak.
Perusahaan dapat mempertimbangkan tumbler, agenda, lanyard, tote bag, dan kartu ucapan sebagai kombinasi yang fungsional. Desain logo perlu terlihat profesional tanpa membuat produk terasa seperti papan iklan berjalan.
Karyawan akan lebih senang memakai produk yang nyaman dan tidak berlebihan.

## Souvenir Apa yang Cocok untuk Klien dan Mitra?
Souvenir klien dan mitra yang cocok adalah corporate gift, hampers, tumbler premium, atau agenda berkualitas karena produk tersebut menunjukkan apresiasi dan citra perusahaan.
Executive VIP Corporate Gift Set Hardbox tercantum mulai Rp285.000 dengan MOQ 30 paket. Custom Hampers dan Corporate Gift Box tercantum mulai Rp195.000 dengan MOQ 30 paket.
Keduanya membutuhkan produksi 10-14 hari kerja, sehingga perusahaan perlu memesan lebih awal untuk acara akhir tahun, hari raya, atau kunjungan mitra penting.
Untuk klien, kualitas kemasan sama pentingnya dengan isi. Kotak yang rapi, kartu ucapan yang personal, dan logo yang tidak terlalu dominan memberi kesan elegan.
Perusahaan juga perlu memperhatikan pantangan penerima, masa simpan isi hampers, dan keamanan pengiriman.

## Bagaimana Cara Memilih Souvenir Sesuai Budget Perusahaan?
Cara memilih souvenir perusahaan sesuai budget adalah menentukan penerima, jumlah kebutuhan, fungsi produk, MOQ, waktu produksi, lalu membandingkan total biaya pemesanan.
Gunakan urutan keputusan berikut agar pilihan souvenir tidak hanya berdasarkan selera panitia.
1. Tentukan penerima utama, misalnya peserta seminar, karyawan baru, klien, atau mitra instansi.
2. Tentukan tujuan souvenir, misalnya branding, apresiasi, perlengkapan acara, atau hadiah relasi.
3. Hitung jumlah kebutuhan realistis dan tambahkan cadangan untuk tamu atau kerusakan.
4. Periksa MOQ setiap produk agar jumlah pesanan tidak berada di bawah batas minimum.
5. Hitung waktu produksi dan pengiriman dari tanggal pemesanan sampai tanggal acara.
6. Bandingkan total biaya, termasuk custom logo, kemasan, dan pengiriman.
7. Minta penawaran tertulis melalui WhatsApp sebelum menyetujui desain dan pembayaran.
Sebagai contoh, 100 lanyard dengan harga mulai Rp14.500 memiliki estimasi dasar Rp1.450.000. Seratus tumbler dengan harga mulai Rp68.000 memiliki estimasi dasar Rp6.800.000.
Selisih tersebut wajar karena fungsi, bahan, dan kesan produknya berbeda. Rincian perhitungan dibahas pada artikel harga souvenir custom perusahaan.

## Kesalahan Apa yang Sering Terjadi saat Memesan Souvenir Perusahaan?
Kesalahan pemesanan souvenir perusahaan yang sering terjadi adalah memesan terlalu dekat dengan acara, mengabaikan MOQ, dan tidak memeriksa contoh desain sebelum produksi.
Waktu produksi tercantum 4-14 hari kerja, tergantung produk. Pesanan yang baru diajukan beberapa hari sebelum acara berisiko tidak selesai tepat waktu, terutama jika desain logo belum siap atau jumlah pesanan besar.
Panitia sebaiknya memulai proses pemesanan setelah jumlah peserta dan budget dasar diketahui.
Kesalahan lain adalah memilih produk hanya karena terlihat menarik di katalog. Panitia perlu memeriksa ukuran, bahan, warna, teknik cetak, dan posisi logo.
Desain yang terlalu kecil dapat sulit dibaca, sedangkan logo yang terlalu besar dapat membuat produk terasa kurang elegan. Contoh desain atau mockup perlu disetujui sebelum produksi massal.
Perusahaan juga perlu memastikan ejaan nama, logo, warna brand, dan informasi acara sudah benar. Kesalahan kecil pada desain akan berulang pada seluruh pcs yang diproduksi.
Pemeriksaan akhir oleh dua orang dari tim panitia dapat mengurangi risiko tersebut.

## Bagaimana Cara Pesan Souvenir Custom Perusahaan via WhatsApp?
Cara pesan souvenir custom perusahaan via WhatsApp adalah mengirim produk pilihan, jumlah kebutuhan, kebutuhan logo, tanggal acara, dan kisaran budget untuk meminta penawaran.
Contoh pesan yang dapat digunakan panitia adalah sebagai berikut.
> Halo admin KarsaKit, kami dari [nama perusahaan] berencana memesan souvenir custom untuk [seminar, karyawan baru, klien, atau acara lain] pada [tanggal acara]. Produk yang diminati adalah [nama produk] sebanyak [jumlah] pcs atau paket. Logo perusahaan akan kami kirim setelah penawaran awal. Mohon info harga final, MOQ, waktu produksi, pilihan custom, kemasan, dan ketentuan pemesanan. Terima kasih.
Setelah menerima penawaran, periksa nama produk, spesifikasi, jumlah, harga per pcs, biaya custom, kemasan, ongkos kirim, waktu produksi, uang muka, pelunasan, dan ketentuan revisi desain.
Simpan bukti percakapan dan pembayaran untuk administrasi perusahaan.
Untuk ide berdasarkan penerima, baca artikel ide souvenir perusahaan untuk karyawan dan klien. Untuk persiapan pemesanan, baca checklist pemesanan souvenir custom perusahaan.

## Kesimpulan
Souvenir custom untuk perusahaan di Malang tersedia dalam pilihan lanyard, pulpen, agenda, tote bag, seminar kit, tumbler, welcome kit, hampers, dan corporate gift premium.
Harga mulai Rp14.500 sampai Rp285.000 dengan MOQ 25-100 dan waktu produksi 4-14 hari kerja berdasarkan katalog 16 Desember 2026.
Perusahaan dapat memilih produk berdasarkan penerima, fungsi, budget, dan waktu acara. Setelah pilihan mengerucut, minta penawaran tertulis melalui WhatsApp resmi KarsaKit dan setujui contoh desain sebelum produksi dimulai.`,
    published_at: '2026-12-17',
    read_time: '10 mnt baca',
    image: '/assets/img/kit-eksklusif.webp',
  },
  {
    id: 8,
    title: 'Harga Souvenir Custom Perusahaan Mulai Rp14500',
    slug: 'harga-souvenir-custom-perusahaan',
    category: 'Panduan Harga',
    article_type: 'Artikel Cluster',
    author: 'Tim KarsaKit',
    excerpt:
      'Harga souvenir custom perusahaan mulai Rp14.500 per pcs. Bandingkan lanyard, tumbler, seminar kit, welcome kit, hampers, MOQ, dan hitung budget totalnya.',
    image_caption: 'Panitia membandingkan harga souvenir custom perusahaan berdasarkan produk dan MOQ',
    secondary_image: '/assets/img/hero-seminarkit.webp',
    secondary_caption: 'HRD menghitung budget harga souvenir custom perusahaan untuk acara kantor di Malang',
    content: `Harga souvenir custom perusahaan mulai Rp14.500 per pcs untuk lanyard dan mencapai Rp285.000 per paket untuk executive corporate gift set.

## Ringkasan Inti
- Katalog KarsaKit pada 16 Desember 2026 menampilkan 10 produk dengan harga mulai Rp14.500 sampai Rp285.000.
- MOQ berkisar dari 25 paket untuk welcome kit sampai 100 pcs untuk lanyard, pulpen, dan seminar kit ekonomis.
- Estimasi dasar dihitung dari harga mulai dikalikan jumlah kebutuhan, sebelum kemasan dan pengiriman.
- Harga final dipengaruhi bahan, ukuran, teknik custom, jumlah warna, kemasan, dan jumlah pesanan.
- Penawaran tertulis melalui WhatsApp diperlukan untuk memastikan harga, waktu produksi, dan ketentuan pemesanan.

## Berapa Harga Souvenir Custom Perusahaan per Pcs?
Harga souvenir custom perusahaan berkisar Rp14.500 sampai Rp285.000 per pcs atau paket, tergantung produk, bahan, MOQ, dan tingkat custom.
Berikut harga mulai yang tercantum pada halaman Produk KarsaKit saat diakses 16 Desember 2026.

| Produk | Harga Mulai | MOQ | Produksi |
| --- | --- | --- | --- |
| Lanyard Tisu Printing 2 Sisi dan Card Holder | Rp14.500 | 100 pcs | 4-7 hari kerja |
| Pulpen Promosi Metal Grafir dan Kalender Meja 2026 | Rp19.500 | 100 pcs | 5-9 hari kerja |
| Buku Agenda Kulit Custom dan Spiral Notebook A5 | Rp38.000 | 50 pcs | 7-12 hari kerja |
| Tote Bag Kanvas Marsoto dan Pouch Diklat Custom | Rp39.000 | 50 pcs | 7-10 hari kerja |
| Paket Seminar Kit Ekonomis | Rp45.000 | 100 paket | 7-10 hari kerja |
| Tumbler Stainless SUS304 Custom | Rp68.000 | 50 pcs | 5-8 hari kerja |
| Paket Seminar Kit Eksklusif | Rp145.000 | 50 paket | 10-14 hari kerja |
| Custom Hampers dan Corporate Gift Box | Rp195.000 | 30 paket | 10-14 hari kerja |
| Employee Welcome Kit | Rp215.000 | 25 paket | 10-14 hari kerja |
| Executive VIP Corporate Gift Set Hardbox | Rp285.000 | 30 paket | 10-14 hari kerja |

Harga mulai bukan harga final untuk semua spesifikasi. Produk yang sama dapat memiliki harga berbeda jika perusahaan meminta bahan lebih premium, ukuran lebih besar, teknik grafir khusus, kemasan hardbox, atau kartu ucapan personal.
Panitia perlu menyampaikan spesifikasi secara jelas saat meminta penawaran.

## Berapa Budget Souvenir untuk 100 Peserta Acara?
Budget dasar souvenir 100 peserta dihitung dari harga mulai per pcs dikalikan 100, lalu ditambah kemasan, pengiriman, dan cadangan kebutuhan.
Contoh estimasi dasar untuk 100 pcs atau paket adalah sebagai berikut.

| Produk | Perhitungan | Estimasi Dasar |
| --- | --- | --- |
| Lanyard dan Card Holder | Rp14.500 x 100 | Rp1.450.000 |
| Pulpen Promosi | Rp19.500 x 100 | Rp1.950.000 |
| Buku Agenda Custom | Rp38.000 x 100 | Rp3.800.000 |
| Tote Bag Kanvas | Rp39.000 x 100 | Rp3.900.000 |
| Seminar Kit Ekonomis | Rp45.000 x 100 | Rp4.500.000 |
| Tumbler Stainless | Rp68.000 x 100 | Rp6.800.000 |
| Seminar Kit Eksklusif | Rp145.000 x 100 | Rp14.500.000 |

Estimasi tersebut belum tentu merupakan total akhir. Perusahaan masih perlu memeriksa biaya desain, cetak logo, kemasan, pengiriman, dan pajak atau administrasi jika relevan.
Jumlah pesanan juga perlu diberi cadangan untuk tamu tambahan, produk cacat, atau kebutuhan dokumentasi.
Untuk welcome kit, hampers, dan corporate gift premium, jumlah kebutuhan biasanya lebih kecil tetapi nilai per paket lebih tinggi.
Contohnya, 30 Executive VIP Corporate Gift Set dengan harga mulai Rp285.000 memiliki estimasi dasar Rp8.550.000. Angka tersebut perlu dibandingkan dengan nilai relasi penerima, bukan hanya jumlah pcs yang diperoleh.

## Faktor Apa yang Memengaruhi Harga Souvenir Custom?
Faktor harga souvenir custom meliputi bahan, ukuran, jumlah pesanan, teknik cetak atau grafir, kompleksitas desain, kemasan, dan waktu produksi yang diminta.
Bahan adalah faktor utama. Tumbler stainless, agenda kulit, tote bag kanvas, dan hardbox premium memiliki biaya produksi berbeda dari produk berbahan ringan. Ukuran yang lebih besar juga membutuhkan bahan dan kemasan lebih banyak.
Jumlah pesanan memengaruhi efisiensi produksi. MOQ ditetapkan karena proses persiapan desain, cetak, dan finishing membutuhkan biaya awal.
Pesanan yang memenuhi MOQ biasanya lebih efisien per pcs dibandingkan pesanan sangat kecil dengan custom khusus.
Teknik custom juga berpengaruh. Cetak satu warna, printing full color, bordir, emboss, dan laser grafir memiliki proses berbeda.
Desain logo dengan banyak warna atau detail kecil mungkin membutuhkan penyesuaian agar hasil akhir tetap rapi.
Kemasan dapat mengubah kesan dan harga produk. Kemasan plastik sederhana cocok untuk pembagian massal, sedangkan box custom dan kartu ucapan lebih tepat untuk klien atau tamu penting.
Perusahaan perlu menentukan tingkat kemasan berdasarkan penerima, bukan hanya mengikuti tampilan katalog.

## Bagaimana Cara Menghemat Budget Souvenir Perusahaan?
Cara menghemat budget souvenir perusahaan adalah memilih produk fungsional, memenuhi MOQ, menyederhanakan desain, memesan lebih awal, dan menghindari fitur yang tidak dibutuhkan penerima.
Produk fungsional memberi nilai lebih baik daripada produk murah yang tidak dipakai.
Lanyard cocok untuk peserta event, agenda cocok untuk seminar, tumbler cocok untuk karyawan dan klien, sedangkan tote bag cocok untuk membawa materi acara. Pilihan yang tepat mengurangi pemborosan.
Desain logo yang sederhana juga membantu produksi. Logo satu atau dua warna dengan ukuran proporsional lebih mudah diterapkan pada berbagai produk.
Perusahaan tetap dapat menjaga identitas brand melalui warna, tipografi, dan kemasan yang konsisten.
Pemesanan lebih awal memberi ruang untuk membandingkan penawaran dan memperbaiki desain. Pesanan mendadak dapat membatasi pilihan produk karena waktu produksi tercantum 4-14 hari kerja.
Panitia yang memesan lebih awal juga memiliki waktu untuk memeriksa contoh desain sebelum produksi massal.

## Biaya Apa yang Perlu Ditanyakan Sebelum Membayar?
Sebelum membayar, perusahaan perlu menanyakan harga final, biaya custom, kemasan, pengiriman, waktu produksi, revisi desain, uang muka, dan pelunasan.
Pertanyaan berikut dapat dikirim melalui WhatsApp agar jawaban vendor tercatat rapi.
- Berapa harga final per pcs untuk jumlah dan spesifikasi yang kami butuhkan?
- Apakah harga sudah termasuk custom logo dan kemasan?
- Berapa MOQ dan apakah jumlah pesanan kami memenuhi syarat?
- Berapa lama waktu produksi dan pengiriman ke lokasi perusahaan?
- Apakah kami menerima contoh desain atau mockup sebelum produksi?
- Bagaimana ketentuan revisi desain dan produk cacat?
- Berapa uang muka dan kapan pelunasan dilakukan?
- Dokumen administrasi apa yang disediakan untuk perusahaan?
Pertanyaan tersebut membantu panitia membandingkan vendor secara setara. Harga per pcs yang terlihat rendah dapat menjadi lebih tinggi jika kemasan dan pengiriman belum termasuk.
Sebaliknya, harga yang sedikit lebih tinggi dapat lebih efisien jika spesifikasi dan layanannya lebih lengkap.

## Apakah Harga Souvenir Custom Bisa Berubah?
Harga souvenir custom dapat berubah mengikuti spesifikasi produk, jumlah pesanan, teknik custom, kemasan, pengiriman, dan kebijakan vendor saat pemesanan dilakukan.
Artikel ini menggunakan harga mulai yang tercantum pada 16 Desember 2026 sebagai referensi perencanaan. Kepastian harga hanya diperoleh setelah vendor menerima detail produk, jumlah, desain, dan tanggal kebutuhan.
Jika perusahaan membutuhkan harga untuk proposal jauh hari, mintalah masa berlaku penawaran secara tertulis.
Untuk pilihan produk berdasarkan penerima, baca panduan souvenir custom untuk perusahaan di Malang. Untuk ide isi paket, baca ide souvenir perusahaan untuk karyawan dan klien.
Untuk persiapan pemesanan, baca checklist pemesanan souvenir custom perusahaan.

## Kesimpulan
Harga souvenir custom perusahaan mulai dari Rp14.500 per pcs dan naik sesuai bahan, fungsi, kemasan, serta tingkat custom.
Perusahaan dapat menyusun budget dengan menghitung estimasi dasar, menambahkan biaya pendukung, lalu meminta penawaran tertulis melalui WhatsApp resmi KarsaKit. Cara tersebut membantu panitia memilih souvenir yang berkesan tanpa melampaui anggaran.`,
    published_at: '2026-12-17',
    read_time: '8 mnt baca',
    image: '/assets/img/kit-tumbler.webp',
  },
  {
    id: 9,
    title: 'Ide Souvenir Perusahaan untuk Karyawan dan Klien',
    slug: 'ide-souvenir-perusahaan-untuk-karyawan',
    category: 'Ide Corporate Gift',
    article_type: 'Artikel Cluster',
    author: 'Tim KarsaKit',
    excerpt:
      'Ide souvenir perusahaan untuk karyawan dan klien, dari welcome kit, tumbler, agenda, seminar kit, sampai hampers premium yang benar-benar dipakai penerima.',
    image_caption: 'Ide souvenir perusahaan untuk karyawan berupa welcome kit tumbler dan agenda berlogo',
    secondary_image: '/assets/img/kit-hampers.webp',
    secondary_caption: 'Souvenir perusahaan untuk klien berupa corporate gift box dan hampers premium',
    content: `Ide souvenir perusahaan untuk karyawan yang efektif adalah welcome kit, tumbler, agenda, tote bag, dan seminar kit yang relevan dengan aktivitas penerima.

## Ringkasan Inti
- Souvenir karyawan sebaiknya fungsional, nyaman dipakai, dan tidak membuat logo perusahaan terasa berlebihan.
- Employee Welcome Kit tercantum mulai Rp215.000 dengan MOQ 25 paket untuk karyawan baru.
- Tumbler, agenda, tote bag, lanyard, dan pulpen cocok untuk kebutuhan kerja dan acara perusahaan.
- Corporate gift dan hampers premium lebih tepat untuk klien, mitra, dan tamu penting.
- Pilihan souvenir perlu disesuaikan dengan penerima, momen pemberian, budget, MOQ, dan waktu produksi.

## Mengapa Souvenir Perusahaan Harus Benar-Benar Dipakai?
Souvenir perusahaan harus benar-benar dipakai karena produk yang digunakan berulang memberi kesan positif dan membuat identitas perusahaan lebih mudah diingat penerima.
Souvenir yang hanya dibagikan lalu disimpan tidak memberi nilai relasi yang maksimal.
Sebaliknya, tumbler yang dipakai di meja kerja, agenda yang dibawa ke rapat, atau tote bag yang digunakan untuk membawa dokumen akan terlihat dalam aktivitas sehari-hari.
Produk tersebut menjadi pengingat brand yang alami, bukan iklan yang memaksa.
Kunci souvenir yang dipakai adalah relevansi. Karyawan membutuhkan produk yang mendukung pekerjaan, peserta seminar membutuhkan perlengkapan acara, dan klien menghargai hadiah yang berkualitas serta personal.
Panitia perlu memulai dari kebutuhan penerima, bukan dari produk yang sedang tren.
Desain juga menentukan apakah produk akan dipakai. Logo yang terlalu besar, warna yang terlalu mencolok, atau tulisan promosi yang berlebihan dapat membuat penerima enggan membawa produk ke luar kantor.
Desain yang bersih dan proporsional memberi kesan profesional.

## Ide Souvenir Apa yang Cocok untuk Karyawan Baru?
Ide souvenir karyawan baru yang cocok adalah employee welcome kit berisi perlengkapan kerja fungsional dan kartu ucapan selamat bergabung.
Employee Welcome Kit dan Onboarding Box pada katalog KarsaKit tercantum mulai Rp215.000 dengan MOQ 25 paket dan produksi 10-14 hari kerja. MOQ tersebut relevan untuk perusahaan yang merekrut karyawan secara bertahap.
Welcome kit dapat disiapkan sebagai stok onboarding agar karyawan baru menerima pengalaman yang konsisten.
Isi welcome kit sebaiknya dipilih berdasarkan kebutuhan kerja.
Tumbler membantu karyawan membawa minuman, agenda membantu mencatat orientasi, lanyard membantu identitas kerja, dan tote bag membantu membawa dokumen atau perlengkapan laptop.
Kartu ucapan dari pimpinan atau tim HRD memberi sentuhan personal yang tidak dapat digantikan produk mahal.
Perusahaan juga dapat menambahkan panduan budaya kerja, daftar kontak penting, atau pesan selamat datang. Isi tersebut membuat welcome kit bukan hanya hadiah, tetapi juga alat bantu adaptasi.
Karyawan baru akan merasa lebih siap dan dihargai sejak hari pertama.

## Ide Souvenir Apa yang Cocok untuk Karyawan Lama?
Ide souvenir karyawan lama yang cocok adalah tumbler, agenda, tote bag, dan paket apresiasi yang mendukung aktivitas kerja serta menunjukkan penghargaan perusahaan.
Tumbler Stainless SUS304 Custom tercantum mulai Rp68.000 dengan MOQ 50 pcs dan produksi 5-8 hari kerja. Produk ini cocok untuk apresiasi karyawan, anniversary perusahaan, atau kampanye gaya hidup sehat.
Desain nama karyawan atau pesan singkat dapat membuat tumbler terasa lebih personal, selama perusahaan memastikan ejaan nama benar.
Buku Agenda Kulit Custom dan Spiral Notebook A5 tercantum mulai Rp38.000 dengan MOQ 50 pcs dan produksi 7-12 hari kerja. Agenda cocok untuk karyawan yang sering rapat, mencatat target, atau mengikuti pelatihan.
Tote Bag Kanvas Marsoto tercantum mulai Rp39.000 dengan MOQ 50 pcs dan cocok untuk membawa dokumen, perlengkapan kerja, atau kebutuhan harian.
Untuk momen apresiasi yang lebih besar, perusahaan dapat menggabungkan beberapa produk dalam satu paket. Kombinasi tumbler, agenda, dan kartu ucapan memberi kesan lengkap tanpa harus memilih produk yang tidak relevan.

## Ide Souvenir Apa yang Cocok untuk Klien dan Mitra?
Ide souvenir klien dan mitra yang cocok adalah corporate gift premium, hampers, tumbler berkualitas, dan agenda elegan dengan kemasan rapi.
Executive VIP Corporate Gift Set Hardbox tercantum mulai Rp285.000 dengan MOQ 30 paket dan produksi 10-14 hari kerja. Custom Hampers dan Corporate Gift Box tercantum mulai Rp195.000 dengan MOQ 30 paket dan produksi 10-14 hari kerja.
Kedua pilihan tersebut tepat untuk klien penting, mitra bisnis, tamu instansi, dan momen akhir tahun.
Untuk klien, kualitas kemasan sangat memengaruhi kesan pertama. Kotak yang kokoh, susunan isi yang rapi, dan kartu ucapan yang personal menunjukkan perhatian perusahaan.
Logo sebaiknya tampil elegan dan tidak mendominasi seluruh permukaan produk.
Perusahaan juga perlu memperhatikan preferensi dan pantangan penerima. Isi hampers makanan perlu diperiksa masa simpan dan keamanannya selama pengiriman.
Jika penerima berasal dari instansi dengan aturan hadiah tertentu, perusahaan perlu memastikan souvenir yang diberikan sesuai dengan kebijakan yang berlaku.

## Ide Souvenir Apa yang Cocok untuk Peserta Seminar dan Event?
Ide souvenir peserta seminar yang cocok adalah seminar kit, lanyard, pulpen, agenda, dan tote bag yang dapat langsung digunakan selama acara berlangsung.
Paket Seminar Kit Ekonomis tercantum mulai Rp45.000 dengan MOQ 100 paket dan produksi 7-10 hari kerja.
Paket Seminar Kit Eksklusif tercantum mulai Rp145.000 dengan MOQ 50 paket dan produksi 10-14 hari kerja, berisi tas, agenda, pulpen, dan tumbler. Panitia dapat memilih berdasarkan skala acara, profil peserta, dan budget.
Lanyard Tisu Printing 2 Sisi dan Card Holder tercantum mulai Rp14.500 dengan MOQ 100 pcs dan produksi 4-7 hari kerja. Produk ini cocok untuk identitas peserta, panitia, dan tamu event.
Pulpen Promosi Metal Grafir tercantum mulai Rp19.500 dengan MOQ 100 pcs dan cocok sebagai pelengkap seminar kit atau souvenir pembagian massal.
Souvenir event yang baik membantu peserta mengikuti acara. Tas membawa materi, agenda mencatat sesi, pulpen digunakan untuk menulis, dan lanyard memudahkan identifikasi.
Produk yang mendukung jalannya acara akan terasa lebih bermanfaat daripada souvenir yang hanya menjadi pajangan.

## Bagaimana Cara Memilih Ide Souvenir yang Tepat?
Cara memilih ide souvenir perusahaan yang tepat adalah menentukan penerima, momen pemberian, fungsi produk, budget, MOQ, dan waktu produksi sebelum memesan.
Gunakan pertanyaan berikut untuk menyaring pilihan.
- Siapa penerima souvenir dan apa aktivitas utama penerima?
- Apakah souvenir diberikan untuk onboarding, apresiasi, seminar, promosi, atau relasi klien?
- Produk apa yang paling mungkin dipakai setelah acara selesai?
- Berapa jumlah kebutuhan dan apakah memenuhi MOQ produk?
- Berapa budget per penerima dan total budget perusahaan?
- Berapa lama waktu produksi dan pengiriman yang tersedia?
- Apakah desain logo cukup elegan untuk dipakai di luar kantor?
Pertanyaan tersebut membantu panitia menghindari pilihan yang hanya berdasarkan harga atau tampilan katalog. Souvenir yang tepat adalah souvenir yang sesuai dengan penerima dan momen pemberian.
Untuk perbandingan produk dan harga, baca panduan souvenir custom untuk perusahaan di Malang dan harga souvenir custom perusahaan. Untuk persiapan pemesanan, baca checklist pemesanan souvenir custom perusahaan.

## Kesalahan Apa yang Membuat Souvenir Tidak Dipakai?
Souvenir tidak dipakai apabila produk tidak relevan, kualitasnya buruk, desain logonya berlebihan, atau penerima sudah memiliki terlalu banyak produk serupa.
Panitia perlu menghindari produk yang hanya terlihat menarik tetapi tidak memiliki fungsi jelas. Kualitas bahan dan hasil custom juga harus diperiksa karena souvenir yang cepat rusak memberi kesan buruk terhadap perusahaan.
Contoh desain dan spesifikasi produk perlu disetujui sebelum produksi massal.
Desain logo yang berlebihan adalah kesalahan lain. Penerima mungkin senang menerima produk, tetapi enggan memakainya di tempat umum jika desainnya terasa seperti iklan besar.
Logo yang proporsional, warna yang selaras, dan pesan singkat yang relevan akan lebih mudah diterima.
Perusahaan juga perlu memperhatikan variasi penerima. Karyawan, klien, dan peserta seminar memiliki kebutuhan berbeda.
Satu produk untuk semua penerima dapat efisien, tetapi paket yang disesuaikan dengan segmen penerima biasanya memberi kesan lebih personal.

## Kesimpulan
Ide souvenir perusahaan untuk karyawan dan klien sebaiknya dimulai dari fungsi produk dan momen pemberian.
Welcome kit cocok untuk karyawan baru, tumbler dan agenda cocok untuk karyawan lama, corporate gift dan hampers cocok untuk klien, sedangkan seminar kit cocok untuk peserta acara.
Setelah ide mengerucut, periksa MOQ, waktu produksi, dan total budget. Minta penawaran tertulis melalui WhatsApp resmi KarsaKit agar spesifikasi, desain, dan jadwal pengiriman tercatat jelas.`,
    published_at: '2026-12-17',
    read_time: '8 mnt baca',
    image: '/assets/img/kit-welcome.webp',
  },
  {
    id: 10,
    title: 'Checklist Pemesanan Souvenir Custom Perusahaan',
    slug: 'checklist-pemesanan-souvenir-custom-perusahaan',
    category: 'Panduan Pemesanan',
    article_type: 'Artikel Cluster',
    author: 'Tim KarsaKit',
    excerpt:
      'Checklist pemesanan souvenir custom perusahaan untuk panitia. Periksa produk, MOQ, desain logo, budget, waktu produksi, pengiriman, dan pembayaran dengan rapi.',
    image_caption: 'Panitia memeriksa checklist pemesanan souvenir custom perusahaan sebelum produksi',
    secondary_image: '/assets/img/about-production.webp',
    secondary_caption: 'Pemeriksaan desain logo pada mockup souvenir custom perusahaan sebelum dicetak',
    content: `Checklist pemesanan souvenir custom perusahaan membantu panitia menyiapkan produk, jumlah, desain logo, budget, waktu produksi, pengiriman, dan pembayaran secara rapi.

## Ringkasan Inti
- Pemesanan souvenir perusahaan dimulai dari penerima, tujuan acara, produk, jumlah kebutuhan, dan tanggal penggunaan.
- MOQ katalog KarsaKit berkisar dari 25 sampai 100 pcs atau paket, tergantung jenis produk.
- Waktu produksi tercantum 4-14 hari kerja, sehingga panitia perlu memesan sebelum deadline acara terlalu dekat.
- Desain logo, ejaan nama, warna, ukuran cetak, dan mockup harus disetujui sebelum produksi massal.
- Penawaran tertulis perlu mencantumkan harga final, fasilitas custom, kemasan, pengiriman, uang muka, dan pelunasan.

## Mengapa Panitia Membutuhkan Checklist Pemesanan Souvenir?
Panitia membutuhkan checklist pemesanan souvenir karena kesalahan desain, jumlah, MOQ, dan jadwal produksi dapat memengaruhi seluruh pcs yang dipesan perusahaan.
Souvenir custom berbeda dari produk siap beli. Setelah logo dicetak atau digrafir, perubahan desain sulit dilakukan tanpa memproduksi ulang. Kesalahan ejaan, warna, atau posisi logo akan berulang pada seluruh pesanan.
Checklist membantu panitia memeriksa detail sebelum produksi dimulai.
Checklist juga membantu koordinasi antar bagian. HRD, marketing, keuangan, dan panitia acara dapat melihat kebutuhan yang sama, mulai dari budget sampai tanggal pengiriman.
Keputusan menjadi lebih cepat karena data penting sudah disiapkan sejak awal.

## Apa Checklist Sebelum Menghubungi Vendor Souvenir?
Checklist sebelum menghubungi vendor souvenir meliputi penerima, tujuan acara, produk pilihan, jumlah kebutuhan, tanggal penggunaan, budget, dan file logo perusahaan.
Siapkan informasi berikut sebelum meminta penawaran.
1. Nama perusahaan dan penanggung jawab pemesanan.
2. Tujuan souvenir, misalnya seminar, onboarding, apresiasi, atau hadiah klien.
3. Profil penerima dan jumlah kebutuhan realistis.
4. Produk yang diminati dan alternatif produk jika MOQ tidak terpenuhi.
5. Tanggal acara dan tanggal souvenir harus diterima.
6. Kisaran budget per pcs dan total budget perusahaan.
7. File logo perusahaan dalam format yang jelas.
8. Kebutuhan kemasan, kartu ucapan, dan pengiriman.
Informasi tersebut membantu vendor memberi rekomendasi yang relevan. Tanpa jumlah dan tanggal kebutuhan, vendor sulit memastikan harga, MOQ, dan waktu produksi. Tanpa file logo yang jelas, proses desain dapat tertunda.
Untuk memilih produk berdasarkan penerima, baca artikel ide souvenir perusahaan untuk karyawan dan klien. Untuk gambaran katalog, baca panduan souvenir custom untuk perusahaan di Malang.

## Bagaimana Cara Memeriksa MOQ dan Jumlah Pesanan?
Cara memeriksa MOQ souvenir perusahaan adalah membandingkan jumlah kebutuhan dengan batas minimum produk dan menambahkan cadangan untuk tamu atau kerusakan.
MOQ pada katalog KarsaKit yang diakses 16 Desember 2026 berkisar dari 25 sampai 100 pcs atau paket.
Employee Welcome Kit memiliki MOQ 25 paket, hampers dan corporate gift premium memiliki MOQ 30 paket, beberapa produk seperti tumbler dan agenda memiliki MOQ 50 pcs, sedangkan lanyard, pulpen, dan seminar kit ekonomis memiliki MOQ 100.
Panitia perlu menghitung jumlah kebutuhan berdasarkan daftar penerima yang realistis. Tambahkan cadangan secukupnya untuk tamu tambahan, pimpinan, dokumentasi, atau produk yang rusak.
Cadangan yang terlalu besar dapat membuang budget, sedangkan jumlah yang terlalu pas dapat membuat panitia kekurangan saat acara.
Jika jumlah kebutuhan berada di bawah MOQ, tanyakan alternatif produk dengan MOQ lebih kecil atau penyesuaian harga. Jangan memaksakan produk yang jumlahnya jauh melebihi kebutuhan hanya karena terlihat menarik di katalog.

## Bagaimana Cara Menghitung Waktu Produksi dan Pengiriman?
Cara menghitung waktu pemesanan souvenir adalah mundur dari tanggal acara, lalu mengurangi waktu pengiriman, produksi, persetujuan desain, dan buffer keterlambatan.
Waktu produksi tercantum pada katalog KarsaKit adalah 4-14 hari kerja.
Lanyard membutuhkan 4-7 hari kerja, tumbler 5-8 hari kerja, seminar kit ekonomis 7-10 hari kerja, sedangkan seminar kit eksklusif, welcome kit, hampers, dan corporate gift premium membutuhkan 10-14 hari kerja.
Panitia perlu menambahkan waktu untuk meminta penawaran, menyetujui desain, melakukan pembayaran awal, dan pengiriman ke lokasi perusahaan atau acara. Hari kerja juga perlu dibedakan dari hari kalender.
Pemesanan yang dilakukan menjelang akhir pekan atau hari libur dapat membutuhkan waktu kalender lebih panjang.
Buffer sangat penting untuk acara dengan tanggal tetap, seperti seminar, anniversary, dan kunjungan klien. Souvenir yang selesai tepat pada hari acara memberi risiko besar jika terjadi keterlambatan pengiriman atau kesalahan produksi.

## Bagaimana Cara Memeriksa Desain Logo sebelum Produksi?
Cara memeriksa desain logo souvenir adalah memastikan file logo jelas, warna sesuai brand, ukuran cetak proporsional, ejaan benar, dan mockup disetujui tertulis.
Periksa hal berikut pada contoh desain atau mockup.
- Logo perusahaan tampil jelas dan tidak pecah.
- Warna logo sesuai identitas brand dan kontras dengan warna produk.
- Ukuran logo proporsional dan tidak terlalu mendominasi produk.
- Posisi logo berada di area yang mudah terlihat dan tidak terpotong.
- Nama perusahaan, nama acara, tanggal, dan slogan tertulis benar.
- Jenis huruf mudah dibaca pada ukuran produk sebenarnya.
- Desain terlihat baik pada warna produk yang dipilih.
- Persetujuan desain diberikan oleh penanggung jawab yang berwenang.
Pemeriksaan sebaiknya dilakukan oleh dua orang. Satu orang memeriksa kesesuaian brand, sedangkan orang lain memeriksa ejaan dan detail acara.
Cara sederhana ini mengurangi risiko kesalahan yang terlewat karena panitia sudah terlalu familiar dengan desain.

## Budget Apa Saja yang Harus Masuk Checklist?
Budget pemesanan souvenir perusahaan harus mencakup harga produk, custom logo, kemasan, kartu ucapan, pengiriman, cadangan jumlah, dan administrasi pembayaran.
Harga mulai katalog KarsaKit berkisar dari Rp14.500 sampai Rp285.000 per pcs atau paket. Panitia perlu meminta harga final berdasarkan spesifikasi dan jumlah pesanan.
Biaya kemasan dan pengiriman dapat memengaruhi total budget, terutama untuk hampers dan corporate gift premium.
Buat tabel budget sederhana berisi nama produk, jumlah, harga per pcs, subtotal, kemasan, pengiriman, dan total. Tabel tersebut memudahkan persetujuan manajemen dan perbandingan antar vendor.
Rincian harga produk dibahas pada artikel harga souvenir custom perusahaan.
Perusahaan juga perlu menentukan batas revisi desain dan ketentuan produk cacat. Kesepakatan sejak awal mengurangi perselisihan jika hasil produksi tidak sesuai contoh yang disetujui.

## Dokumen Apa yang Perlu Disepakati sebelum Pembayaran?
Dokumen pemesanan souvenir perusahaan yang perlu disepakati meliputi penawaran, spesifikasi produk, contoh desain, invoice, bukti pembayaran, dan ketentuan pengiriman.
Penawaran tertulis sebaiknya mencantumkan nama produk, spesifikasi bahan dan ukuran, jumlah, harga per pcs, biaya custom, kemasan, ongkos kirim, waktu produksi, tanggal pengiriman, uang muka, pelunasan, dan ketentuan revisi.
Jika ada perubahan setelah penawaran diterbitkan, minta pembaruan tertulis.
Untuk instansi dan perusahaan dengan proses pengadaan formal, panitia perlu menanyakan dokumen administrasi yang dapat disediakan vendor. Kebutuhan dokumen sebaiknya disampaikan sejak awal agar proses pembayaran tidak tertunda.
Pembayaran dilakukan melalui jalur resmi yang dapat dipertanggungjawabkan. Simpan bukti transfer, invoice, persetujuan desain, dan percakapan penting sampai souvenir diterima dan diperiksa.

## Bagaimana Cara Pesan Souvenir Perusahaan via WhatsApp?
Cara pesan souvenir perusahaan via WhatsApp adalah mengirim produk, jumlah, tanggal kebutuhan, tujuan acara, budget, dan kebutuhan logo untuk meminta penawaran tertulis.
Contoh pesan yang dapat digunakan panitia adalah sebagai berikut.
> Halo admin KarsaKit, kami dari [nama perusahaan] berencana memesan [nama produk] sebanyak [jumlah] pcs atau paket untuk [tujuan acara] pada [tanggal]. Kisaran budget kami adalah [budget per pcs atau total]. Logo perusahaan akan kami kirim untuk kebutuhan custom. Mohon info harga final, MOQ, waktu produksi, contoh desain, kemasan, pengiriman, dan ketentuan pemesanan. Terima kasih.
Setelah penawaran diterima, cocokkan kembali dengan checklist perusahaan. Periksa produk, jumlah, desain, harga, waktu produksi, pengiriman, dan pembayaran sebelum memberi persetujuan produksi.

## Kesimpulan
Checklist pemesanan souvenir custom perusahaan membantu panitia menghindari kesalahan desain, MOQ, budget, dan deadline.
Persiapan yang rapi membuat proses pemesanan lebih cepat dan hasil souvenir lebih sesuai dengan kebutuhan penerima.
Setelah checklist siap, hubungi WhatsApp resmi KarsaKit dengan data pemesanan yang lengkap. Setujui contoh desain dan penawaran tertulis sebelum produksi massal dimulai.`,
    published_at: '2026-12-17',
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
