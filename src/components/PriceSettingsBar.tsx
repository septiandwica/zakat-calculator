"use client";

import React from "react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { NISAB_GOLD_GRAMS } from "@/lib/zakat/calculator";
import { formatRupiah } from "@/lib/zakat/format";
import { DEFAULT_PRICE_CONFIG, PriceConfig } from "@/lib/zakat/types";
import { CurrencyInput } from "./CurrencyInput";

interface PriceSettingsDialogProps {
  config: PriceConfig;
  onChange: (next: PriceConfig) => void;
}

export function PriceSettingsBar({ config, onChange }: PriceSettingsDialogProps) {
  const nisabTahunan = config.goldPricePerGram * NISAB_GOLD_GRAMS;
  const nisabBulanan = Math.round(nisabTahunan / 12);

  const handleReset = () => {
    onChange(DEFAULT_PRICE_CONFIG);
    toast.success("Harga acuan dikembalikan ke default.");
  };

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 border-[#C9A24B]/40 bg-white/10 text-xs font-medium text-[#F7F3E8] hover:bg-white/15 hover:text-white"
          />
        }
      >
        <SlidersHorizontal className="size-3.5 text-[#DFC076]" />
        <span className="hidden sm:inline">Emas</span>
        <span className="tabular-nums">
          {formatRupiah(config.goldPricePerGram)}/g
        </span>
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Pengaturan Harga Acuan</DialogTitle>
          <DialogDescription>
            Sesuaikan harga emas, perak, dan beras terkini. Nilai nisab akan
            diperbarui otomatis dan tersimpan di browser Anda.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-4 py-2 sm:grid-cols-2">
          <CurrencyInput
            id="gold-price"
            label="Emas 24K / gram"
            value={config.goldPricePerGram}
            onChange={(goldPricePerGram) =>
              onChange({ ...config, goldPricePerGram })
            }
            hint="Nisab 85 gram emas"
          />
          <CurrencyInput
            id="silver-price"
            label="Perak / gram"
            value={config.silverPricePerGram}
            onChange={(silverPricePerGram) =>
              onChange({ ...config, silverPricePerGram })
            }
            hint="Nisab 595 gram perak"
          />
          <CurrencyInput
            id="rice-price"
            label="Beras / kg"
            value={config.ricePricePerKg}
            onChange={(ricePricePerKg) =>
              onChange({ ...config, ricePricePerKg })
            }
            hint="Acuan Fitrah & Pertanian"
          />
          <CurrencyInput
            id="fitrah-nominal"
            label="Fitrah Tunai / jiwa"
            value={config.fitrahNominalPerPerson}
            onChange={(fitrahNominalPerPerson) =>
              onChange({ ...config, fitrahNominalPerPerson })
            }
            hint="Standar BAZNAS daerah"
          />
        </div>

        <Separator />

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>
            Nisab 85g:{" "}
            <strong className="font-semibold text-foreground tabular-nums">
              {formatRupiah(nisabTahunan)}/thn
            </strong>{" "}
            ({formatRupiah(nisabBulanan)}/bln)
          </span>
        </div>

        <DialogFooter className="sm:justify-between">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="gap-1.5 text-xs text-muted-foreground"
          >
            <RotateCcw className="size-3.5" />
            Reset Default
          </Button>
          <DialogClose render={<Button size="sm" />}>Selesai</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
