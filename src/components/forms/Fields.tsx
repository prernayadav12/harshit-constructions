"use client";

import { AlertCircle, ChevronDown } from "lucide-react";
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type BaseProps = {
  label: string;
  name: string;
  id: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  tone?: "light" | "dark";
};

const fieldBase =
  "peer w-full appearance-none border-0 border-b bg-transparent px-0 pb-2.5 pt-2 text-[1rem] outline-none transition-colors duration-300 placeholder:text-transparent focus:placeholder:text-ink-soft/50";

function Shell({ label, id, error, hint, required, className, children, tone = "light" }: Omit<BaseProps, "name"> & { children: ReactNode }) {
  const dark = tone === "dark";
  return (
    <div className={cn("group relative", className)}>
      <label htmlFor={id} className={cn("mb-1 block text-[0.68rem] font-semibold uppercase tracking-[0.18em]", dark ? "text-gold-soft/90" : "text-heritage/80", error && (dark ? "text-[#f0a58b]" : "text-terracotta-deep"))}>
        {label}
        {required ? (
          <span aria-hidden className="ml-1 text-gold">*</span>
        ) : (
          <span className={cn("ml-2 normal-case tracking-normal font-normal", dark ? "text-cream/40" : "text-ink-soft/70")}>(optional)</span>
        )}
      </label>
      <div className="relative">
        {children}
        {/* animated gold underline on focus */}
        <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[var(--ease-royal)] group-focus-within:scale-x-100" />
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className={cn("mt-2 flex items-start gap-1.5 text-[0.8rem]", dark ? "text-[#f0a58b]" : "text-terracotta-deep")}>
          <AlertCircle aria-hidden className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.8} />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className={cn("mt-2 text-[0.78rem]", dark ? "text-cream/50" : "text-ink-soft/80")}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function borderTone(tone: "light" | "dark" = "light", error?: string) {
  if (error) return tone === "dark" ? "border-[#f0a58b] text-cream" : "border-terracotta text-charcoal";
  return tone === "dark" ? "border-cream/25 text-cream hover:border-cream/50" : "border-heritage/25 text-charcoal hover:border-heritage/50";
}

function describedBy(id: string, error?: string, hint?: string) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

export function TextField({
  label,
  name,
  id,
  error,
  hint,
  required,
  className,
  tone,
  ...rest
}: BaseProps & Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "id">) {
  return (
    <Shell label={label} id={id} error={error} hint={hint} required={required} className={className} tone={tone}>
      <input
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(fieldBase, borderTone(tone, error))}
        {...rest}
      />
    </Shell>
  );
}

export function TextArea({
  label,
  name,
  id,
  error,
  hint,
  required,
  className,
  tone,
  ...rest
}: BaseProps & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "name" | "id">) {
  return (
    <Shell label={label} id={id} error={error} hint={hint} required={required} className={className} tone={tone}>
      <textarea
        id={id}
        name={name}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(fieldBase, "min-h-28 resize-y leading-relaxed", borderTone(tone, error))}
        {...rest}
      />
    </Shell>
  );
}

export function SelectField({
  label,
  name,
  id,
  error,
  hint,
  required,
  className,
  tone,
  options,
  placeholder = "Select…",
  ...rest
}: BaseProps & Omit<SelectHTMLAttributes<HTMLSelectElement>, "name" | "id"> & { options: Record<string, string>; placeholder?: string }) {
  const dark = tone === "dark";
  return (
    <Shell label={label} id={id} error={error} hint={hint} required={required} className={className} tone={tone}>
      <select
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(fieldBase, "cursor-pointer pr-8", borderTone(tone, error), dark && "[&>option]:bg-forest-ink")}
        {...rest}
      >
        <option value="">{placeholder}</option>
        {Object.entries(options).map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden className={cn("pointer-events-none absolute bottom-3 right-0 size-4", dark ? "text-gold-soft" : "text-heritage/60")} strokeWidth={1.6} />
    </Shell>
  );
}

/** Segmented choice (radio group) rendered as pill buttons. */
export function ChoiceField({
  label,
  name,
  id,
  error,
  required,
  className,
  tone = "light",
  options,
  value,
  onChange,
}: Omit<BaseProps, "hint"> & { options: Record<string, string>; value: string; onChange: (value: string) => void }) {
  const dark = tone === "dark";
  return (
    <fieldset className={cn("min-w-0", className)} aria-describedby={error ? `${id}-error` : undefined}>
      <legend className={cn("mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em]", dark ? "text-gold-soft/90" : "text-heritage/80", error && (dark ? "text-[#f0a58b]" : "text-terracotta-deep"))}>
        {label}
        {required && <span aria-hidden className="ml-1 text-gold">*</span>}
      </legend>
      <div className="flex flex-wrap gap-2" id={id}>
        {Object.entries(options).map(([v, text]) => {
          const checked = value === v;
          return (
            <label
              key={v}
              className={cn(
                "relative flex min-h-11 cursor-pointer items-center border px-4 text-sm transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold",
                checked
                  ? dark
                    ? "border-gold bg-gold text-forest-ink"
                    : "border-forest bg-forest text-cream"
                  : dark
                    ? "border-cream/25 text-cream/85 hover:border-gold-soft"
                    : "border-heritage/25 text-charcoal hover:border-forest/60",
              )}
            >
              <input type="radio" name={name} value={v} checked={checked} onChange={() => onChange(v)} className="sr-only" />
              {text}
            </label>
          );
        })}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className={cn("mt-2 flex items-start gap-1.5 text-[0.8rem]", dark ? "text-[#f0a58b]" : "text-terracotta-deep")}>
          <AlertCircle aria-hidden className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.8} />
          {error}
        </p>
      )}
    </fieldset>
  );
}

/** Off-screen field that only bots fill in. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}
