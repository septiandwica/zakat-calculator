"use client";

import React from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocalStorage } from "@/lib/useLocalStorage";
import {
  calculateZakatEmasPerak,
  calculateZakatFitrah,
  calculateZakatMaal,
  calculateZakatPenghasilan,
  calculateZakatPerdagangan,
  calculateZakatPertanian,
  NISAB_GOLD_GRAMS,
} from "@/lib/zakat/calculator";
import { formatRupiah } from "@/lib/zakat/format";
import {
  DEFAULT_PRICE_CONFIG,
  EmasPerakInput,
  FitrahInput,
  MaalInput,
  PenghasilanInput,
  PerdaganganInput,
  PertanianInput,
  PriceConfig,
  SavedZakatRecord,
  ZakatCategory,
  GoldKarat,
} from "@/lib/zakat/types";
import { PriceSettingsBar } from "./PriceSettingsBar";
import {
  EmasPerakForm,
  FitrahForm,
  MaalForm,
  PenghasilanForm,
  PerdaganganForm,
  PertanianForm,
} from "./ZakatCalculatorForms";
import { ZakatGuideSection } from "./ZakatGuideSection";
import { ZakatHistorySection } from "./ZakatHistorySection";
import { ZakatResultCard } from "./ZakatResultCard";

const STORAGE_CONFIG_KEY = "zakat_price_config_v1";
const STORAGE_HISTORY_KEY = "zakat_saved_records_v1";

// Helper untuk migrate localStorage lama yang tidak punya goldKarat
function migratePriceConfig(config: any): PriceConfig {
  if (!config || typeof config !== "object") {
    return DEFAULT_PRICE_CONFIG;
  }
  if ("goldKarat" in config) {
    return config as PriceConfig;
  }
  // Migrate dari versi lama ke versi baru
  return {
    ...config,
    goldKarat: 24 as GoldKarat,
  };
}

const CATEGORIES: {
  id: ZakatCategory;
  label: string;
  description: string;
}[] = [
  {
    id: "penghasilan",
    label: "Penghasilan",
    description:
      "Perhitungan zakat profesi dari gaji, tunjangan, bonus, atau THR dengan kadar 2,5%.",
  },
  {
    id: "maal",
    label: "Maal",
    description:
      "Perhitungan zakat harta simpanan seperti tabungan, deposito, saham, dan piutang lancar.",
  },
  {
    id: "emas-perak",
    label: "Emas & Perak",
    description:
      "Perhitungan zakat logam mulia dan perhiasan simpanan berdasarkan berat gram.",
  },
  {
    id: "perdagangan",
    label: "Perdagangan",
    description:
      "Perhitungan zakat aset niaga yang diputar, stok barang, dan keuntungan usaha.",
  },
  {
    id: "fitrah",
    label: "Fitrah",
    description:
      "Perhitungan zakat fitrah berdasarkan jumlah jiwa dalam bentuk uang atau beras.",
  },
  {
    id: "pertanian",
    label: "Pertanian",
    description:
      "Perhitungan zakat hasil panen gabah atau beras sesuai sistem pengairan lahan.",
  },
];

const INITIAL_PENGHASILAN: PenghasilanInput = {
  period: "bulanan",
  gajiPokok: 12_000_000,
  penghasilanTambahan: 0,
  kebutuhanPokok: 0,
  utangJatuhTempo: 0,
};

const INITIAL_MAAL: MaalInput = {
  tabunganDeposito: 150_000_000,
  uangTunai: 0,
  sahamInvestasi: 0,
  piutangLancar: 0,
  utangJatuhTempo: 0,
  sudahHaul: true,
};

const INITIAL_EMAS_PERAK: EmasPerakInput = {
  metalType: "emas",
  beratTotalGram: 100,
  beratDipakaiGram: 10,
  sudahHaul: true,
};

const INITIAL_PERDAGANGAN: PerdaganganInput = {
  modalDiputar: 120_000_000,
  keuntungan: 35_000_000,
  piutangDagang: 0,
  utangDagang: 10_000_000,
  kerugian: 0,
  sudahHaul: true,
};

const INITIAL_FITRAH: FitrahInput = {
  jumlahJiwa: 4,
  metodeBayar: "uang-baznas",
  takaranBerasKg: 2.5,
};

const INITIAL_PERTANIAN: PertanianInput = {
  jenisHasil: "gabah",
  hasilPanenKg: 1000,
  jenisPengairan: "irigasi",
  hargaPerKg: 7_500,
};

const EMPTY_RECORDS: SavedZakatRecord[] = [];

function RubElHizbMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        transform="rotate(45 12 12)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function ZakatApp() {
  const [activeCategory, setActiveCategory] =
    React.useState<ZakatCategory>("penghasilan");
  const [priceConfig, setPriceConfig] = useLocalStorage<PriceConfig>(
    STORAGE_CONFIG_KEY,
    DEFAULT_PRICE_CONFIG,
    migratePriceConfig
  );
  const [savedRecords, setSavedRecords] = useLocalStorage<SavedZakatRecord[]>(
    STORAGE_HISTORY_KEY,
    EMPTY_RECORDS
  );
  const [justSaved, setJustSaved] = React.useState(false);

  const [penghasilan, setPenghasilan] =
    React.useState<PenghasilanInput>(INITIAL_PENGHASILAN);
  const [maal, setMaal] = React.useState<MaalInput>(INITIAL_MAAL);
  const [emasPerak, setEmasPerak] =
    React.useState<EmasPerakInput>(INITIAL_EMAS_PERAK);
  const [perdagangan, setPerdagangan] =
    React.useState<PerdaganganInput>(INITIAL_PERDAGANGAN);
  const [fitrah, setFitrah] = React.useState<FitrahInput>(INITIAL_FITRAH);
  const [pertanian, setPertanian] =
    React.useState<PertanianInput>(INITIAL_PERTANIAN);

  const result = React.useMemo(() => {
    switch (activeCategory) {
      case "penghasilan":
        return calculateZakatPenghasilan(penghasilan, priceConfig);
      case "maal":
        return calculateZakatMaal(maal, priceConfig);
      case "emas-perak":
        return calculateZakatEmasPerak(emasPerak, priceConfig);
      case "perdagangan":
        return calculateZakatPerdagangan(perdagangan, priceConfig);
      case "fitrah":
        return calculateZakatFitrah(fitrah, priceConfig);
      case "pertanian":
        return calculateZakatPertanian(pertanian, priceConfig);
    }
  }, [
    activeCategory,
    penghasilan,
    maal,
    emasPerak,
    perdagangan,
    fitrah,
    pertanian,
    priceConfig,
  ]);

  const handleResetActiveForm = () => {
    switch (activeCategory) {
      case "penghasilan":
        setPenghasilan({
          period: penghasilan.period,
          gajiPokok: 0,
          penghasilanTambahan: 0,
          kebutuhanPokok: 0,
          utangJatuhTempo: 0,
        });
        break;
      case "maal":
        setMaal({
          tabunganDeposito: 0,
          uangTunai: 0,
          sahamInvestasi: 0,
          piutangLancar: 0,
          utangJatuhTempo: 0,
          sudahHaul: true,
        });
        break;
      case "emas-perak":
        setEmasPerak({
          metalType: emasPerak.metalType,
          beratTotalGram: 0,
          beratDipakaiGram: 0,
          sudahHaul: true,
        });
        break;
      case "perdagangan":
        setPerdagangan({
          modalDiputar: 0,
          keuntungan: 0,
          piutangDagang: 0,
          utangDagang: 0,
          kerugian: 0,
          sudahHaul: true,
        });
        break;
      case "fitrah":
        setFitrah({
          jumlahJiwa: 1,
          metodeBayar: "uang-baznas",
          takaranBerasKg: 2.5,
        });
        break;
      case "pertanian":
        setPertanian({
          jenisHasil: pertanian.jenisHasil,
          hasilPanenKg: 0,
          jenisPengairan: pertanian.jenisPengairan,
          hargaPerKg: priceConfig.ricePricePerKg,
        });
        break;
    }
    toast.info("Input formulir direset.");
  };

  const handleSaveRecord = () => {
    if (!result.isWajib) return;
    const newRecord: SavedZakatRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      category: result.category,
      categoryLabel: result.categoryLabel,
      isWajib: result.isWajib,
      zakatAmountRp: result.zakatAmountRp,
      zakatAmountSecondary: result.zakatAmountSecondary,
      summaryNote: result.wajibReason,
    };
    setSavedRecords((prev) => [newRecord, ...prev]);
    setJustSaved(true);
    toast.success(`${result.categoryLabel} disimpan ke ringkasan.`);
    setTimeout(() => setJustSaved(false), 1800);
  };

  const handleDeleteRecord = (id: string) => {
    setSavedRecords((prev) => prev.filter((item) => item.id !== id));
    toast.info("Item dihapus dari ringkasan.");
  };

  const handleClearAllRecords = () => {
    setSavedRecords([]);
    toast.info("Semua ringkasan dibersihkan.");
  };

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === activeCategory)!;
  const nisabTahunan = priceConfig.goldPricePerGram * NISAB_GOLD_GRAMS;
  const nisabBulanan = Math.round(nisabTahunan / 12);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      {/* Deep Mosque Emerald Topbar */}
      <header className="no-print sticky top-0 z-40 border-b border-[#C9A24B]/30 bg-[#0B3B2E] text-[#F7F3E8]">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo-uimsya.png"
              alt="Logo UIMSY"
              className="h-8 w-auto object-contain"
            />
            <span className="text-sm font-semibold tracking-tight text-white">
              Kalkulator Zakat
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {savedRecords.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                nativeButton={false}
                render={<a href="#ringkasan-zakat" />}
                className="h-8 gap-1.5 px-2.5 text-xs text-[#E4EDE9] hover:bg-white/10 hover:text-white"
              >
                <span>Ringkasan</span>
                <Badge className="h-5 bg-[#C9A24B] px-1.5 text-[11px] font-semibold text-[#0B3B2E] hover:bg-[#C9A24B]">
                  {savedRecords.length}
                </Badge>
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              nativeButton={false}
              render={<a href="#panduan-zakat" />}
              className="hidden h-8 px-2.5 text-xs text-[#E4EDE9] hover:bg-white/10 hover:text-white sm:inline-flex"
            >
              Panduan
            </Button>
            <PriceSettingsBar config={priceConfig} onChange={setPriceConfig} />
          </div>
        </div>
      </header>

      {/* Compact Architectural Islamic Strip */}
      <div className="no-print islamic-tile border-b border-[#C9A24B]/30 bg-[#0E4637] text-[#F7F3E8]">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between md:py-6">
          <div className="space-y-1">
            <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Perhitungan Zakat Syariah
            </h1>
            <p className="text-xs text-[#C6D8D0] sm:text-sm">
              Acuan nisab 85g emas:{" "}
              <span className="font-medium text-[#F2DC9B] tabular-nums">
                {formatRupiah(nisabTahunan)}/tahun
              </span>{" "}
              <span className="text-[#C6D8D0]/80">
                ({formatRupiah(nisabBulanan)}/bulan)
              </span>
            </p>
          </div>

          <div className="md:text-right">
            <p
              dir="rtl"
              className="font-arabic text-lg leading-relaxed text-[#DFC076] sm:text-xl"
            >
              خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ
            </p>
            <p className="text-[11px] text-[#C6D8D0]/85">
              QS. At-Taubah: 103 — &ldquo;Ambillah zakat dari sebagian harta
              mereka...&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <main
        id="kalkulator"
        className="mx-auto w-full max-w-5xl flex-1 space-y-8 px-4 py-6 sm:space-y-10 sm:px-6 sm:py-8"
      >
        <section className="no-print space-y-5">
          {/* Clean Horizontal Scrollable Line Tabs with Gold Accent */}
          <Tabs
            value={activeCategory}
            onValueChange={(next) => {
              if (typeof next === "string") {
                setActiveCategory(next as ZakatCategory);
              }
            }}
          >
            <div className="border-b border-border">
              <TabsList
                variant="line"
                className="w-full justify-start gap-4 overflow-x-auto p-0 group-data-horizontal/tabs:h-10 sm:gap-6"
              >
                {CATEGORIES.map((cat) => (
                  <TabsTrigger
                    key={cat.id}
                    value={cat.id}
                    className="flex-none px-0.5 pb-2.5 text-sm font-medium data-active:text-primary after:bg-[#B88A2E]"
                  >
                    {cat.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
          </Tabs>

          {/* Split Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            <Card className="gap-0 py-0 shadow-xs lg:col-span-7">
              <CardHeader className="block border-b p-5 sm:p-6">
                <CardTitle className="text-base font-semibold text-foreground">
                  Zakat {activeCategoryMeta.label}
                </CardTitle>
                <CardDescription className="mt-1 text-xs sm:text-sm">
                  {activeCategoryMeta.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="p-5 sm:p-6">
                {activeCategory === "penghasilan" && (
                  <PenghasilanForm
                    value={penghasilan}
                    onChange={setPenghasilan}
                  />
                )}
                {activeCategory === "maal" && (
                  <MaalForm value={maal} onChange={setMaal} />
                )}
                {activeCategory === "emas-perak" && (
                  <EmasPerakForm value={emasPerak} onChange={setEmasPerak} />
                )}
                {activeCategory === "perdagangan" && (
                  <PerdaganganForm
                    value={perdagangan}
                    onChange={setPerdagangan}
                  />
                )}
                {activeCategory === "fitrah" && (
                  <FitrahForm
                    value={fitrah}
                    onChange={setFitrah}
                    config={priceConfig}
                  />
                )}
                {activeCategory === "pertanian" && (
                  <PertanianForm value={pertanian} onChange={setPertanian} />
                )}
              </CardContent>
            </Card>

            <div className="lg:col-span-5">
              <ZakatResultCard
                result={result}
                onSaveRecord={handleSaveRecord}
                onResetForm={handleResetActiveForm}
                justSaved={justSaved}
              />
            </div>
          </div>
        </section>

        {/* Saved Summary */}
        <ZakatHistorySection
          records={savedRecords}
          onDelete={handleDeleteRecord}
          onClearAll={handleClearAllRecords}
        />

        <Separator className="no-print" />

        {/* Educational Guide */}
        <ZakatGuideSection />
      </main>

      {/* Footer */}
      <footer className="no-print mt-12 border-t border-border bg-card/60">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-2">
            <RubElHizbMark className="size-4 text-[#B88A2E]" />
            <span>
              Kalkulator Zakat — Standar nisab BAZNAS &amp; Fatwa MUI.
            </span>
          </div>
          <p>
            Untuk kondisi harta khusus, konsultasikan dengan amil zakat
            setempat.
          </p>
        </div>
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-2">
            <img
              src="/logo-uimsya.png"
              alt="Logo UIMSY"
              className="h-6 w-auto object-contain"
            />
          </div>
          <p>
            Copyright by Zulia Dwi Nur Cahyani — Mahasiswa Tadris Matematika
            Universitas KH. Mukhtar Syafaat
          </p>
        </div>
      </footer>
    </div>
  );
}
