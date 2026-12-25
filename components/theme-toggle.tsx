"use client";
import { Moon, Sun } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {attributes: true, attributeFilter: ["class"]});
  return () => observer.disconnect();
}
function getSnapshot() {return document.documentElement.classList.contains("theme-light") ? "light" : "dark";}
export function ThemeToggle({ locale = "en" }: { locale?: "ru" | "en" }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => "dark");
  useEffect(() => {
    if (document.documentElement.dataset.atlasThemeInit) return;
    document.documentElement.dataset.atlasThemeInit = "true";
    let saved = "";
    try { saved = localStorage.getItem("portfolio-theme") || ""; } catch { /* unavailable storage */ }
    document.documentElement.classList.toggle("theme-light", saved === "light" || (saved !== "dark" && matchMedia("(prefers-color-scheme: light)").matches));
  }, []);
  const toggle = () => {
    document.documentElement.classList.toggle("theme-light");
    try { localStorage.setItem("portfolio-theme", getSnapshot()); } catch { /* unavailable storage */ }
  };
  const label = theme === "light" ? locale === "ru" ? "Тёмная тема" : "Dark theme" : locale === "ru" ? "Светлая тема" : "Light theme";
  return <button type="button" onClick={toggle} className="atlas-theme-toggle locale-switch" aria-label={label} title={label}>{theme === "light" ? <Moon size={16}/> : <Sun size={16}/>}</button>;
}