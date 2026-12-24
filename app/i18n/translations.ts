export type Locale = "en" | "pt";

type Messages = {
  language: string;
  title: string;
  description: string;
  example: string;
  details: string;
  openDetails: string;
  closeDetails: string;
  footer: string;
};

export const translations: Record<Locale, Messages> = {
  en: {
    language: "Language",
    title: "One interface, two languages.",
    description: "Switch between English and Portuguese. The page, controls, and footer all read from the same dictionary.",
    example: "How it works",
    details: "LangProvider supplies the selected language and its messages. Components read them through useLang.",
    openDetails: "Show details",
    closeDetails: "Hide details",
    footer: "Adapted from a contribution to Slynx Web.",
  },
  pt: {
    language: "Idioma",
    title: "Uma interface, dois idiomas.",
    description: "Alterne entre inglês e português. A página, os controles e o rodapé usam o mesmo dicionário.",
    example: "Como funciona",
    details: "O LangProvider disponibiliza o idioma selecionado e suas mensagens. Os componentes leem esses dados pelo useLang.",
    openDetails: "Mostrar detalhes",
    closeDetails: "Ocultar detalhes",
    footer: "Adaptação de uma contribuição ao Slynx Web.",
  },
};
