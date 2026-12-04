"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  EIGHT_ASNAF,
  NIAT_ZAKAT_LIST,
  ZAKAT_FAQ,
  ZAKAT_REFERENCES,
} from "@/lib/zakat/guide-data";

const REFERENCE_GROUPS = ["Al-Qur'an", "Hadits", "Fatwa & Regulasi"] as const;

export function ZakatGuideSection() {
  return (
    <section id="panduan-zakat" className="no-print space-y-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Panduan &amp; Referensi Syariah
          </h2>
          <p className="text-sm text-muted-foreground">
            Bacaan niat zakat, 8 golongan penerima (asnaf), ketentuan, dan
            daftar rujukan resmi.
          </p>
        </div>
        <span
          dir="rtl"
          className="font-arabic text-base text-[#A37720]"
          aria-hidden="true"
        >
          الزكاة طهرة للمال
        </span>
      </div>

      <Tabs defaultValue="niat" className="gap-4">
        <div className="border-b border-border">
          <TabsList
            variant="line"
            className="w-full justify-start gap-5 overflow-x-auto p-0 group-data-horizontal/tabs:h-10"
          >
            <TabsTrigger
              value="niat"
              className="flex-none px-0.5 pb-2.5 text-sm data-active:text-primary after:bg-[#B88A2E]"
            >
              Niat Zakat
            </TabsTrigger>
            <TabsTrigger
              value="asnaf"
              className="flex-none px-0.5 pb-2.5 text-sm data-active:text-primary after:bg-[#B88A2E]"
            >
              8 Golongan Asnaf
            </TabsTrigger>
            <TabsTrigger
              value="faq"
              className="flex-none px-0.5 pb-2.5 text-sm data-active:text-primary after:bg-[#B88A2E]"
            >
              Ketentuan &amp; FAQ
            </TabsTrigger>
            <TabsTrigger
              value="referensi"
              className="flex-none px-0.5 pb-2.5 text-sm data-active:text-primary after:bg-[#B88A2E]"
            >
              Daftar Rujukan
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="niat" className="mt-0">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {NIAT_ZAKAT_LIST.map((niat) => (
              <Card
                key={niat.id}
                className="flex flex-col justify-between gap-4 border-t-2 border-t-[#B88A2E]/60 p-5 shadow-xs"
              >
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-primary">
                    {niat.title}
                  </h3>
                  <p
                    dir="rtl"
                    className="font-arabic text-right text-xl leading-loose text-[#0B3B2E] sm:text-2xl"
                  >
                    {niat.arabic}
                  </p>
                </div>
                <div className="space-y-2">
                  <Separator />
                  <p className="pt-2 text-xs italic leading-relaxed text-foreground/85">
                    &ldquo;{niat.latin}&rdquo;
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {niat.translation}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="asnaf" className="mt-0 space-y-3">
          <p className="text-xs text-muted-foreground sm:text-sm">
            Berdasarkan{" "}
            <strong className="font-semibold text-foreground">
              QS. At-Taubah ayat 60
            </strong>
            , berikut 8 golongan yang berhak menerima penyaluran zakat:
          </p>
          <Card className="gap-0 overflow-hidden py-0 shadow-xs">
            <div className="grid grid-cols-1 divide-y sm:grid-cols-2 sm:divide-y-0">
              {EIGHT_ASNAF.map((asnaf, index) => (
                <div
                  key={asnaf.number}
                  className={`flex flex-col gap-1.5 p-4 sm:p-5 ${
                    index >= 2 ? "sm:border-t" : ""
                  } ${index % 2 === 1 ? "sm:border-l" : ""}`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-semibold text-[#A37720] tabular-nums">
                        {String(asnaf.number).padStart(2, "0")}
                      </span>
                      <h3 className="text-sm font-semibold text-foreground">
                        {asnaf.name}
                      </h3>
                    </div>
                    <span className="font-arabic text-lg text-[#0B3B2E]">
                      {asnaf.arabic}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {asnaf.description}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="faq" className="mt-0">
          <Card className="gap-0 px-5 py-1 shadow-xs">
            <Accordion>
              {ZAKAT_FAQ.map((item, idx) => (
                <AccordionItem key={idx} value={`faq-${idx}`}>
                  <AccordionTrigger className="py-4 text-left text-sm font-medium text-foreground hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </TabsContent>

        <TabsContent value="referensi" className="mt-0 space-y-5">
          {REFERENCE_GROUPS.map((group) => {
            const items = ZAKAT_REFERENCES.filter((ref) => ref.group === group);
            return (
              <div key={group} className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#A37720]">
                  {group}
                </h3>
                <Card className="gap-0 divide-y overflow-hidden py-0 shadow-xs">
                  {items.map((ref) => (
                    <div
                      key={ref.id}
                      className="flex flex-col gap-1.5 p-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:p-5"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-semibold text-primary">
                            {ref.citation}
                          </span>
                          <span className="text-muted-foreground">·</span>
                          <h4 className="text-sm font-semibold text-foreground">
                            {ref.title}
                          </h4>
                        </div>
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {ref.summary}
                        </p>
                      </div>
                      <Badge
                        variant="secondary"
                        className="w-fit shrink-0 text-[11px] font-medium"
                      >
                        {ref.appliesTo}
                      </Badge>
                    </div>
                  ))}
                </Card>
              </div>
            );
          })}
        </TabsContent>
      </Tabs>
    </section>
  );
}
