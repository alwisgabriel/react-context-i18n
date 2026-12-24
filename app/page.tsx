"use client";

import { useState } from "react";
import { useLang } from "./i18n/lang-context";
import { LangToggle } from "./i18n/lang-toggle";

function Example() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <section className="example" aria-labelledby="example-title">
      <h2 id="example-title">{t.example}</h2>
      <button type="button" aria-expanded={open} aria-controls="details" onClick={() => setOpen(!open)}>
        {open ? t.closeDetails : t.openDetails}
      </button>
      <p id="details" hidden={!open}>{t.details}</p>
    </section>
  );
}

function Credit() {
  const { t } = useLang();
  return <footer>{t.footer} <a href="https://github.com/Slynx-Language/slynx-web/pull/34">PR #34</a></footer>;
}

export default function Page() {
  const { t } = useLang();
  return (
    <div className="frame">
      <header><span className="wordmark">React Context i18n</span><LangToggle /></header>
      <main>
        <h1>{t.title}</h1>
        <p className="intro">{t.description}</p>
        <Example />
      </main>
      <Credit />
    </div>
  );
}
