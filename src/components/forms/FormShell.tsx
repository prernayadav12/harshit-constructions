"use client";

import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, Check, Info, Loader2, Mail, Phone } from "lucide-react";
import type { ReactNode, RefObject, FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { ConfigText, WhatsAppIcon } from "@/components/ui/Misc";
import { configured, siteConfig } from "@/config/site";
import { mailHref, telHref, whatsappHref } from "@/lib/contact";
import { cn } from "@/lib/cn";
import type { FormStatus } from "./useEnquiryForm";
import { Honeypot } from "./Fields";

/** Wraps a form: honeypot, privacy note, submit button, success + error states. */
export function FormShell({
  formRef,
  onSubmit,
  status,
  reference,
  serverMessage,
  onReset,
  submitLabel,
  successTitle = "Thank you — your enquiry has been received.",
  successText = "A member of our family team will get back to you personally.",
  honeypot,
  setHoneypot,
  tone = "light",
  note,
  children,
  className,
  label,
}: {
  formRef: RefObject<HTMLFormElement | null>;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  status: FormStatus;
  reference: string | null;
  serverMessage: string | null;
  onReset: () => void;
  submitLabel: string;
  successTitle?: string;
  successText?: string;
  honeypot: string;
  setHoneypot: (v: string) => void;
  tone?: "light" | "dark";
  note?: ReactNode;
  children: ReactNode;
  className?: string;
  label: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={cn("relative", className)}>
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            role="status"
            aria-live="polite"
            className={cn("flex flex-col items-start py-6", dark ? "text-cream" : "text-charcoal")}
          >
            <span className="relative grid size-16 place-items-center">
              <motion.svg viewBox="0 0 64 64" className="absolute inset-0 size-16" aria-hidden>
                <motion.circle cx="32" cy="32" r="30" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }} />
              </motion.svg>
              <Check className="size-6 text-gold" strokeWidth={1.6} />
            </span>
            <h3 className={cn("mt-6 font-serif text-3xl leading-tight", dark ? "text-cream" : "text-forest")}>{successTitle}</h3>
            <p className={cn("mt-3 max-w-md leading-relaxed", dark ? "text-cream/75" : "text-ink-soft")}>{successText}</p>
            {reference && (
              <p className={cn("mt-5 border px-4 py-2 text-sm", dark ? "border-gold/40 text-gold-soft" : "border-gold/50 text-gold-deep")}>
                Your reference: <strong className="font-semibold tracking-wider">{reference}</strong>
              </p>
            )}
            <Button variant={dark ? "outline-light" : "outline-dark"} className="mt-8" onClick={onReset}>
              Send another enquiry
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            aria-label={label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="relative"
            aria-busy={status === "submitting"}
          >
            <Honeypot value={honeypot} onChange={setHoneypot} />
            {!siteConfig.forms.endpoint && (
              <p className={cn("mb-7 flex items-start gap-2 border border-gold/50 p-4 text-sm leading-relaxed", dark ? "text-cream/85" : "bg-ivory text-charcoal")}>
                <Info className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                {siteConfig.forms.notConnected}
              </p>
            )}
            {children}

            <AnimatePresence>
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <ErrorPanel message={serverMessage} dark={dark} />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className={cn("max-w-sm text-xs leading-relaxed", dark ? "text-cream/55" : "text-ink-soft")}>
                {note ?? siteConfig.forms.privacyNote} <span className={dark ? "text-gold-soft" : "text-gold-deep"}>*</span> Required.
              </p>
              <Button type="submit" variant={dark ? "gold" : "forest"} disabled={status === "submitting"} className="w-full shrink-0 sm:w-auto">
                {status === "submitting" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
                  </>
                ) : (
                  submitLabel
                )}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function ErrorPanel({ message, dark }: { message: string | null; dark: boolean }) {
  const wa = whatsappHref();
  const tel = telHref();
  const mail = mailHref("Property enquiry");
  const anyContact = wa || tel || mail;
  return (
    <div role="alert" className={cn("mt-8 border-l-2 border-terracotta p-4 text-sm", dark ? "bg-terracotta/15 text-cream" : "bg-terracotta/10 text-charcoal")}>
      <p className="flex items-start gap-2 font-semibold">
        <AlertTriangle className="mt-0.5 size-4 shrink-0 text-terracotta" aria-hidden />
        {message ?? "Your enquiry could not be sent. Please check the highlighted fields and try again."}
      </p>
      <div className={cn("mt-3 pl-6 leading-relaxed", dark ? "text-cream/75" : "text-ink-soft")}>
        {anyContact ? (
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            You can also reach us directly:
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline underline-offset-4">
                <WhatsAppIcon className="size-3.5" /> WhatsApp
              </a>
            )}
            {tel && (
              <a href={tel} className="inline-flex items-center gap-1.5 underline underline-offset-4">
                <Phone className="size-3.5" aria-hidden /> {configured(siteConfig.contact.phone)}
              </a>
            )}
            {mail && (
              <a href={mail} className="inline-flex items-center gap-1.5 underline underline-offset-4">
                <Mail className="size-3.5" aria-hidden /> Email
              </a>
            )}
          </p>
        ) : (
          <p>
            Direct contact details will appear here once configured — phone: <ConfigText value={siteConfig.contact.phone} />.
          </p>
        )}
      </div>
    </div>
  );
}
