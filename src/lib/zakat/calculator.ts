import {
  EmasPerakInput,
  FitrahInput,
  MaalInput,
  PenghasilanInput,
  PerdaganganInput,
  PertanianInput,
  PriceConfig,
  ZakatCalculationResult,
  GoldKarat,
} from "./types";
import { formatNumber, formatRupiah } from "./format";

export const NISAB_GOLD_GRAMS = 85;
export const NISAB_SILVER_GRAMS = 595;
export const NISAB_GABAH_KG = 653;
export const NISAB_BERAS_KG = 520;

// Konversi karat emas ke persentase kemurnian
const KARAT_PURITY: Record<GoldKarat, number> = {
  14: 14 / 24, // 58.33%
  18: 18 / 24, // 75%
  24: 24 / 24, // 100%
};

// Hitung nisab dalam gram berdasarkan karat
// Nisab = 85 gram emas murni ÷ persentase kemurnian
export function getNisabInGrams(karat: GoldKarat): number {
  const purity = KARAT_PURITY[karat];
  return Math.round(NISAB_GOLD_GRAMS / purity);
}

// Hitung nilai nisab dalam Rupiah (harga per gram × jumlah gram)
export function getNisabInRupiah(karat: GoldKarat, pricePerGram: number): number {
  const nisabGrams = getNisabInGrams(karat);
  return nisabGrams * pricePerGram;
}

function clampPercent(value: number, target: number): number {
  if (target <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round((value / target) * 100)));
}

export function calculateZakatPenghasilan(
  input: PenghasilanInput,
  config: PriceConfig
): ZakatCalculationResult {
  const totalPenghasilan = Math.max(0, input.gajiPokok + input.penghasilanTambahan);
  const totalPengurang = Math.max(0, input.kebutuhanPokok + input.utangJatuhTempo);
  const penghasilanBersih = Math.max(0, totalPenghasilan - totalPengurang);

  const nisabTahunan = getNisabInRupiah(config.goldKarat, config.goldPricePerGram);
  const nisab = input.period === "bulanan" ? Math.round(nisabTahunan / 12) : nisabTahunan;
  const isWajib = penghasilanBersih >= nisab && penghasilanBersih > 0;
  const zakatAmountRp = isWajib ? Math.round(penghasilanBersih * 0.025) : 0;

  return {
    category: "penghasilan",
    categoryLabel:
      input.period === "bulanan"
        ? "Zakat Penghasilan (Bulanan)"
        : "Zakat Penghasilan (Tahunan)",
    isWajib,
    wajibReason: isWajib
      ? `Penghasilan bersih Anda telah mencapai batas nisab (${formatRupiah(nisab)}).`
      : `Penghasilan bersih belum mencapai nisab ${input.period} sebesar ${formatRupiah(nisab)}. Anda tetap dianjurkan bersedekah/infaq.`,
    zakatAmountRp,
    taxableBase: penghasilanBersih,
    nisabThreshold: nisab,
    nisabUnit: "Rp",
    nisabProgressPercent: clampPercent(penghasilanBersih, nisab),
    ratePercent: 2.5,
    breakdown: [
      { label: "Gaji / Penghasilan Utama", value: formatRupiah(input.gajiPokok) },
      { label: "Bonus, THR & Penghasilan Lain", value: formatRupiah(input.penghasilanTambahan) },
      {
        label: "Kebutuhan Pokok & Utang Jatuh Tempo",
        value: `- ${formatRupiah(totalPengurang)}`,
        isDeduction: true,
      },
      {
        label: "Penghasilan Bersih Kena Zakat",
        value: formatRupiah(penghasilanBersih),
        isHighlight: true,
      },
      {
        label:
          input.period === "bulanan"
            ? `Nisab Bulanan (${NISAB_GOLD_GRAMS}g emas ${config.goldKarat}K ÷ 12)`
            : `Nisab Tahunan (${NISAB_GOLD_GRAMS}g emas ${config.goldKarat}K)`,
        value: formatRupiah(nisab),
      },
    ],
    note: "Mengacu pada SK BAZNAS & Fatwa MUI No. 3 Tahun 2003 dengan kadar 2,5%.",
  };
}

export function calculateZakatMaal(
  input: MaalInput,
  config: PriceConfig
): ZakatCalculationResult {
  const totalHarta = Math.max(
    0,
    input.tabunganDeposito +
      input.uangTunai +
      input.sahamInvestasi +
      input.piutangLancar
  );
  const utang = Math.max(0, input.utangJatuhTempo);
  const hartaBersih = Math.max(0, totalHarta - utang);
  const nisab = getNisabInRupiah(config.goldKarat, config.goldPricePerGram);
  const mencapaiNisab = hartaBersih >= nisab && hartaBersih > 0;
  const isWajib = mencapaiNisab && input.sudahHaul;
  const zakatAmountRp = isWajib ? Math.round(hartaBersih * 0.025) : 0;

  let wajibReason = "";
  if (isWajib) {
    wajibReason = `Harta bersih Anda telah mencapai nisab (${formatRupiah(nisab)}) dan telah melewati haul 1 tahun Hijriah.`;
  } else if (mencapaiNisab && !input.sudahHaul) {
    wajibReason =
      "Harta sudah mencapai nisab, namun belum memenuhi haul (kepemilikan genap 1 tahun).";
  } else {
    wajibReason = `Harta bersih belum mencapai nisab sebesar ${formatRupiah(nisab)} (setara ${NISAB_GOLD_GRAMS} gram emas ${config.goldKarat}K).`;
  }

  return {
    category: "maal",
    categoryLabel: "Zakat Maal (Harta & Investasi)",
    isWajib,
    wajibReason,
    zakatAmountRp,
    taxableBase: hartaBersih,
    nisabThreshold: nisab,
    nisabUnit: "Rp",
    nisabProgressPercent: clampPercent(hartaBersih, nisab),
    ratePercent: 2.5,
    breakdown: [
      { label: "Tabungan, Giro & Deposito", value: formatRupiah(input.tabunganDeposito) },
      { label: "Uang Tunai", value: formatRupiah(input.uangTunai) },
      { label: "Saham, Reksadana & Investasi", value: formatRupiah(input.sahamInvestasi) },
      { label: "Piutang Lancar", value: formatRupiah(input.piutangLancar) },
      {
        label: "Utang Jatuh Tempo",
        value: `- ${formatRupiah(utang)}`,
        isDeduction: true,
      },
      {
        label: "Total Harta Bersih",
        value: formatRupiah(hartaBersih),
        isHighlight: true,
      },
      { label: `Nisab (${NISAB_GOLD_GRAMS} gram emas ${config.goldKarat}K)`, value: formatRupiah(nisab) },
      { label: "Status Haul (1 Tahun)", value: input.sudahHaul ? "Sudah Genap" : "Belum Genap" },
    ],
    note: "Zakat maal wajib ditunaikan 2,5% dari total harta simpanan yang telah mencapai nisab dan haul.",
  };
}

export function calculateZakatEmasPerak(
  input: EmasPerakInput,
  config: PriceConfig
): ZakatCalculationResult {
  const isGold = input.metalType === "emas";
  const nisabGram = isGold ? NISAB_GOLD_GRAMS : NISAB_SILVER_GRAMS;
  const pricePerGram = isGold ? config.goldPricePerGram : config.silverPricePerGram;
  const beratKenaZakat = Math.max(0, input.beratTotalGram - input.beratDipakaiGram);
  const nilaiHartaRp = beratKenaZakat * pricePerGram;

  const mencapaiNisab = beratKenaZakat >= nisabGram && beratKenaZakat > 0;
  const isWajib = mencapaiNisab && input.sudahHaul;
  const zakatGram = isWajib ? beratKenaZakat * 0.025 : 0;
  const zakatAmountRp = isWajib ? Math.round(nilaiHartaRp * 0.025) : 0;

  let wajibReason = "";
  if (isWajib) {
    wajibReason = `Kepemilikan ${isGold ? "emas" : "perak"} simpanan mencapai nisab (${nisabGram} gram) dan telah genap haul 1 tahun.`;
  } else if (mencapaiNisab && !input.sudahHaul) {
    wajibReason = `Berat ${isGold ? "emas" : "perak"} sudah mencapai nisab ${nisabGram} gram, namun belum mencapai haul 1 tahun.`;
  } else {
    wajibReason = `Berat ${isGold ? "emas" : "perak"} simpanan (${formatNumber(beratKenaZakat)} gram) belum mencapai nisab ${nisabGram} gram.`;
  }

  return {
    category: "emas-perak",
    categoryLabel: isGold ? "Zakat Emas" : "Zakat Perak",
    isWajib,
    wajibReason,
    zakatAmountRp,
    zakatAmountSecondary: isWajib
      ? `${formatNumber(zakatGram, 3)} gram ${isGold ? "emas" : "perak"}`
      : undefined,
    taxableBase: beratKenaZakat,
    nisabThreshold: nisabGram,
    nisabUnit: "gram",
    nisabProgressPercent: clampPercent(beratKenaZakat, nisabGram),
    ratePercent: 2.5,
    breakdown: [
      {
        label: `Total Berat ${isGold ? "Emas" : "Perak"}`,
        value: `${formatNumber(input.beratTotalGram)} gram`,
      },
      {
        label: "Perhiasan Dipakai Sehari-hari",
        value: `- ${formatNumber(input.beratDipakaiGram)} gram`,
        isDeduction: true,
      },
      {
        label: "Berat Simpanan Kena Zakat",
        value: `${formatNumber(beratKenaZakat)} gram`,
        isHighlight: true,
      },
      {
        label: `Nilai Taksiran (${formatRupiah(pricePerGram)}/g)`,
        value: formatRupiah(nilaiHartaRp),
      },
      {
        label: `Nisab ${isGold ? "Emas" : "Perak"}`,
        value: `${nisabGram} gram (${formatRupiah(nisabGram * pricePerGram)})`,
      },
      { label: "Status Haul (1 Tahun)", value: input.sudahHaul ? "Sudah Genap" : "Belum Genap" },
    ],
    note: "Perhiasan yang dipakai secara wajar sehari-hari menurut mayoritas ulama (Syafi'i, Maliki, Hanbali) tidak dikenai zakat.",
  };
}

export function calculateZakatPerdagangan(
  input: PerdaganganInput,
  config: PriceConfig
): ZakatCalculationResult {
  const asetLancar = Math.max(0, input.modalDiputar + input.keuntungan + input.piutangDagang);
  const kewajiban = Math.max(0, input.utangDagang + input.kerugian);
  const modalBersih = Math.max(0, asetLancar - kewajiban);

  const nisab = getNisabInRupiah(config.goldKarat, config.goldPricePerGram);
  const mencapaiNisab = modalBersih >= nisab && modalBersih > 0;
  const isWajib = mencapaiNisab && input.sudahHaul;
  const zakatAmountRp = isWajib ? Math.round(modalBersih * 0.025) : 0;

  let wajibReason = "";
  if (isWajib) {
    wajibReason = `Aset perdagangan bersih Anda telah mencapai nisab (${formatRupiah(nisab)}) dan telah melewati haul 1 tahun.`;
  } else if (mencapaiNisab && !input.sudahHaul) {
    wajibReason =
      "Aset perdagangan sudah mencapai nisab, namun usaha belum melewati haul 1 tahun.";
  } else {
    wajibReason = `Aset perdagangan bersih belum mencapai nisab sebesar ${formatRupiah(nisab)} (${NISAB_GOLD_GRAMS} gram emas ${config.goldKarat}K).`;
  }

  return {
    category: "perdagangan",
    categoryLabel: "Zakat Perdagangan (Niaga)",
    isWajib,
    wajibReason,
    zakatAmountRp,
    taxableBase: modalBersih,
    nisabThreshold: nisab,
    nisabUnit: "Rp",
    nisabProgressPercent: clampPercent(modalBersih, nisab),
    ratePercent: 2.5,
    breakdown: [
      { label: "Modal Diputar / Nilai Stok Barang", value: formatRupiah(input.modalDiputar) },
      { label: "Keuntungan Bersih", value: formatRupiah(input.keuntungan) },
      { label: "Piutang Dagang Lancar", value: formatRupiah(input.piutangDagang) },
      {
        label: "Utang Dagang & Kerugian",
        value: `- ${formatRupiah(kewajiban)}`,
        isDeduction: true,
      },
      {
        label: "Harta Niaga Kena Zakat",
        value: formatRupiah(modalBersih),
        isHighlight: true,
      },
      { label: `Nisab (${NISAB_GOLD_GRAMS} gram emas ${config.goldKarat}K)`, value: formatRupiah(nisab) },
      { label: "Status Haul (1 Tahun)", value: input.sudahHaul ? "Sudah Genap" : "Belum Genap" },
    ],
    note: "Aset tetap (bangunan toko, kendaraan operasional, mesin) tidak termasuk objek zakat perdagangan.",
  };
}

export function calculateZakatFitrah(
  input: FitrahInput,
  config: PriceConfig
): ZakatCalculationResult {
  const jiwa = Math.max(0, Math.floor(input.jumlahJiwa));
  const totalBerasKg = jiwa * input.takaranBerasKg;
  const totalBerasLiter = jiwa * 3.5;

  let zakatAmountRp = 0;
  let methodLabel = "";
  if (input.metodeBayar === "uang-baznas") {
    zakatAmountRp = jiwa * config.fitrahNominalPerPerson;
    methodLabel = `Uang Tunai (${formatRupiah(config.fitrahNominalPerPerson)}/jiwa)`;
  } else if (input.metodeBayar === "uang-beras") {
    zakatAmountRp = Math.round(totalBerasKg * config.ricePricePerKg);
    methodLabel = `Uang Setara Beras (${formatRupiah(config.ricePricePerKg)}/kg)`;
  } else {
    zakatAmountRp = Math.round(totalBerasKg * config.ricePricePerKg);
    methodLabel = `Beras (${formatNumber(input.takaranBerasKg)} kg/jiwa)`;
  }

  const isWajib = jiwa > 0;

  return {
    category: "fitrah",
    categoryLabel: "Zakat Fitrah",
    isWajib,
    wajibReason: isWajib
      ? `Wajib ditunaikan untuk ${jiwa} jiwa sebelum pelaksanaan Shalat Idul Fitri.`
      : "Masukkan minimal 1 jiwa untuk menghitung Zakat Fitrah.",
    zakatAmountRp,
    zakatAmountSecondary: isWajib
      ? `${formatNumber(totalBerasKg)} kg beras (± ${formatNumber(totalBerasLiter, 1)} liter)`
      : undefined,
    taxableBase: jiwa,
    nisabThreshold: 1,
    nisabUnit: "Rp",
    nisabProgressPercent: isWajib ? 100 : 0,
    ratePercent: 0,
    breakdown: [
      { label: "Jumlah Anggota Keluarga / Jiwa", value: `${jiwa} jiwa` },
      { label: "Metode Pembayaran", value: methodLabel },
      {
        label: "Total Takaran Beras",
        value: `${formatNumber(totalBerasKg)} kg (± ${formatNumber(totalBerasLiter, 1)} liter)`,
        isHighlight: input.metodeBayar === "beras",
      },
      {
        label: "Total Nominal Tunai",
        value: formatRupiah(zakatAmountRp),
        isHighlight: input.metodeBayar !== "beras",
      },
    ],
    note: "Zakat fitrah wajib bagi setiap Muslim yang menemui bulan Ramadhan dan memiliki kelebihan makanan untuk hari raya.",
  };
}

export function calculateZakatPertanian(
  input: PertanianInput,
  config: PriceConfig
): ZakatCalculationResult {
  const nisabKg = input.jenisHasil === "gabah" ? NISAB_GABAH_KG : NISAB_BERAS_KG;
  const ratePercent = input.jenisPengairan === "alami" ? 10 : 5;
  const hasilKg = Math.max(0, input.hasilPanenKg);
  const harga = input.hargaPerKg > 0 ? input.hargaPerKg : config.ricePricePerKg;

  const isWajib = hasilKg >= nisabKg && hasilKg > 0;
  const zakatKg = isWajib ? hasilKg * (ratePercent / 100) : 0;
  const zakatAmountRp = isWajib ? Math.round(zakatKg * harga) : 0;

  return {
    category: "pertanian",
    categoryLabel: "Zakat Pertanian",
    isWajib,
    wajibReason: isWajib
      ? `Hasil panen (${formatNumber(hasilKg)} kg ${input.jenisHasil}) telah mencapai nisab ${nisabKg} kg. Ditunaikan setiap kali panen tanpa menunggu haul.`
      : `Hasil panen belum mencapai nisab ${nisabKg} kg ${input.jenisHasil}.`,
    zakatAmountRp,
    zakatAmountSecondary: isWajib
      ? `${formatNumber(zakatKg)} kg ${input.jenisHasil}`
      : undefined,
    taxableBase: hasilKg,
    nisabThreshold: nisabKg,
    nisabUnit: "kg",
    nisabProgressPercent: clampPercent(hasilKg, nisabKg),
    ratePercent,
    breakdown: [
      {
        label: `Hasil Panen (${input.jenisHasil === "gabah" ? "Gabah" : "Beras"})`,
        value: `${formatNumber(hasilKg)} kg`,
      },
      {
        label: "Sistem Pengairan",
        value:
          input.jenisPengairan === "alami"
            ? "Alami / Tadah Hujan (10%)"
            : "Irigasi Berbayar / Pompa (5%)",
      },
      { label: `Nisab (${input.jenisHasil})`, value: `${nisabKg} kg` },
      {
        label: "Kewajiban Zakat (Berat)",
        value: `${formatNumber(zakatKg)} kg`,
        isHighlight: true,
      },
      {
        label: `Estimasi Nilai (${formatRupiah(harga)}/kg)`,
        value: formatRupiah(zakatAmountRp),
      },
    ],
    note: "Zakat pertanian ditunaikan langsung saat panen (tidak disyaratkan haul 1 tahun).",
  };
}
