"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  formatNumber,
  parseDecimalInput,
  parseFormattedNumber,
} from "@/lib/zakat/format";

interface CurrencyInputProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  hint?: string;
  placeholder?: string;
  prefix?: string;
  suffix?: string;
  allowDecimal?: boolean;
}

export function CurrencyInput({
  id,
  label,
  value,
  onChange,
  hint,
  placeholder = "0",
  prefix = "Rp",
  suffix,
  allowDecimal = false,
}: CurrencyInputProps) {
  const [isFocused, setIsFocused] = React.useState(false);
  const [draftDecimal, setDraftDecimal] = React.useState("");

  const handleFocus = () => {
    if (allowDecimal) {
      setDraftDecimal(value > 0 ? String(value) : "");
    }
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (allowDecimal) {
      const next = e.target.value;
      if (/^[0-9.,]*$/.test(next)) {
        setDraftDecimal(next);
        onChange(parseDecimalInput(next));
      }
      return;
    }
    const parsed = parseFormattedNumber(e.target.value);
    onChange(parsed);
  };

  const displayValue = allowDecimal
    ? isFocused
      ? draftDecimal
      : value > 0
        ? String(value)
        : ""
    : value > 0
      ? formatNumber(value, 0)
      : "";

  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-sm font-semibold">
        {label}
      </Label>
      <div className="relative flex items-center">
        {prefix && (
          <span className="pointer-events-none absolute left-3 text-sm font-semibold text-muted-foreground">
            {prefix}
          </span>
        )}
        <Input
          id={id}
          type="text"
          inputMode={allowDecimal ? "decimal" : "numeric"}
          value={displayValue}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
          placeholder={placeholder}
          className={`h-10 bg-background font-medium tabular-nums ${
            prefix ? "pl-10" : "pl-3"
          } ${suffix ? "pr-14" : "pr-3"}`}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3 text-xs font-semibold text-muted-foreground">
            {suffix}
          </span>
        )}
      </div>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
