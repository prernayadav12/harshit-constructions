"use client";

import { useCallback, useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import type { z } from "zod";
import { siteConfig } from "@/config/site";
import { fieldErrors } from "@/lib/enquiry-schema";

export type FormStatus = "idle" | "submitting" | "success" | "error";

type Values = Record<string, string>;

/**
 * Client-side form state for every enquiry form:
 * validates with the shared zod schema on blur and on submit, then POSTs JSON
 * to `siteConfig.forms.endpoint`. The server validates again.
 */
export function useEnquiryForm(schema: z.ZodType, initial: Values) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [reference, setReference] = useState<string | null>(null);
  const [serverMessage, setServerMessage] = useState<string | null>(null);

  const validate = useCallback(
    (vals: Values) => {
      const result = schema.safeParse(vals);
      return result.success ? {} : fieldErrors(result.error);
    },
    [schema],
  );

  const setValue = (name: string, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) {
      const errs = validate(next);
      setErrors((e) => ({ ...e, [name]: errs[name] ?? "" }));
    }
  };

  const blur = (name: string) => {
    setTouched((t) => ({ ...t, [name]: true }));
    const errs = validate(values);
    setErrors((e) => ({ ...e, [name]: errs[name] ?? "" }));
  };

  /** Props for a text input / select / textarea. */
  const field = (name: string) => ({
    id: `${uid}-${name}`,
    name,
    value: values[name] ?? "",
    error: touched[name] ? errors[name] || undefined : undefined,
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setValue(name, e.target.value),
    onBlur: () => blur(name),
  });

  /** Props for a ChoiceField. */
  const choice = (name: string) => ({
    id: `${uid}-${name}`,
    name,
    value: values[name] ?? "",
    error: touched[name] ? errors[name] || undefined : undefined,
    onChange: (v: string) => {
      setTouched((t) => ({ ...t, [name]: true }));
      setValue(name, v);
      setErrors((e) => ({ ...e, [name]: "" }));
    },
  });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])));
      // move focus to the first invalid field
      requestAnimationFrame(() => {
        const first = formRef.current?.querySelector<HTMLElement>("[aria-invalid='true'], fieldset[aria-describedby] input");
        first?.focus();
      });
      return;
    }

    if (!siteConfig.forms.endpoint) {
      setServerMessage(siteConfig.forms.notConnected);
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setServerMessage(null);
    try {
      const res = await fetch(siteConfig.forms.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json().catch(() => ({}))) as { reference?: string; message?: string; errors?: Record<string, string> };
      if (!res.ok) {
        if (json.errors) {
          setErrors(json.errors);
          setTouched(Object.fromEntries(Object.keys(json.errors).map((k) => [k, true])));
        }
        setServerMessage(json.message ?? null);
        setStatus("error");
        return;
      }
      setReference(json.reference ?? null);
      setStatus("success");
    } catch {
      setServerMessage("We couldn't reach the server. Please check your connection and try again.");
      setStatus("error");
    }
  }

  function reset() {
    setValues(initial);
    setErrors({});
    setTouched({});
    setStatus("idle");
    setReference(null);
    setServerMessage(null);
  }

  return { formRef, values, setValue, field, choice, onSubmit, status, reference, serverMessage, reset, uid };
}
