import { useState } from "react";
import {
  ArrowLeftRight,
  ArrowRight,
  Briefcase,
  CalendarCheck2,
  Coins,
  Expand,
  FileSpreadsheet,
  GraduationCap,
  HardHat,
  Network,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { Container } from "./Layout";
import { AppFrame } from "./mockups/AppFrame";
import { PRODUCT_SCREENSHOTS } from "@/lib/screenshots";

interface HeroProps {
  onSelectModule: (moduleId: string) => void;
}

const HERO_MODULE_TAGS = [
  { icon: Network, label: "Multi-entidad", moduleId: "organizacion" },
  { icon: Users, label: "Trabajadores y expedientes", moduleId: "personas" },
  { icon: FileSpreadsheet, label: "Plantilla y Anexo 14B", moduleId: "plantilla" },
  { icon: Briefcase, label: "Contratación", moduleId: "contratacion" },
  { icon: Coins, label: "Prenómina", moduleId: "prenomina" },
  { icon: CalendarCheck2, label: "Vacaciones y licencias", moduleId: "vacaciones" },
  { icon: GraduationCap, label: "Capacitación", moduleId: "capacitacion" },
  { icon: HardHat, label: "SST", moduleId: "sst" },
  { icon: ArrowLeftRight, label: "Altas y bajas", moduleId: "altas-bajas" },
  { icon: ShieldCheck, label: "Roles y permisos", moduleId: "seguridad" },
] as const;

const DATA_STRIP_ITEMS = [
  "Pensado para la Ley No. 116 (Código de Trabajo) y la Ley No. 149/2022 de Protección de Datos Personales",
  "Exporta el Anexo 14B a Excel",
  "Prenómina mensual exportable a Excel",
  "Genera el modelo SC-4-04",
];

export function Hero({ onSelectModule }: HeroProps) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const heroShot = PRODUCT_SCREENSHOTS.heroResumen;

  const handleTagClick = (moduleId: string) => {
    onSelectModule(moduleId);
    const el = document.getElementById("modulos");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section id="top" className="relative overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        {/* Background decoration preserving brand grid & soft tints */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div className="absolute inset-0 bg-surface-mist" />
          <div className="absolute inset-x-0 top-0 h-[640px] bg-grid bg-grid-fade opacity-60" />
          <div className="absolute -left-28 top-16 h-96 w-96 rounded-full bg-teal-100/50 blur-3xl" />
          <div className="absolute -right-28 top-32 h-96 w-96 rounded-full bg-brand-100/60 blur-3xl" />
        </div>

        <Container className="relative z-10">
          <div className="flex flex-col items-center text-center">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#AEE1EC] bg-white/95 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#12434F] shadow-sm backdrop-blur-sm animate-fade-up">
              <span className="h-2 w-2 rounded-full bg-accent-500 animate-pulse" />
              SOFTWARE DE CAPITAL HUMANO PARA LA EMPRESA CUBANA
            </div>

            {/* Main Title */}
            <h1
              className="mt-6 max-w-4xl text-balance font-display text-[2.25rem] font-extrabold leading-[1.12] tracking-tight text-ink animate-fade-up sm:text-[3rem] lg:text-[3.65rem]"
              style={{ animationDelay: "100ms" }}
            >
              Toda tu organización.{" "}
              <span className="text-brand-500">Una sola plataforma.</span>
            </h1>

            {/* Subtitle */}
            <p
              className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted animate-fade-up sm:text-lg lg:text-xl"
              style={{ animationDelay: "180ms" }}
            >
              Plantilla y Anexo 14B, trabajadores, contratos, prenómina, vacaciones, capacitación y
              SST para el sector estatal (Grupos empresariales, Empresas y UEBs) y privado (TCP,
              MIPYME y PYME) en un mismo sistema, siempre al día.
            </p>

            {/* Action Buttons */}
            <div
              className="mt-9 flex w-full flex-col items-center justify-center gap-3.5 animate-fade-up sm:w-auto sm:flex-row"
              style={{ animationDelay: "260ms" }}
            >
              <a
                href="#contacto"
                className="group inline-flex h-12 w-full items-center justify-center rounded-xl bg-brand-500 px-7 text-base font-semibold text-white shadow-soft transition-all hover:bg-brand-600 hover:shadow-lift sm:w-auto"
              >
                Solicitar demostración
                <ArrowRight
                  className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </a>
              <a
                href="#modulos"
                className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-surface-line bg-white px-7 text-base font-semibold text-ink-soft shadow-sm transition-all hover:border-brand-300 hover:bg-surface-mist hover:text-brand-700 sm:w-auto"
              >
                Ver módulos
              </a>
            </div>

            {/* Interactive Module Tags Row */}
            <ul
              className="mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-x-5 gap-y-3 animate-fade-up"
              style={{ animationDelay: "340ms" }}
            >
              {HERO_MODULE_TAGS.map((tag) => (
                <li key={tag.moduleId}>
                  <button
                    type="button"
                    onClick={() => handleTagClick(tag.moduleId)}
                    className="inline-flex items-center gap-2 rounded-xl px-2.5 py-1 text-xs font-semibold text-ink-soft transition-colors hover:bg-white hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:text-sm"
                  >
                    <tag.icon className="h-4 w-4 shrink-0 text-accent-500" aria-hidden />
                    <span>{tag.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hero Real Product Capture inside Browser Frame */}
          <div
            className="relative mx-auto mt-12 max-w-[1200px] animate-fade-up sm:mt-16"
            style={{ animationDelay: "420ms" }}
          >
            <div
              className="pointer-events-none absolute inset-x-8 -bottom-6 top-10 rounded-[2.5rem] bg-brand-500/10 blur-3xl"
              aria-hidden
            />

            <AppFrame
              url={heroShot.url}
              className="relative shadow-lift"
              actions={
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-surface-line bg-surface-mist px-2.5 py-1 text-[11px] font-semibold text-brand-600 transition-colors hover:border-brand-300 hover:bg-brand-50"
                >
                  <Expand className="h-3 w-3" aria-hidden />
                  Ampliar vista
                </button>
              }
            >
              <div className="bg-surface-mist p-2 sm:p-4">
                <div
                  onClick={() => setZoomOpen(true)}
                  className="group relative cursor-zoom-in overflow-hidden rounded-xl border border-surface-line bg-white shadow-sm transition-all hover:border-brand-300"
                >
                  <img
                    src={heroShot.src}
                    alt={heroShot.alt}
                    className="h-auto w-full object-contain"
                  />
                  <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg bg-ink/85 px-3 py-1.5 text-xs font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" aria-hidden />
                    Ampliar vista
                  </div>
                </div>
              </div>
            </AppFrame>
          </div>
        </Container>

        {/* Lightbox Modal for Hero Screenshot */}
        {zoomOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm animate-fade-in"
            onClick={() => setZoomOpen(false)}
          >
            <div
              className="relative max-h-[92vh] max-w-6xl overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-surface-line bg-surface-mist px-4 py-3">
                <p className="text-xs font-bold text-ink sm:text-sm">{heroShot.caption}</p>
                <button
                  type="button"
                  onClick={() => setZoomOpen(false)}
                  className="rounded-lg p-1 text-ink-muted hover:bg-white hover:text-ink"
                  aria-label="Cerrar vista ampliada"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>
              <div className="max-h-[82vh] overflow-auto bg-surface-mist p-2 sm:p-4">
                <img
                  src={heroShot.src}
                  alt={heroShot.alt}
                  className="mx-auto h-auto max-w-full rounded-lg shadow-sm"
                />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Franja de datos debajo del hero */}
      <div className="border-y border-surface-line bg-surface-mist/70 py-5">
        <Container>
          <ul className="grid gap-3 text-center text-xs font-medium text-ink-muted sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-surface-line">
            {DATA_STRIP_ITEMS.map((item) => (
              <li key={item} className="px-3 py-1">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </>
  );
}