export type ZakatCategory =
  | "penghasilan"
  | "maal"
  | "emas-perak"
  | "perdagangan"
  | "fitrah"
  | "pertanian";

export type GoldKarat = 14 | 18 | 24;

export interface PriceConfig {
  goldPricePerGram: number; // Rp per gram emas murni (24K)
  goldKarat: GoldKarat; // Karat emas yang digunakan (14, 18, atau 24)
  silverPricePerGram: number; // Rp per gram perak
  ricePricePerKg: number; // Rp per kg beras kualitas layak konsumsi
  fitrahNominalPerPerson: number; // Rp nominal tunai zakat fitrah per jiwa (standar BAZNAS)
}

export const DEFAULT_PRICE_CONFIG: PriceConfig = {
  goldPricePerGram: 1_500_000,
  goldKarat: 24,
  silverPricePerGram: 18_000,
  ricePricePerKg: 15_000,
  fitrahNominalPerPerson: 45_000,
};

export interface ZakatBreakdownItem {
  label: string;
  value: string;
  isHighlight?: boolean;
  isDeduction?: boolean;
}

export interface ZakatCalculationResult {
  category: ZakatCategory;
  categoryLabel: string;
  isWajib: boolean;
  wajibReason: string;
  zakatAmountRp: number;
  zakatAmountSecondary?: string; // e.g., "10 kg beras" or "3.5 gram emas"
  taxableBase: number; // Harta/penghasilan kena zakat (Rp atau kg)
  nisabThreshold: number; // Batas nisab (Rp atau kg)
  nisabUnit: "Rp" | "gram" | "kg";
  nisabProgressPercent: number; // 0 - 100
  ratePercent: number; // e.g. 2.5, 5, 10, or 0 for fitrah
  breakdown: ZakatBreakdownItem[];
  note?: string;
}

export interface SavedZakatRecord {
  id: string;
  createdAt: string;
  category: ZakatCategory;
  categoryLabel: string;
  isWajib: boolean;
  zakatAmountRp: number;
  zakatAmountSecondary?: string;
  summaryNote: string;
}

export interface PenghasilanInput {
  period: "bulanan" | "tahunan";
  gajiPokok: number;
  penghasilanTambahan: number;
  kebutuhanPokok: number;
  utangJatuhTempo: number;
}

export interface MaalInput {
  tabunganDeposito: number;
  uangTunai: number;
  sahamInvestasi: number;
  piutangLancar: number;
  utangJatuhTempo: number;
  sudahHaul: boolean;
}

export interface EmasPerakInput {
  metalType: "emas" | "perak";
  beratTotalGram: number;
  beratDipakaiGram: number;
  sudahHaul: boolean;
}

export interface PerdaganganInput {
  modalDiputar: number;
  keuntungan: number;
  piutangDagang: number;
  utangDagang: number;
  kerugian: number;
  sudahHaul: boolean;
}

export interface FitrahInput {
  jumlahJiwa: number;
  metodeBayar: "uang-baznas" | "uang-beras" | "beras";
  takaranBerasKg: number; // default 2.5 kg (or 2.7 / 3.0 kg)
}

export interface PertanianInput {
  jenisHasil: "gabah" | "beras";
  hasilPanenKg: number;
  jenisPengairan: "alami" | "irigasi"; // alami 10%, irigasi berbayar 5%
  hargaPerKg: number;
}
