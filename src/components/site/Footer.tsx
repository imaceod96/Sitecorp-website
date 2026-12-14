import { Mail, MapPin, Scale } from "lucide-react";
import { Container } from "./Layout";
import { Logo } from "./Logo";
import type { LegalTabId } from "./LegalModal";
import { PLATFORM_MODULES } from "./PlatformExplorer";
import {
  CONTACT_EMAIL,
  WHATSAPP_DEMO_URL,
  WHATSAPP_NUMBER_DISPLAY,
} from "@/config/contactConfig";
import { WhatsAppIcon } from "./WhatsAppFloat";

interface FooterProps {
  onSelectModule?: (moduleId: string) => void;
  onOpenLegal?: (tab: LegalTabId) => void;
}

const SOLUTION_LINKS = [
  { label: "Grupos empresariales", href: "#soluciones" },
  { label: "Empresas con estructura funcional", href: "#soluciones" },
  { label: "Unidades Empresariales de Base (UEB)", href: "#soluciones" },
  { label: "Organizaciones multinivel", href: "#soluciones" },
];

const RESOURCE_LINKS: { label: string; href: string; legalTab?: LegalTabId }[] = [
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Preguntas frecuentes", href: "#faq" },
  { label: "Aviso legal", href: "#aviso-legal", legalTab: "aviso-legal" },
  { label: "Política de privacidad", href: "#privacidad", legalTab: "privacidad" },
  { label: "Política de cookies", href: "#cookies", legalTab: "cookies" },
];

export function Footer({ onSelectModule, onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-coal text-white">
      <Container className="pb-24 pt-14 sm:pb-24 sm:pt-16">
        <div className="mb-10 flex flex-col gap-4 border-b border-white/10 pb-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Logo tone="light" />
            <p className="mt-3 max-w-xl text-xs leading-relaxed text-teal-100/75 sm:text-sm">
              Software de Capital Humano para grupos empresariales, empresas y UEBs en Cuba.
            </p>
          </div>
          <a
            href="#contacto"
            className="inline-flex w-fit items-center justify-center rounded-xl bg-brand-500 px-5 py-2.5 text-xs font-semibold text-white shadow-soft transition-colors hover:bg-brand-600"
          >
            Solicitar demostración
          </a>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Columna 1: Plataforma (los 11 módulos) */}
          <nav aria-label="Plataforma">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
              Plataforma
            </h3>
            <ul className="mt-4 space-y-2">
              {PLATFORM_MODULES.map((mod) => (
                <li key={mod.id}>
                  <a
                    href="#modulos"
                    onClick={() => onSelectModule?.(mod.id)}
                    className="text-xs text-teal-100/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                  >
                    {mod.tabLabel}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Columna 2: Soluciones */}
          <nav aria-label="Soluciones">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
              Soluciones
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SOLUTION_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs text-teal-100/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Columna 3: Recursos y legal */}
          <nav aria-label="Recursos y legal">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
              Recursos y legal
            </h3>
            <ul className="mt-4 space-y-2.5">
              {RESOURCE_LINKS.map((link) => (
                <li key={link.label}>
                  {link.legalTab && onOpenLegal ? (
                    <button
                      type="button"
                      onClick={() => onOpenLegal(link.legalTab!)}
                      className="inline-flex items-center gap-1.5 text-left text-xs text-teal-100/75 transition-colors hover:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                    >
                      <Scale className="h-3 w-3 text-teal-400/80" aria-hidden />
                      {link.label}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className="text-xs text-teal-100/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Columna 4: Contacto */}
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
              Contacto
            </h3>
            <ul className="mt-4 space-y-3.5 text-xs">
              <li className="flex items-start gap-2.5">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-teal-100/60">
                    WhatsApp
                  </span>
                  <a
                    href={WHATSAPP_DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-white transition-colors hover:text-[#25D366]"
                  >
                    {WHATSAPP_NUMBER_DISPLAY}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-teal-100/60">
                    Correo electrónico
                  </span>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="break-all font-semibold text-white transition-colors hover:text-teal-300"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-teal-100/60">
                    Dirección
                  </span>
                  <span className="font-semibold text-white">
                    San José de las Lajas, Mayabeque
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/60">
            © 2026 Sitecorp. Todos los derechos reservados. Adecuado a la Ley No. 116 y la Ley No.
            149/2022 (Cuba).
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/60">
            <button
              type="button"
              onClick={() => onOpenLegal?.("aviso-legal")}
              className="transition-colors hover:text-teal-300"
            >
              Aviso legal
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal?.("privacidad")}
              className="transition-colors hover:text-teal-300"
            >
              Política de privacidad
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal?.("cookies")}
              className="transition-colors hover:text-teal-300"
            >
              Política de cookies
            </button>
            <a href="#seguridad" className="transition-colors hover:text-teal-300">
              Seguridad
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}