"use client";

import { useLang } from "./lang-context";

export function LangToggle() {
  const { locale, t, setLocale } = useLang();

  return (
    <div className="toggle" role="group" aria-label={t.language}>
      <button type="button" lang="en" aria-label="English" aria-pressed={locale === "en"} onClick={() => setLocale("en")}>EN</button>
      <button type="button" lang="pt-BR" aria-label="Português" aria-pressed={locale === "pt"} onClick={() => setLocale("pt")}>PT</button>
    </div>
  );
}
