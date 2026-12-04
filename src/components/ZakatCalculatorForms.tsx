"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatRupiah } from "@/lib/zakat/format";
import {
  EmasPerakInput,
  FitrahInput,
  MaalInput,
  PenghasilanInput,
  PerdaganganInput,
  PertanianInput,
  PriceConfig,
} from "@/lib/zakat/types";
import { CurrencyInput } from "./CurrencyInput";

interface HaulToggleProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

function HaulToggle({
  id,
  checked,
  onChange,
  label = "Harta ini sudah dimiliki selama genap 1 tahun Hijriah (Haul)",
}: HaulToggleProps) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border bg-muted/40 p-3.5 sm:p-4">
      <div className="min-w-0 flex-1 space-y-1">
        <Label
          htmlFor={id}
          className="cursor-pointer text-sm leading-snug font-semibold"
        >
          {label}
        </Label>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Syarat wajib zakat maal, emas/perak, dan perdagangan adalah mencapai
          nisab dan haul (1 tahun).
        </p>
      </div>
      <Switch
        id={id}
        checked={checked}
        onCheckedChange={(next) => onChange(Boolean(next))}
        className="mt-0.5 shrink-0"
      />
    </div>
  );
}

export function PenghasilanForm({
  value,
  onChange,
}: {
  value: PenghasilanInput;
  onChange: (next: PenghasilanInput) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label className="text-sm font-semibold">Periode Perhitungan</Label>
        <Tabs
          value={value.period}
          onValueChange={(next) => {
            if (next === "bulanan" || next === "tahunan") {
              onChange({ ...value, period: next });
            }
          }}
        >
          <TabsList className="grid w-full grid-cols-2 group-data-horizontal/tabs:h-10">
            <TabsTrigger value="bulanan" className="font-semibold">
              Per Bulan
            </TabsTrigger>
            <TabsTrigger value="tahunan" className="font-semibold">
              Per Tahun
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <CurrencyInput
          id="gaji-pokok"
          label={`Gaji / Penghasilan ${value.period === "bulanan" ? "Bulanan" : "Tahunan"}`}
          value={value.gajiPokok}
          onChange={(gajiPokok) => onChange({ ...value, gajiPokok })}
          hint="Penghasilan rutin dari profesi atau pekerjaan"
        />
        <CurrencyInput
          id="penghasilan-tambahan"
          label="Bonus, THR & Penghasilan Lain"
          value={value.penghasilanTambahan}
          onChange={(penghasilanTambahan) =>
            onChange({ ...value, penghasilanTambahan })
          }
          hint="Tunjangan, komisi, proyek sampingan, dll."
        />
      </div>

      <Separator />

      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Pengurang (Opsional)
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <CurrencyInput
            id="kebutuhan-pokok"
            label="Pengeluaran Kebutuhan Pokok"
            value={value.kebutuhanPokok}
            onChange={(kebutuhanPokok) => onChange({ ...value, kebutuhanPokok })}
            hint="Kosongkan jika menghitung dari penghasilan bruto"
          />
          <CurrencyInput
            id="utang-penghasilan"
            label="Cicilan / Utang Jatuh Tempo"
            value={value.utangJatuhTempo}
            onChange={(utangJatuhTempo) =>
              onChange({ ...value, utangJatuhTempo })
            }
            hint={`Cicilan wajib pada ${value.period === "bulanan" ? "bulan" : "tahun"} berjalan`}
          />
        </div>
      </div>
    </div>
  );
}

export function MaalForm({
  value,
  onChange,
}: {
  value: MaalInput;
  onChange: (next: MaalInput) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <CurrencyInput
          id="tabungan"
          label="Tabungan, Giro & Deposito"
          value={value.tabunganDeposito}
          onChange={(tabunganDeposito) =>
            onChange({ ...value, tabunganDeposito })
          }
          hint="Total saldo simpanan di bank"
        />
        <CurrencyInput
          id="uang-tunai"
          label="Uang Tunai & E-Wallet"
          value={value.uangTunai}
          onChange={(uangTunai) => onChange({ ...value, uangTunai })}
          hint="Uang kas yang disimpan di luar bank"
        />
        <CurrencyInput
          id="saham-investasi"
          label="Saham, Reksadana & Surat Berharga"
          value={value.sahamInvestasi}
          onChange={(sahamInvestasi) => onChange({ ...value, sahamInvestasi })}
          hint="Nilai pasar aset investasi saat ini"
        />
        <CurrencyInput
          id="piutang-lancar"
          label="Piutang Lancar"
          value={value.piutangLancar}
          onChange={(piutangLancar) => onChange({ ...value, piutangLancar })}
          hint="Piutang yang diperkirakan pasti kembali"
        />
      </div>

      <Separator />

      <div className="space-y-4">
        <CurrencyInput
          id="utang-maal"
          label="Utang Jangka Pendek / Jatuh Tempo"
          value={value.utangJatuhTempo}
          onChange={(utangJatuhTempo) =>
            onChange({ ...value, utangJatuhTempo })
          }
          hint="Utang yang wajib segera dilunasi dalam waktu dekat"
        />

        <HaulToggle
          id="haul-maal"
          checked={value.sudahHaul}
          onChange={(sudahHaul) => onChange({ ...value, sudahHaul })}
        />
      </div>
    </div>
  );
}

export function EmasPerakForm({
  value,
  onChange,
}: {
  value: EmasPerakInput;
  onChange: (next: EmasPerakInput) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label className="text-sm font-semibold">Jenis Logam Mulia</Label>
        <Tabs
          value={value.metalType}
          onValueChange={(next) => {
            if (next === "emas" || next === "perak") {
              onChange({ ...value, metalType: next });
            }
          }}
        >
          <TabsList className="grid w-full grid-cols-2 group-data-horizontal/tabs:h-10">
            <TabsTrigger value="emas" className="text-xs font-semibold sm:text-sm">
              Emas (Nisab 85g)
            </TabsTrigger>
            <TabsTrigger value="perak" className="text-xs font-semibold sm:text-sm">
              Perak (Nisab 595g)
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <CurrencyInput
          id="berat-total"
          label={`Total Berat ${value.metalType === "emas" ? "Emas" : "Perak"} Dimiliki`}
          value={value.beratTotalGram}
          onChange={(beratTotalGram) => onChange({ ...value, beratTotalGram })}
          prefix=""
          suffix="gram"
          allowDecimal
          hint="Termasuk logam mulia batangan & perhiasan"
        />
        <CurrencyInput
          id="berat-dipakai"
          label="Perhiasan yang Dipakai Sehari-hari"
          value={value.beratDipakaiGram}
          onChange={(beratDipakaiGram) =>
            onChange({ ...value, beratDipakaiGram })
          }
          prefix=""
          suffix="gram"
          allowDecimal
          hint="Pengurang: perhiasan yang rutin dipakai wajar"
        />
      </div>

      <HaulToggle
        id="haul-emas"
        checked={value.sudahHaul}
        onChange={(sudahHaul) => onChange({ ...value, sudahHaul })}
        label={`Kepemilikan ${value.metalType === "emas" ? "emas" : "perak"} sudah genap 1 tahun Hijriah (Haul)`}
      />
    </div>
  );
}

export function PerdaganganForm({
  value,
  onChange,
}: {
  value: PerdaganganInput;
  onChange: (next: PerdaganganInput) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <CurrencyInput
          id="modal-diputar"
          label="Modal Diputar / Nilai Stok Barang"
          value={value.modalDiputar}
          onChange={(modalDiputar) => onChange({ ...value, modalDiputar })}
          hint="Nilai barang dagangan siap jual & kas usaha"
        />
        <CurrencyInput
          id="keuntungan"
          label="Keuntungan Bersih Usaha"
          value={value.keuntungan}
          onChange={(keuntungan) => onChange({ ...value, keuntungan })}
          hint="Laba yang diperoleh selama 1 tahun berjalan"
        />
        <CurrencyInput
          id="piutang-dagang"
          label="Piutang Dagang Lancar"
          value={value.piutangDagang}
          onChange={(piutangDagang) => onChange({ ...value, piutangDagang })}
          hint="Tagihan ke pelanggan yang pasti tertagih"
        />
        <CurrencyInput
          id="utang-dagang"
          label="Utang Dagang Jatuh Tempo"
          value={value.utangDagang}
          onChange={(utangDagang) => onChange({ ...value, utangDagang })}
          hint="Kewajiban ke supplier atau utang usaha"
        />
      </div>

      <CurrencyInput
        id="kerugian-dagang"
        label="Kerugian Usaha (Jika Ada)"
        value={value.kerugian}
        onChange={(kerugian) => onChange({ ...value, kerugian })}
        hint="Mengurangi total aset niaga kena zakat"
      />

      <HaulToggle
        id="haul-perdagangan"
        checked={value.sudahHaul}
        onChange={(sudahHaul) => onChange({ ...value, sudahHaul })}
        label="Usaha perdagangan sudah berjalan genap 1 tahun Hijriah (Haul)"
      />
    </div>
  );
}

export function FitrahForm({
  value,
  onChange,
  config,
}: {
  value: FitrahInput;
  onChange: (next: FitrahInput) => void;
  config: PriceConfig;
}) {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="jumlah-jiwa" className="text-sm font-semibold">
          Jumlah Jiwa / Anggota Keluarga
        </Label>
        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="icon-lg"
            aria-label="Kurangi jiwa"
            onClick={() =>
              onChange({
                ...value,
                jumlahJiwa: Math.max(1, value.jumlahJiwa - 1),
              })
            }
          >
            <Minus className="size-4" />
          </Button>
          <Input
            id="jumlah-jiwa"
            type="number"
            min={1}
            max={100}
            value={value.jumlahJiwa}
            onChange={(e) =>
              onChange({
                ...value,
                jumlahJiwa: Math.max(
                  0,
                  Number.parseInt(e.target.value, 10) || 0
                ),
              })
            }
            className="h-9 w-24 text-center text-base font-bold tabular-nums"
          />
          <Button
            type="button"
            variant="outline"
            size="icon-lg"
            aria-label="Tambah jiwa"
            onClick={() =>
              onChange({ ...value, jumlahJiwa: value.jumlahJiwa + 1 })
            }
          >
            <Plus className="size-4" />
          </Button>
          <span className="text-sm text-muted-foreground">jiwa</span>
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-semibold">Metode Penunaian</Label>
        <RadioGroup
          value={value.metodeBayar}
          onValueChange={(next) => {
            if (
              next === "uang-baznas" ||
              next === "uang-beras" ||
              next === "beras"
            ) {
              onChange({ ...value, metodeBayar: next });
            }
          }}
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
        >
          {[
            {
              id: "uang-baznas" as const,
              title: "Uang (BAZNAS)",
              desc: `${formatRupiah(config.fitrahNominalPerPerson)} / jiwa`,
            },
            {
              id: "uang-beras" as const,
              title: "Uang (Harga Beras)",
              desc: `${value.takaranBerasKg} kg × ${formatRupiah(config.ricePricePerKg)}`,
            },
            {
              id: "beras" as const,
              title: "Beras Fisik",
              desc: `${value.takaranBerasKg} kg (±3,5 L) / jiwa`,
            },
          ].map((opt) => (
            <Label
              key={opt.id}
              htmlFor={`fitrah-${opt.id}`}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-all ${
                value.metodeBayar === opt.id
                  ? "border-primary bg-accent/60 ring-2 ring-primary/15"
                  : "border-border bg-card hover:bg-muted/40"
              }`}
            >
              <RadioGroupItem
                id={`fitrah-${opt.id}`}
                value={opt.id}
                className="mt-0.5 shrink-0"
              />
              <div className="min-w-0 space-y-0.5">
                <span className="block text-sm font-semibold text-foreground">
                  {opt.title}
                </span>
                <span className="block text-xs font-normal leading-snug text-muted-foreground">
                  {opt.desc}
                </span>
              </div>
            </Label>
          ))}
        </RadioGroup>
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-semibold">
          Takaran Beras per Jiwa (1 Sha&apos;)
        </Label>
        <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
          {[2.5, 2.7, 3.0].map((kg) => (
            <Button
              key={kg}
              type="button"
              size="sm"
              variant={value.takaranBerasKg === kg ? "default" : "outline"}
              onClick={() => onChange({ ...value, takaranBerasKg: kg })}
              className="h-9 text-xs sm:text-sm"
            >
              {kg} kg
              {kg === 2.5 && (
                <span className="hidden sm:inline"> (BAZNAS)</span>
              )}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PertanianForm({
  value,
  onChange,
}: {
  value: PertanianInput;
  onChange: (next: PertanianInput) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label className="text-sm font-semibold">Jenis Hasil Panen</Label>
        <Tabs
          value={value.jenisHasil}
          onValueChange={(next) => {
            if (next === "gabah" || next === "beras") {
              onChange({ ...value, jenisHasil: next });
            }
          }}
        >
          <TabsList className="grid w-full grid-cols-2 group-data-horizontal/tabs:h-10">
            <TabsTrigger value="gabah" className="text-xs font-semibold sm:text-sm">
              Gabah (653 kg)
            </TabsTrigger>
            <TabsTrigger value="beras" className="text-xs font-semibold sm:text-sm">
              Beras (520 kg)
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-semibold">Sistem Pengairan Lahan</Label>
        <RadioGroup
          value={value.jenisPengairan}
          onValueChange={(next) => {
            if (next === "alami" || next === "irigasi") {
              onChange({ ...value, jenisPengairan: next });
            }
          }}
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
        >
          {[
            {
              id: "alami" as const,
              title: "Alami / Tadah Hujan (10%)",
              desc: "Diairi air hujan, sungai alami, atau mata air tanpa biaya pompa",
            },
            {
              id: "irigasi" as const,
              title: "Irigasi Berbayar / Pompa (5%)",
              desc: "Menggunakan pompa air, saluran irigasi berbayar, atau biaya angkut",
            },
          ].map((opt) => (
            <Label
              key={opt.id}
              htmlFor={`pengairan-${opt.id}`}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-all ${
                value.jenisPengairan === opt.id
                  ? "border-primary bg-accent/60 ring-2 ring-primary/15"
                  : "border-border bg-card hover:bg-muted/40"
              }`}
            >
              <RadioGroupItem
                id={`pengairan-${opt.id}`}
                value={opt.id}
                className="mt-0.5 shrink-0"
              />
              <div className="min-w-0 space-y-0.5">
                <span className="block text-sm font-semibold text-foreground">
                  {opt.title}
                </span>
                <span className="block text-xs font-normal leading-snug text-muted-foreground">
                  {opt.desc}
                </span>
              </div>
            </Label>
          ))}
        </RadioGroup>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <CurrencyInput
          id="hasil-panen"
          label={`Total Hasil Panen (${value.jenisHasil === "gabah" ? "Gabah" : "Beras"})`}
          value={value.hasilPanenKg}
          onChange={(hasilPanenKg) => onChange({ ...value, hasilPanenKg })}
          prefix=""
          suffix="kg"
          allowDecimal
          hint="Total berat hasil panen bersih"
        />
        <CurrencyInput
          id="harga-panen"
          label={`Harga ${value.jenisHasil === "gabah" ? "Gabah" : "Beras"} per kg`}
          value={value.hargaPerKg}
          onChange={(hargaPerKg) => onChange({ ...value, hargaPerKg })}
          hint="Untuk estimasi nilai uang (opsional)"
        />
      </div>
    </div>
  );
}
