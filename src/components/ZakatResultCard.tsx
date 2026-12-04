"use client";

import React from "react";
import { BookmarkPlus, Check, Copy, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatNumber, formatRupiah } from "@/lib/zakat/format";
import { ZakatCalculationResult } from "@/lib/zakat/types";

interface ZakatResultCardProps {
  result: ZakatCalculationResult;
  onSaveRecord: () => void;
  onResetForm: () => void;
  justSaved: boolean;
}

export function ZakatResultCard({
  result,
  onSaveRecord,
  onResetForm,
  justSaved,
}: ZakatResultCardProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    const lines = [
      `Perhitungan ${result.categoryLabel}`,
      `Status: ${result.isWajib ? "Wajib Zakat" : "Belum Wajib Zakat"}`,
      `Nominal Zakat: ${formatRupiah(result.zakatAmountRp)}${
        result.zakatAmountSecondary ? ` (${result.zakatAmountSecondary})` : ""
      }`,
      "",
      "Rincian:",
      ...result.breakdown.map((item) => `- ${item.label}: ${item.value}`),
      "",
      `Catatan: ${result.wajibReason}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      toast.success("Rincian perhitungan disalin.");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Gagal menyalin ke clipboard.");
    }
  };

  const nisabLabel =
    result.nisabUnit === "Rp"
      ? formatRupiah(result.nisabThreshold)
      : `${formatNumber(result.nisabThreshold)} ${result.nisabUnit}`;

  const baseLabel =
    result.nisabUnit === "Rp"
      ? formatRupiah(result.taxableBase)
      : `${formatNumber(result.taxableBase)} ${result.nisabUnit}`;

  return (
    <Card className="gap-0 overflow-hidden py-0 shadow-xs lg:sticky lg:top-20">
      {/* Deep Mosque Emerald Summary Panel */}
      <CardHeader className="islamic-tile block space-y-4 border-b border-[#C9A24B]/30 bg-[#0B3B2E] p-5 text-[#F7F3E8] sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#D5E2DC]">
            {result.categoryLabel}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
              result.isWajib
                ? "border-[#C9A24B]/50 bg-[#C9A24B]/15 text-[#F2DC9B]"
                : "border-white/20 bg-white/10 text-[#D5E2DC]"
            }`}
          >
            <span
              className={`size-1.5 rounded-full ${
                result.isWajib ? "bg-[#DFC076]" : "bg-[#D5E2DC]/60"
              }`}
            />
            {result.isWajib ? "Wajib Zakat" : "Belum Wajib"}
          </span>
        </div>

        <div>
          <p className="text-xs text-[#C6D8D0]">Estimasi Zakat Ditunaikan</p>
          <p className="mt-1 break-words text-3xl font-semibold tracking-tight text-white tabular-nums sm:text-4xl">
            {formatRupiah(result.zakatAmountRp)}
          </p>
          {result.zakatAmountSecondary && (
            <p className="mt-1 text-xs font-medium text-[#DFC076]">
              Setara {result.zakatAmountSecondary}
            </p>
          )}
        </div>

        {result.category !== "fitrah" && (
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#C6D8D0]">Progres terhadap nisab</span>
              <span className="font-medium text-[#F2DC9B] tabular-nums">
                {result.nisabProgressPercent}%
              </span>
            </div>
            <Progress
              value={result.nisabProgressPercent}
              className="gap-0 [&_[data-slot=progress-track]]:h-1.5 [&_[data-slot=progress-track]]:bg-white/15 [&_[data-slot=progress-indicator]]:bg-[#C9A24B]"
            />
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-[11px] text-[#C6D8D0]/85 tabular-nums">
              <span>Dasar: {baseLabel}</span>
              <span>Nisab: {nisabLabel}</span>
            </div>
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-4 p-5 sm:p-6">
        <dl className="divide-y divide-border/70 text-sm">
          {result.breakdown.map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="flex items-baseline justify-between gap-4 py-2 first:pt-0 last:pb-0"
            >
              <dt
                className={
                  item.isHighlight
                    ? "text-xs font-semibold text-foreground sm:text-sm"
                    : "text-xs text-muted-foreground sm:text-sm"
                }
              >
                {item.label}
              </dt>
              <dd
                className={`shrink-0 text-right text-xs tabular-nums sm:text-sm ${
                  item.isHighlight
                    ? "font-semibold text-primary"
                    : item.isDeduction
                      ? "text-destructive"
                      : "font-medium text-foreground"
                }`}
              >
                {item.value}
              </dd>
            </div>
          ))}
          {result.ratePercent > 0 && (
            <div className="flex items-baseline justify-between gap-4 py-2 last:pb-0">
              <dt className="text-xs text-muted-foreground sm:text-sm">
                Kadar Zakat
              </dt>
              <dd className="shrink-0 text-right text-xs font-medium text-foreground tabular-nums sm:text-sm">
                {formatNumber(result.ratePercent)}%
              </dd>
            </div>
          )}
        </dl>

        <p className="rounded-lg border border-border/70 bg-muted/50 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
          {result.wajibReason}
        </p>
      </CardContent>

      <CardFooter className="flex flex-col gap-2 border-t bg-muted/25 p-5 sm:px-6 sm:py-4">
        <Button
          type="button"
          onClick={onSaveRecord}
          disabled={!result.isWajib}
          className="h-9 w-full gap-1.5 font-medium"
        >
          {justSaved ? (
            <>
              <Check className="size-4" />
              Tersimpan di Ringkasan
            </>
          ) : (
            <>
              <BookmarkPlus className="size-4" />
              Simpan ke Ringkasan
            </>
          )}
        </Button>

        <div className="grid w-full grid-cols-2 gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="h-8 gap-1.5 bg-card text-xs"
          >
            {copied ? (
              <>
                <Check className="size-3.5 text-primary" />
                Tersalin
              </>
            ) : (
              <>
                <Copy className="size-3.5" />
                Salin
              </>
            )}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onResetForm}
            className="h-8 gap-1.5 bg-card text-xs"
          >
            <RotateCcw className="size-3.5" />
            Reset
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
