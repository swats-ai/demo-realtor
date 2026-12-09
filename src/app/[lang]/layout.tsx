import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { getSite } from "@/lib/site";
import { htmlLang, isLang, locales, ogLocale } from "@/i18n/config";
import { LangProvider } from "@/i18n/lang-context";
import { fontVariables } from "../fonts";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const site = getSite(lang);
  return {
    metadataBase: new URL(site.url),
    title: {
      default: lang === "es" ? `${site.name} · Bienes raíces en Austin, una dirección a la vez` : `${site.name} · Austin real estate, one address at a time`,
      template: `%s · ${site.name}`,
    },
    description: site.description,
    openGraph: {
      siteName: site.name,
      type: "website",
      locale: ogLocale[lang],
      alternateLocale: ogLocale[lang === "es" ? "en" : "es"],
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={htmlLang[lang]} className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <LangProvider lang={lang}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-amber focus:px-5 focus:py-3 focus:font-display focus:font-bold focus:text-ink"
          >
            {lang === "es" ? "Saltar al contenido" : "Skip to content"}
          </a>
          <Header lang={lang} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer lang={lang} />
        </LangProvider>
      </body>
    </html>
  );
}
