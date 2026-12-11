"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Monogram, Wordmark } from "@/components/brand/Monogram";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Misc";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { telHref, whatsappHref, ENQUIRY_FALLBACK_HREF } from "@/lib/contact";
import { cn } from "@/lib/cn";
import { EASE } from "@/components/motion/Motion";

function isActive(pathname: string, href: string) {
  const path = href.split("?")[0];
  return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(path + "/");
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes (adjusting state during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setDropdown(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setDropdown(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;
  const light = !solid; // light text over imagery

  const openDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDropdown(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setDropdown(false), 160);
  };

  // Close the Properties menu on a click or tap anywhere outside it.
  const dropdownRef = useRef<HTMLLIElement>(null);
  useEffect(() => {
    if (!dropdown) return;
    const onDown = (e: PointerEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setDropdown(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [dropdown]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,height,color] duration-500 ease-[var(--ease-royal)]",
          solid && !open ? "bg-ivory/95 shadow-[0_1px_0_rgba(73,51,39,0.12),0_10px_30px_-20px_rgba(36,35,31,0.35)] backdrop-blur-md" : "bg-transparent",
          open && "bg-forest-ink",
        )}
      >
        {/* thin gold rule that appears once scrolled */}
        <div aria-hidden className={cn("absolute inset-x-0 bottom-0 h-px origin-left bg-gold/50 transition-transform duration-700", solid && !open ? "scale-x-100" : "scale-x-0")} />
        <div className={cn("mx-auto flex max-w-[92rem] items-center justify-between gap-6 px-5 transition-[height] duration-500 sm:px-8 lg:px-10", solid ? "h-[4.25rem]" : "h-20 lg:h-24")}>
          <Link href="/" className="flex items-center gap-3" aria-label={`${siteConfig.name} — home`}>
            <Monogram className={cn("h-11 w-9 transition-colors", light || open ? "text-cream" : "text-forest")} />
            <Wordmark tone={light || open ? "light" : "dark"} />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            {/* Tighter spacing below 2xl keeps all seven links on one line from 1280px up. */}
            <ul className="flex items-center gap-4 min-[1400px]:gap-6 2xl:gap-9">
              {mainNav.map((item) =>
                item.children ? (
                  <li
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={openDropdown}
                    onMouseLeave={scheduleClose}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) scheduleClose();
                    }}
                  >
                    <div className="flex items-center gap-1">
                      <Link
                        href={item.href}
                        aria-current={isActive(pathname, item.href) ? "page" : undefined}
                        className={cn("link-underline whitespace-nowrap py-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] transition-colors 2xl:tracking-[0.2em]", light ? "text-cream/90 hover:text-cream" : "text-charcoal/80 hover:text-forest")}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-label={`${item.label} menu`}
                        aria-expanded={dropdown}
                        aria-controls="properties-menu"
                        // Keyboard (detail 0) toggles; a pointer click only opens, because
                        // hovering has already opened the menu by the time the click lands.
                        onClick={(e) => (e.detail === 0 ? setDropdown((v) => !v) : openDropdown())}
                        className={cn("grid size-6 place-items-center", light ? "text-cream/80" : "text-charcoal/70")}
                      >
                        <ChevronDown className={cn("size-3.5 transition-transform duration-300", dropdown && "rotate-180")} />
                      </button>
                    </div>
                    <AnimatePresence>
                      {dropdown && (
                        <motion.div
                          id="properties-menu"
                          initial={{ opacity: 0, y: 10, clipPath: "inset(0 0 100% 0)" }}
                          animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                          exit={{ opacity: 0, y: 6, transition: { duration: 0.2 } }}
                          transition={{ duration: 0.45, ease: EASE }}
                          className="absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-4"
                          onMouseEnter={openDropdown}
                          onMouseLeave={scheduleClose}
                        >
                          <div className="frame-gold bg-cream p-3 shadow-[0_30px_60px_-30px_rgba(23,61,50,0.45)]">
                            <ul className="relative grid grid-cols-2 gap-1">
                              {item.children.map((child) => (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    className="group/item block px-4 py-3 transition-colors hover:bg-ivory focus-visible:bg-ivory"
                                  >
                                    <span className="flex items-center gap-2 font-serif text-lg text-forest">
                                      <span aria-hidden className="h-px w-0 bg-gold transition-all duration-500 group-hover/item:w-4" />
                                      {child.label}
                                    </span>
                                    <span className="mt-0.5 block text-xs text-ink-soft">{child.description}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                            <Link href="/properties" className="relative mt-2 flex items-center justify-between border-t border-sand px-4 pb-1 pt-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-deep hover:text-forest">
                              View all properties <span aria-hidden>→</span>
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className={cn("link-underline whitespace-nowrap py-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] transition-colors 2xl:tracking-[0.2em]", light ? "text-cream/90 hover:text-cream" : "text-charcoal/80 hover:text-forest")}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <ButtonLink href="/properties" variant={light ? "outline-light" : "forest"} className="hidden min-h-11 whitespace-nowrap px-5 sm:inline-flex">
              Explore Properties
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={cn("grid size-11 place-items-center border transition-colors xl:hidden", light || open ? "border-cream/30 text-cream" : "border-forest/20 text-forest")}
            >
              {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={open} pathname={pathname} onClose={() => setOpen(false)} />
    </>
  );
}

function MobileMenu({ open, pathname, onClose }: { open: boolean; pathname: string; onClose: () => void }) {
  const [sub, setSub] = useState(false);
  const wa = whatsappHref();
  const tel = telHref();
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ clipPath: "circle(0% at calc(100% - 3rem) 2.5rem)" }}
          animate={{ clipPath: "circle(150% at calc(100% - 3rem) 2.5rem)" }}
          exit={{ clipPath: "circle(0% at calc(100% - 3rem) 2.5rem)", transition: { duration: 0.5, ease: EASE } }}
          transition={{ duration: 0.75, ease: EASE }}
          className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-forest-ink pt-24 text-cream xl:hidden"
        >
          <div aria-hidden className="bg-jaali pointer-events-none absolute inset-0 animate-jaali-drift opacity-[0.07]" />
          <nav aria-label="Mobile" className="relative flex-1 px-6 sm:px-10">
            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
              className="divide-y divide-cream/10 border-y border-cream/10"
            >
              {mainNav.map((item, i) => (
                <motion.li key={item.href} variants={{ hidden: { opacity: 0, x: -24 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } } }}>
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className="flex flex-1 items-baseline gap-4 py-4 font-serif text-[1.85rem] leading-none text-cream aria-[current=page]:text-gold-soft"
                    >
                      <span aria-hidden className="w-6 font-sans text-[0.65rem] tracking-[0.2em] text-gold-soft/70">{String(i + 1).padStart(2, "0")}</span>
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        onClick={() => setSub((v) => !v)}
                        aria-expanded={sub}
                        aria-label="Show property types"
                        className="grid size-11 place-items-center border border-cream/15"
                      >
                        <ChevronDown className={cn("size-4 transition-transform duration-300", sub && "rotate-180")} />
                      </button>
                    )}
                  </div>
                  {item.children && (
                    <AnimatePresence initial={false}>
                      {sub && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: EASE }}
                          className="overflow-hidden pb-3 pl-10"
                        >
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} onClick={onClose} className="block py-2 text-[0.95rem] text-cream/75 hover:text-gold-soft">
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  )}
                </motion.li>
              ))}
            </motion.ul>
          </nav>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.55, duration: 0.6 } }}
            className="relative grid gap-3 px-6 pb-10 pt-8 sm:grid-cols-2 sm:px-10"
          >
            <ButtonLink href="/properties" onClick={onClose} variant="gold" arrow>
              Explore Properties
            </ButtonLink>
            <div className="grid grid-cols-2 gap-3">
              <Link href={wa ?? ENQUIRY_FALLBACK_HREF} target={wa ? "_blank" : undefined} rel="noopener noreferrer" onClick={onClose} className="flex min-h-12 items-center justify-center gap-2 border border-cream/25 text-xs font-semibold uppercase tracking-[0.16em]">
                <WhatsAppIcon className="size-4 text-gold-soft" /> WhatsApp
              </Link>
              <Link href={tel ?? ENQUIRY_FALLBACK_HREF} onClick={onClose} className="flex min-h-12 items-center justify-center gap-2 border border-cream/25 text-xs font-semibold uppercase tracking-[0.16em]">
                <Phone className="size-4 text-gold-soft" strokeWidth={1.6} /> Call
              </Link>
            </div>
            <p className="font-deva text-center text-sm text-gold-soft/80 sm:col-span-2">{siteConfig.taglineHindi}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
