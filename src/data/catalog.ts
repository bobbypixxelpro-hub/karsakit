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
      'Pilihan souvenir custom Malang untuk kantor (tumbler, notebook, tote bag, gift set VIP), kisaran harga 2026, MOQ, dan tips hemat budget.',
    content: `Souvenir custom Malang untuk kantor umumnya berupa tumbler, notebook, pulpen, tote bag, atau gift set berlogo, dengan harga indikatif Rp15.000 sampai Rp350.000 lebih per pcs.

Ringkasan Inti:
• Alat tulis berkisar Rp15.000–Rp40.000/pcs, tumbler vakum premium Rp75.000–Rp180.000/pcs.
• Gift set VIP berkisar Rp150.000–Rp350.000+/pcs dengan MOQ 20–50 pcs, sedangkan plakat penghargaan Rp150.000–Rp400.000+/pcs (MOQ 1–10 pcs).
• Barang massal umumnya MOQ 50–100 pcs dengan waktu produksi standar 7–14 hari kerja.

Souvenir untuk Karyawan vs Klien VIP:
• Karyawan: pilih barang harian seperti tumbler, notebook, pulpen, tote bag, mousepad, atau polo seragam agar sering dipakai dan memperkuat identitas perusahaan.
• Klien & Tamu VIP: pilih gift set eksekutif (agenda kulit, pulpen logam, cardholder) atau plakat penghargaan berlogo dalam kemasan hardbox rapi.

Kisaran Harga & MOQ Indikatif 2026:
• Alat tulis & kertas: Rp15.000–Rp40.000/pcs (MOQ 50–100 pcs)
• Tas & pouch: Rp25.000–Rp60.000/pcs (MOQ 50–100 pcs)
• Drinkware (mug, tumbler plastik): Rp40.000–Rp80.000/pcs (MOQ 50–100 pcs)
• Tumbler vakum premium: Rp75.000–Rp180.000/pcs (MOQ 50–100 pcs)
• Aksesori teknologi: Rp50.000–Rp150.000/pcs (MOQ 50–100 pcs)
• Apparel (polo, topi): Rp60.000–Rp150.000/pcs (MOQ 24–50 pcs)
• Gift set VIP: Rp150.000–Rp350.000+/pcs (MOQ 20–50 pcs)
• Plakat & penghargaan: Rp150.000–Rp400.000+/pcs (MOQ 1–10 pcs)

Tips Hemat Budget & Teknik Cetak:
• Gabungkan pesanan antardivisi untuk mencapai harga grosir, gunakan logo satu warna yang kontras, dan pesan 3–4 minggu sebelum acara agar terhindar dari biaya kilat.
• Gunakan grafir laser untuk tumbler stainless, UV print untuk logo penuh warna, dan sablon untuk jumlah besar. Siapkan file vektor (AI, CDR, atau PDF) dan setujui mockup sebelum DP.

Butuh penawaran souvenir kantor dengan logo perusahaan Anda? Hubungi tim KarsaKit di +62 812-5222-5479 untuk konsultasi gratis.`,
    published_at: '2026-12-16',
    read_time: '6 mnt baca',
    image: '/assets/img/kit-vip.webp',
  },
  {
    id: 8,
    title: 'Souvenir Wisuda Custom Malang Ide Hemat untuk Angkatan',
    slug: 'souvenir-wisuda-custom-malang',
    category: 'Acara Kampus',
    excerpt:
      'Ide souvenir wisuda custom Malang per budget Rp10.000 sampai Rp100.000, cara atur iuran angkatan, MOQ, dan checklist panitia kampus.',
    content: `Souvenir wisuda custom Malang paling praktis berupa tote bag, mug, tumbler, pulpen, notebook, stiker, atau gantungan kunci, dengan budget mulai Rp10.000 sampai Rp100.000 per orang.

Pilihan Berdasarkan Budget:
• Di bawah Rp20.000: gantungan kunci toga mini, stiker hologram angkatan, atau pulpen custom dalam jumlah besar.
• Rp20.000–Rp50.000: tote bag atau pouch custom (Rp25.000–Rp60.000/pcs), notebook ramah lingkungan, mug, atau tas belanja lipat dengan area cetak besar untuk logo kampus dan nama angkatan.
• Di atas Rp50.000: tumbler vakum premium (Rp75.000–Rp180.000/pcs), mini hampers, agenda kulit, atau plakat untuk dosen pembimbing dan pembicara tamu.

Cara Mengatur Iuran & Budget 100 Orang:
• Contoh 100 tote bag: Rp2.500.000–Rp6.000.000; 100 pulpen/notebook: Rp1.500.000–Rp4.000.000; 100 mug/tumbler plastik: Rp4.000.000–Rp8.000.000.
• Tambahkan biaya kemasan dan pengiriman, sisakan cadangan kecil, lalu bagi dengan jumlah anggota angkatan. Jika di bawah MOQ (50–100 pcs), gabungkan pesanan beberapa kelompok atau acara dalam satu semester.

Persiapan Panitia & Kesalahan yang Harus Dihindari:
• Pesan 3–4 minggu sebelum acara (produksi standar 7–14 hari kerja) agar tidak mepet jadwal wisuda.
• Siapkan file logo vektor (AI, CDR, PDF) agar hasil cetak tajam, bukan gambar beresolusi rendah.
• Periksa ejaan nama kampus, jurusan, dan tahun pada mockup bersama minimal dua orang sebelum membayar DP.

Butuh penawaran souvenir wisuda untuk angkatan Anda? Hubungi tim KarsaKit di +62 812-5222-5479 untuk konsultasi dan mockup gratis.`,
    published_at: '2026-12-16',
    read_time: '5 mnt baca',
    image: '/assets/img/kit-totebag.webp',
  },
  {
    id: 9,
    title: 'Cara Pesan Souvenir Custom Malang via WhatsApp Mudah',
    slug: 'cara-pesan-souvenir-custom-malang-via-whatsapp',
    category: 'Panduan Pemesanan',
    excerpt:
      'Panduan cara pesan souvenir custom Malang via WhatsApp: template pesan pertama, format logo vektor, alur mockup hingga DP, dan tips aman.',
    content: `Cara pesan souvenir custom Malang via WhatsApp adalah mengirim jenis barang, jumlah, file logo, tanggal butuh, dan budget, lalu menyetujui mockup sebelum membayar DP.

Template Pesan WhatsApp Pertama:
• Perkenalan: nama, instansi, dan keperluan acara.
• Barang & jumlah: misalnya tumbler stainless 500 ml atau tote bag kanvas, 100 pcs (MOQ umum 50–100 pcs, gift set mulai 20 pcs, plakat mulai 1 pcs).
• Tanggal butuh & budget: perkiraan harga per pcs atau total budget.
• Lampiran: file logo vektor (AI, CDR, atau PDF agar tetap tajam; JPG/PNG resolusi tinggi dapat digambar ulang) serta alamat pengiriman.

7 Langkah Alur Pemesanan:
1. Kirim kebutuhan dan file logo lewat WhatsApp.
2. Terima penawaran tertulis berisi harga per pcs, jumlah, kemasan, dan ongkos kirim.
3. Periksa mockup digital dan ajukan revisi hingga sesuai.
4. Sepakati harga, jumlah, dan tanggal selesai secara tertulis.
5. Bayar DP sesuai kesepakatan.
6. Produksi berjalan (standar 7–14 hari kerja; finishing detail 14–21 hari kerja).
7. Pelunasan dan pengiriman atau pengambilan barang.

Tips Aman & Tepat Waktu:
• Pesan 3–4 minggu sebelum acara untuk menghindari biaya produksi kilat.
• Cek ejaan nama, posisi logo, warna, dan bahan (terutama untuk drinkware) sebelum menyetujui mockup, serta simpan seluruh percakapan dan bukti pembayaran.

Siap memesan? Hubungi tim KarsaKit di +62 812-5222-5479 untuk penawaran dan mockup.`,
    published_at: '2026-12-16',
    read_time: '5 mnt baca',
    image: '/assets/img/about-production.webp',
  },
  {
    id: 10,
    title: 'Souvenir Custom Malang untuk Kantor Kampus dan Acara',
    slug: 'souvenir-custom-malang-untuk-kantor-kampus-acara',
    category: 'Panduan Pengadaan',
    excerpt:
      'Panduan lengkap souvenir custom Malang 2026: perbandingan jenis, tabel harga & MOQ per kategori, teknik cetak, dan cara pesan cepat via WhatsApp.',
    content: `Souvenir custom Malang adalah souvenir bercetak logo atau desain pesanan sendiri dari vendor Malang Raya, cocok untuk kantor, kampus, dan acara dengan budget terukur. Berbeda dari barang ready stock, souvenir custom diproduksi setelah desain disetujui sehingga membutuhkan waktu produksi dan jumlah pesanan minimum (MOQ).

Perbandingan Harga & MOQ Indikatif 2026:
• Alat tulis & kertas (pulpen, blocknote, notebook): Rp15.000–Rp40.000/pcs | MOQ 50–100 pcs
• Tas & pouch (tote bag spunbond, pouch, goodie bag kanvas): Rp25.000–Rp60.000/pcs | MOQ 50–100 pcs
• Drinkware (mug keramik, tumbler plastik): Rp40.000–Rp80.000/pcs | MOQ 50–100 pcs
• Tumbler vakum premium (stainless SUS 304): Rp75.000–Rp180.000/pcs | MOQ 50–100 pcs
• Aksesori teknologi (powerbank, flashdisk kartu, mousepad): Rp50.000–Rp150.000/pcs | MOQ 50–100 pcs
• Apparel (polo, topi bordir): Rp60.000–Rp150.000/pcs | MOQ 24–50 pcs
• Gift set VIP (agenda kulit, pulpen logam, cardholder): Rp150.000–Rp350.000+/pcs | MOQ 20–50 pcs
• Plakat & penghargaan (akrilik, kayu): Rp150.000–Rp400.000+/pcs | MOQ 1–10 pcs

Waktu Produksi & Teknik Cetak:
• Produksi standar memakan 7–14 hari kerja (finishing detail 14–21 hari kerja). Pesan 3–4 minggu sebelum acara agar terhindar dari biaya kilat.
• Teknik cetak: grafir laser untuk stainless, UV print untuk full color, sablon untuk logo satu warna jumlah besar, dan decal untuk mug keramik. Siapkan file vektor AI, CDR, atau PDF.

Checklist Memilih & Memesan dengan Aman:
• Bagi total dana dengan jumlah penerima, sisakan anggaran kemasan & ongkir, lalu pilih barang yang benar-benar terpakai.
• Pastikan penawaran tertulis memuat harga per pcs, MOQ, bahan (food-grade untuk tumbler/mug), jadwal selesai, dan periksa mockup bersama minimal dua orang sebelum membayar DP.

Ingin penawaran dan mockup souvenir custom untuk acara Anda? Hubungi tim KarsaKit di +62 812-5222-5479 untuk konsultasi gratis.`,
    published_at: '2026-12-16',
    read_time: '7 mnt baca',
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
