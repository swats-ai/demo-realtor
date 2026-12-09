import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * Logo — wordmark de Marela Agencia Inmobiliaria (archivos del cliente,
 * recortados y en WebP). Hay dos versiones: oscura para fondos claros y
 * blanca para fondos oscuros; `tone` elige cuál según el fondo.
 */
const LOGO_NAME = "Marela Agencia Inmobiliaria";

export function Logo({
  className,
  imageClassName = "h-11",
  tone = "light",
}: {
  className?: string;
  imageClassName?: string;
  /** "light" = logo blanco (fondo oscuro), "dark" = logo oscuro (fondo claro). */
  tone?: "light" | "dark";
}) {
  return (
    <Link
      href="/"
      aria-label={`${LOGO_NAME}, home`}
      className={cn("inline-flex items-center text-current", className)}
    >
      <Image
        src={tone === "dark" ? "/brand/marela-logo.webp" : "/brand/marela-logo-white.webp"}
        alt={LOGO_NAME}
        width={1200}
        height={350}
        priority
        sizes="240px"
        className={cn("w-auto", imageClassName)}
      />
    </Link>
  );
}
