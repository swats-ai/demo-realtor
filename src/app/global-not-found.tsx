import type { Metadata } from "next";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { ButtonLink } from "@/components/library/ui";
import { LangProvider } from "@/i18n/lang-context";
import { fontVariables } from "./fonts";
import "./globals.css";

/* 404 para rutas que no existen en ningún idioma (el layout raíz vive en [lang]). */
export const metadata: Metadata = {
  title: "Página no encontrada · Sabine & Oak",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="es-MX" className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <LangProvider lang="es">
          <Header lang="es" />
          <main id="main" className="flex-1">
            <section className="flex min-h-[80vh] items-center bg-ink pt-20 text-bone">
              <div className="mx-auto w-full max-w-[100rem] px-5 sm:px-8">
                <p className="eyebrow text-amber-soft">Página no encontrada · Page not found</p>
                <h1 className="font-display mt-4 max-w-3xl text-balance text-[2.8rem] font-medium leading-[1.02] sm:text-[4rem]">
                  Esta dirección no existe. Todavía.
                </h1>
                <p className="mt-6 max-w-xl text-lg text-bone/80">
                  La página que buscabas se movió o nunca se construyó. Las casas, los barrios y el blog siguen donde los dejaste.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/">Volver a la puerta principal</ButtonLink>
                  <ButtonLink href="/en" tone="ghost-dark">English site</ButtonLink>
                </div>
              </div>
            </section>
          </main>
          <Footer lang="es" />
        </LangProvider>
      </body>
    </html>
  );
}
