import { useState } from "react";
import { ArrowRight, Building2, Expand, FileSpreadsheet, PlayCircle, X } from "lucide-react";
import { Section, SectionHeading } from "./Layout";
import { Reveal } from "./Reveal";
import { AppFrame } from "./mockups/AppFrame";
import { PRODUCT_SCREENSHOTS, type ScreenshotKey } from "@/lib/screenshots";

interface HowStep {
  number: string;
  icon: typeof Building2;
  title: string;
  description: string;
  screenshotKey?: ScreenshotKey;
}

const STEPS: HowStep[] = [
  {
    number: "01",
    icon: Building2,
    title: "Configuramos tu estructura",
    description:
      "Grupo, empresas, UEBs, áreas, cargos y puestos quedan ordenados desde el inicio para reflejar la organización real de tu entidad.",
    screenshotKey: "comoFuncionaAjustes",
  },
  {
    number: "02",
    icon: FileSpreadsheet,
    title: "Cargas a tus trabajadores",
    description:
      "Cargas a tus trabajadores con una plantilla Excel que el sistema valida antes de importar, evitando errores o registros duplicados.",
    screenshotKey: "comoFuncionaCargaExcel",
  },
  {
    number: "03",
    icon: PlayCircle,
    title: "Trabajas el día a día",
    description:
      "Contratos, vacaciones, prenómina, capacitación y SST funcionando en un mismo entorno desde el primer mes.",
  },
];

export function HowItWorks() {
  const [zoomedImage, setZoomedImage] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  return (
    <Section id="como-funciona" tone="white" className="relative py-20 sm:py-24">
      <SectionHeading
        eyebrow="Cómo funciona"
        title="En marcha sin complicaciones desde el primer mes"
        description="Un proceso ordenado en tres pasos para pasar tus datos actuales a Sitecorp y empezar a trabajar con tu equipo."
      />

      <div className="mx-auto mt-14 max-w-[1100px] space-y-10">
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          const shot = step.screenshotKey ? PRODUCT_SCREENSHOTS[step.screenshotKey] : null;

          return (
            <Reveal key={step.number} delay={index * 90}>
              <div
                className={`rounded-2xl border border-surface-line bg-surface-mist p-6 shadow-soft sm:p-8 ${
                  shot ? "grid gap-8 lg:grid-cols-12 lg:items-center" : ""
                }`}
              >
                <div className={shot ? "lg:col-span-5" : "max-w-3xl"}>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-2xl font-extrabold text-brand-500/35">
                      {step.number}
                    </span>
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-brand-600 shadow-xs">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-extrabold text-ink sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {step.description}
                  </p>
                </div>

                {shot && (
                  <div className="lg:col-span-7">
                    <AppFrame
                      url={shot.url}
                      actions={
                        <button
                          type="button"
                          onClick={() =>
                            setZoomedImage({
                              src: shot.src,
                              alt: shot.alt,
                              caption: shot.caption,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-surface-line bg-surface-mist px-2.5 py-1 text-[11px] font-semibold text-brand-600 transition-colors hover:border-brand-300 hover:bg-brand-50"
                        >
                          <Expand className="h-3 w-3" aria-hidden />
                          Ampliar vista
                        </button>
                      }
                    >
                      <div
                        onClick={() =>
                          setZoomedImage({
                            src: shot.src,
                            alt: shot.alt,
                            caption: shot.caption,
                          })
                        }
                        className="group relative cursor-zoom-in bg-surface-mist p-2.5"
                      >
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          className="h-auto w-full rounded-xl border border-surface-line bg-white object-contain"
                        />
                        <p className="mt-2 text-center text-xs font-semibold text-ink-soft">
                          {shot.caption}
                        </p>
                      </div>
                    </AppFrame>
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-12 text-center">
        <a
          href="#contacto"
          className="group inline-flex h-12 items-center justify-center rounded-xl bg-brand-500 px-7 text-sm font-semibold text-white shadow-soft transition-all hover:bg-brand-600 hover:shadow-lift sm:text-base"
        >
          Ver cómo sería en tu entidad
          <ArrowRight
            className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </a>
      </div>

      {zoomedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setZoomedImage(null)}
        >
          <div
            className="relative max-h-[92vh] max-w-6xl overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-surface-line bg-surface-mist px-4 py-3">
              <p className="text-xs font-bold text-ink sm:text-sm">{zoomedImage.caption}</p>
              <button
                type="button"
                onClick={() => setZoomedImage(null)}
                className="rounded-lg p-1 text-ink-muted hover:bg-white hover:text-ink"
                aria-label="Cerrar vista ampliada"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-surface-mist p-2 sm:p-4">
              <img
                src={zoomedImage.src}
                alt={zoomedImage.alt}
                className="mx-auto h-auto max-w-full rounded-lg shadow-sm"
              />
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
