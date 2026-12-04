"use client";

import React from "react";
import { Check, Copy, Printer, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatRupiah } from "@/lib/zakat/format";
import { SavedZakatRecord } from "@/lib/zakat/types";

interface ZakatHistorySectionProps {
  records: SavedZakatRecord[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export function ZakatHistorySection({
  records,
  onDelete,
  onClearAll,
}: ZakatHistorySectionProps) {
  const [copiedAll, setCopiedAll] = React.useState(false);

  const totalRp = records.reduce((acc, rec) => acc + rec.zakatAmountRp, 0);

  const handleCopyAll = async () => {
    const lines = [
      "Ringkasan Kewajiban Zakat",
      ...records.map(
        (rec, idx) =>
          `${idx + 1}. ${rec.categoryLabel}: ${formatRupiah(rec.zakatAmountRp)}${
            rec.zakatAmountSecondary ? ` (${rec.zakatAmountSecondary})` : ""
          }`
      ),
      "---",
      `Total Zakat: ${formatRupiah(totalRp)}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopiedAll(true);
      toast.success("Ringkasan zakat disalin.");
      setTimeout(() => setCopiedAll(false), 2000);
    } catch {
      toast.error("Gagal menyalin ringkasan.");
    }
  };

  if (records.length === 0) {
    return null;
  }

  return (
    <section id="ringkasan-zakat" className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Ringkasan Tersimpan
          </h2>
          <p className="text-sm text-muted-foreground">
            Akumulasi dari {records.length} perhitungan zakat Anda.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCopyAll}
            className="h-8 gap-1.5 bg-card text-xs"
          >
            {copiedAll ? (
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
            onClick={() => window.print()}
            className="h-8 gap-1.5 bg-card text-xs"
          >
            <Printer className="size-3.5" />
            Cetak
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="size-3.5" />
            Hapus Semua
          </Button>
        </div>
      </div>

      <Card className="gap-0 overflow-hidden py-0 shadow-xs">
        {/* Mobile list */}
        <div className="divide-y sm:hidden">
          {records.map((rec) => (
            <div key={rec.id} className="space-y-1.5 p-4">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-foreground">
                  {rec.categoryLabel}
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => onDelete(rec.id)}
                  aria-label={`Hapus ${rec.categoryLabel}`}
                  className="no-print shrink-0 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {rec.summaryNote}
              </p>
              <div className="flex items-baseline justify-between pt-1">
                <span className="text-xs text-muted-foreground">
                  {rec.zakatAmountSecondary ?? "Nominal"}
                </span>
                <span className="text-sm font-semibold text-primary tabular-nums">
                  {formatRupiah(rec.zakatAmountRp)}
                </span>
              </div>
            </div>
          ))}
          <Separator />
          <div className="flex items-baseline justify-between bg-[#0B3B2E] p-4 text-[#F7F3E8]">
            <span className="text-sm font-medium">Total Zakat</span>
            <span className="text-lg font-semibold text-[#F2DC9B] tabular-nums">
              {formatRupiah(totalRp)}
            </span>
          </div>
        </div>

        {/* Tablet & Desktop table */}
        <div className="hidden sm:block">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead className="px-5">Jenis Zakat</TableHead>
                <TableHead className="px-5 text-right">Nominal</TableHead>
                <TableHead className="no-print w-12 px-4 text-right" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {records.map((rec) => (
                <TableRow key={rec.id}>
                  <TableCell className="px-5 py-3.5 whitespace-normal">
                    <p className="text-sm font-medium text-foreground">
                      {rec.categoryLabel}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {rec.summaryNote}
                    </p>
                  </TableCell>
                  <TableCell className="px-5 py-3.5 text-right align-top">
                    <p className="text-sm font-semibold text-primary tabular-nums">
                      {formatRupiah(rec.zakatAmountRp)}
                    </p>
                    {rec.zakatAmountSecondary && (
                      <p className="text-xs text-muted-foreground">
                        {rec.zakatAmountSecondary}
                      </p>
                    )}
                  </TableCell>
                  <TableCell className="no-print px-4 py-3.5 text-right align-top">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      onClick={() => onDelete(rec.id)}
                      aria-label={`Hapus ${rec.categoryLabel}`}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow className="bg-[#0B3B2E] text-[#F7F3E8] hover:bg-[#0B3B2E]">
                <TableCell className="px-5 py-3.5 text-sm font-semibold">
                  Total Kewajiban Zakat
                </TableCell>
                <TableCell
                  colSpan={2}
                  className="px-5 py-3.5 text-right text-lg font-semibold text-[#F2DC9B] tabular-nums"
                >
                  {formatRupiah(totalRp)}
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </div>
      </Card>
    </section>
  );
}
