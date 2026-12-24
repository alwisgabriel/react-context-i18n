import type { Metadata } from "next";
import { LangProvider } from "./i18n/lang-context";
import "./styles.css";

export const metadata: Metadata = {
  title: "React Context i18n",
  description: "A small Portuguese and English interface powered by React Context.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><LangProvider>{children}</LangProvider></body></html>;
}
