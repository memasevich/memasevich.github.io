"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

type NavItem = { href: string; index: string; label: string };
const emptySubscribe = () => () => {};
export function MobileNav({ items, langLabel, locale = 'ru' }: { items: NavItem[]; langLabel: string; locale?: 'ru' | 'en' }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const ru = locale === "ru";
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  useEffect(() => {
    if (!open) return;
    const before = document.body.style.overflow;
    panelRef.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;
      const entries = Array.from(panelRef.current?.querySelectorAll<HTMLElement>("a[href],button:not([disabled])") || []);
      if (!entries.length) return;
      if(e.shiftKey && document.activeElement === entries[0]) {e.preventDefault(); entries.at(-1)?.focus();}
      if(!e.shiftKey && document.activeElement === entries.at(-1)) {e.preventDefault(); entries[0].focus();}
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = before;
      triggerRef.current?.focus({preventScroll:true});
    };
  }, [open]);
  const burger = <div className="mobile-nav"><button type="button" className="mobile-burger" ref={triggerRef} aria-expanded={open} aria-controls={open ? "mobile-menu" : undefined} aria-label={open ? ru ? "Закрыть меню" : "Close menu" : ru ? "Открыть меню" : "Open menu"} onClick={()=>setOpen(v=>!v)}><i/><i/><i/></button></div>;
  if (!mounted) return burger;
  return <>
    {burger}
    {open && createPortal(<div className="mobile-menu-backdrop" onClick={()=>setOpen(false)} role="presentation">
      <nav id="mobile-menu" className="mobile-menu" aria-label={langLabel} ref={panelRef} onClick={e=>e.stopPropagation()}>
        <div className="mobile-menu-head">
          <span>{ru ? "ПОЛЕВОЙ АТЛАС / МЕНЮ" : "FIELD ATLAS / MENU"}</span>
          <button type="button" className="mobile-menu-close" onClick={()=>setOpen(false)} aria-label={ru ? "Закрыть" : "Close"}>[x]</button>
        </div>
        {items.map(item=><a key={item.href} href={item.href} className="mobile-menu-link" onClick={()=>setOpen(false)}><span>{item.index}</span>{item.label}<i aria-hidden="true">↳</i></a>)}
        <div className="mobile-menu-footer"><span className="locale-switch">
          <Link className={locale==="ru"?"active":""} href="/" onClick={()=>setOpen(false)}>RU</Link>
          <Link className={locale==="en"?"active":""} href="/en" onClick={()=>setOpen(false)}>EN</Link>
        </span><ThemeToggle locale={locale}/></div>
      </nav>
    </div>,document.body)}
  </>;
}