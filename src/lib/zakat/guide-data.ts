export interface NiatZakatItem {
  id: string;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
}

export interface AsnafItem {
  number: number;
  name: string;
  arabic: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ReferenceItem {
  id: string;
  group: "Al-Qur'an" | "Hadits" | "Fatwa & Regulasi";
  citation: string;
  title: string;
  summary: string;
  appliesTo: string;
}

export const NIAT_ZAKAT_LIST: NiatZakatItem[] = [
  {
    id: "fitrah-diri",
    title: "Niat Zakat Fitrah (Untuk Diri Sendiri)",
    arabic:
      "نَوَيْتُ أَنْ أُخْرِجَ زَكَاةَ الْفِطْرِ عَنْ نَفْسِيْ فَرْضًا لِلَّهِ تَعَالَى",
    latin:
      "Nawaitu an ukhrija zakaatal fithri 'an nafsii fardhan lillaahi ta'aalaa.",
    translation:
      "Aku niat mengeluarkan zakat fitrah untuk diriku sendiri, fardhu karena Allah Ta'ala.",
  },
  {
    id: "fitrah-keluarga",
    title: "Niat Zakat Fitrah (Untuk Diri & Keluarga)",
    arabic:
      "نَوَيْتُ أَنْ أُخْرِجَ زَكَاةَ الْفِطْرِ عَنِّيْ وَعَنْ جَمِيْعِ مَا يَلْزَمُنِيْ نَفَقَاتُهُمْ شَرْعًا فَرْضًا لِلَّهِ تَعَالَى",
    latin:
      "Nawaitu an ukhrija zakaatal fithri 'annii wa 'an jamii'i maa yalzamunii nafaqaatuhum syar'an fardhan lillaahi ta'aalaa.",
    translation:
      "Aku niat mengeluarkan zakat fitrah untuk diriku dan seluruh orang yang nafkahnya menjadi tanggunganku, fardhu karena Allah Ta'ala.",
  },
  {
    id: "maal",
    title: "Niat Zakat Maal / Penghasilan",
    arabic:
      "نَوَيْتُ أَنْ أُخْرِجَ زَكَاةَ مَالِيْ فَرْضًا لِلَّهِ تَعَالَى",
    latin: "Nawaitu an ukhrija zakaata maalii fardhan lillaahi ta'aalaa.",
    translation:
      "Aku niat mengeluarkan zakat hartaku, fardhu karena Allah Ta'ala.",
  },
];

export const EIGHT_ASNAF: AsnafItem[] = [
  {
    number: 1,
    name: "Fakir",
    arabic: "الفقراء",
    description:
      "Orang yang hampir tidak memiliki apa-apa sehingga tidak mampu memenuhi kebutuhan pokok hidupnya.",
  },
  {
    number: 2,
    name: "Miskin",
    arabic: "المساكين",
    description:
      "Orang yang memiliki harta atau penghasilan, namun belum cukup untuk memenuhi kebutuhan dasar sehari-hari.",
  },
  {
    number: 3,
    name: "Amil",
    arabic: "العاملون عليها",
    description:
      "Pihak yang bertugas mengumpulkan, mengelola, dan mendistribusikan dana zakat secara resmi.",
  },
  {
    number: 4,
    name: "Muallaf",
    arabic: "المؤلفة قلوبهم",
    description:
      "Orang yang baru masuk Islam dan membutuhkan dukungan untuk menguatkan keimanan serta kehidupannya.",
  },
  {
    number: 5,
    name: "Riqab",
    arabic: "في الرقاب",
    description:
      "Budak atau hamba sahaya yang ingin memerdekakan dirinya (dalam konteks modern: pembebasan dari perbudakan/eksploitasi).",
  },
  {
    number: 6,
    name: "Gharimin",
    arabic: "الغارمون",
    description:
      "Orang yang terlilit utang untuk memenuhi kebutuhan halal yang mendesak dan tidak mampu melunasinya.",
  },
  {
    number: 7,
    name: "Fi Sabilillah",
    arabic: "في سبيل الله",
    description:
      "Orang yang berjuang di jalan Allah dalam bentuk kegiatan dakwah, pendidikan, dan kemaslahatan umat.",
  },
  {
    number: 8,
    name: "Ibnu Sabil",
    arabic: "ابن السبيل",
    description:
      "Musafir yang kehabisan bekal di perjalanan dengan tujuan yang baik dan bukan untuk maksiat.",
  },
];

export const ZAKAT_FAQ: FaqItem[] = [
  {
    question: "Apa itu Nisab dan Haul dalam zakat?",
    answer:
      "Nisab adalah batas minimum jumlah harta yang menyebabkan seseorang wajib menunaikan zakat (umumnya setara 85 gram emas murni). Haul adalah batas waktu kepemilikan harta selama genap 1 tahun Hijriah (354 hari). Zakat pertanian dan penghasilan (menurut qiyas BAZNAS/MUI) tidak menunggu haul.",
  },
  {
    question: "Apa itu karat emas dan bagaimana pengaruhnya terhadap nisab?",
    answer:
      "Karat menunjukkan tingkat kemurnian emas: 24K = 100% murni, 18K = 75% murni, 14K = 58.33% murni. Nisab zakat dihitung berdasarkan emas murni (85 gram), sehingga untuk emas dengan karat lebih rendah, jumlah gram nisab disesuaikan: 24K = 85 gram, 18K = 113.33 gram, 14K = 145.73 gram.",
  },
  {
    question: "Mengapa harga emas bisa diubah di pengaturan?",
    answer:
      "Karena nilai nisab zakat maal, penghasilan, emas, dan perdagangan mengikuti harga emas murni (24 karat) sebesar 85 gram. Untuk emas dengan karat lebih rendah (18K, 14K), nisab disesuaikan berdasarkan persentase kemurnian: 18K = 113.33 gram, 14K = 145.73 gram. Dengan fitur pengaturan harga acuan, Anda dapat menyesuaikan nominal nisab sesuai harga emas terbaru hari ini.",
  },
  {
    question: "Apakah utang dapat mengurangi harta wajib zakat?",
    answer:
      "Ya, utang jangka pendek yang jatuh tempo dalam waktu dekat atau cicilan berjalan pada periode tersebut dapat menjadi pengurang harta/penghasilan sebelum dibandingkan dengan nisab.",
  },
];

export const ZAKAT_REFERENCES: ReferenceItem[] = [
  {
    id: "qs-attaubah-103",
    group: "Al-Qur'an",
    citation: "QS. At-Taubah: 103",
    title: "Perintah Menunaikan Zakat untuk Menyucikan Harta",
    summary:
      "Dasar kewajiban mengambil zakat dari sebagian harta guna membersihkan dan menyucikan jiwa serta harta muzakki.",
    appliesTo: "Umum",
  },
  {
    id: "qs-attaubah-60",
    group: "Al-Qur'an",
    citation: "QS. At-Taubah: 60",
    title: "Ketentuan 8 Golongan Penerima Zakat (Asnaf)",
    summary:
      "Menetapkan secara tegas delapan golongan yang berhak menerima penyaluran zakat: fakir, miskin, amil, muallaf, riqab, gharimin, fi sabilillah, dan ibnu sabil.",
    appliesTo: "Penyaluran",
  },
  {
    id: "qs-albaqarah-267",
    group: "Al-Qur'an",
    citation: "QS. Al-Baqarah: 267",
    title: "Zakat dari Hasil Usaha & Hasil Bumi",
    summary:
      "Landasan syariah pengeluaran zakat dari sebagian hasil usaha yang baik serta apa yang dikeluarkan dari bumi (pertanian).",
    appliesTo: "Penghasilan & Pertanian",
  },
  {
    id: "hr-bukhari-1483",
    group: "Hadits",
    citation: "HR. Bukhari No. 1483",
    title: "Kadar Zakat Pertanian Berdasarkan Pengairan",
    summary:
      "Tanaman yang diairi hujan atau mata air alami dikenakan zakat 1/10 (10%), sedangkan yang diairi dengan tenaga/irigasi berbayar sebesar 1/20 (5%).",
    appliesTo: "Zakat Pertanian",
  },
  {
    id: "hr-abudawud-1573",
    group: "Hadits",
    citation: "HR. Abu Dawud No. 1573",
    title: "Nisab Emas, Perak, dan Haul 1 Tahun",
    summary:
      "Menetapkan batas nisab emas sebesar 20 dinar (setara 85 gram emas murni) dan perak 200 dirham (setara 595 gram) dengan kadar 2,5% setelah genap haul 1 tahun.",
    appliesTo: "Maal, Emas & Niaga",
  },
  {
    id: "hr-bukhari-muslim-fitrah",
    group: "Hadits",
    citation: "HR. Bukhari No. 1503 & Muslim No. 984",
    title: "Kewajiban dan Takaran Zakat Fitrah",
    summary:
      "Rasulullah SAW mewajibkan zakat fitrah sebesar 1 sha' makanan pokok (setara ±2,5 kg atau 3,5 liter beras) atas setiap Muslim sebelum shalat Idul Fitri.",
    appliesTo: "Zakat Fitrah",
  },
  {
    id: "uu-23-2011",
    group: "Fatwa & Regulasi",
    citation: "UU RI No. 23 Tahun 2011",
    title: "Undang-Undang tentang Pengelolaan Zakat",
    summary:
      "Payung hukum nasional pengelolaan zakat di Indonesia yang mencakup zakat mal (emas, uang, perdagangan, pertanian, pendapatan/jasa) dan zakat fitrah.",
    appliesTo: "Regulasi Nasional",
  },
  {
    id: "pma-52-2014",
    group: "Fatwa & Regulasi",
    citation: "PMA No. 52 Tahun 2014 (jo. PMA No. 31 Tahun 2019)",
    title: "Syarat & Tata Cara Penghitungan Zakat Mal dan Fitrah",
    summary:
      "Mengatur rincian teknis nisab (85g emas, 595g perak, 653 kg gabah / 520 kg beras), haul, serta rumus perhitungan zakat di Indonesia.",
    appliesTo: "Rumus Perhitungan",
  },
  {
    id: "fatwa-mui-3-2003",
    group: "Fatwa & Regulasi",
    citation: "Fatwa MUI No. 3 Tahun 2003 & SK Ketua BAZNAS",
    title: "Zakat Penghasilan (Profesi) & Acuan Nisab Tahunan",
    summary:
      "Menetapkan kewajiban zakat atas penghasilan halal sebesar 2,5% dengan qiyas nisab setara 85 gram emas per tahun (atau dibagi 12 untuk perhitungan bulanan).",
    appliesTo: "Zakat Penghasilan",
  },
];
