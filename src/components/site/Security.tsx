import { useState } from "react";
import { Expand, EyeOff, History, KeyRound, Lock, X } from "lucide-react";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Layout";
import { AppFrame } from "./mockups/AppFrame";
import { PRODUCT_SCREENSHOTS } from "@/lib/screenshots";

const SECURITY_POINTS = [
  {
    icon: KeyRound,
    title: "Roles por entidad",
    description:
      "Creas los perfiles necesarios en cada entidad y eliges entre 47 permisos quién puede consultar o modificar cada módulo.",
  },
  {
    icon: Lock,
    title: "Salarios protegidos",
    description:
      "La información salarial y los datos personales sensibles quedan restringidos únicamente a las personas autorizadas.",
  },
  {
    icon: EyeOff,
    title: "Aislamiento entre UEBs",
    description:
      "Un usuario asignado a una UEB o empresa solo ve la información de su unidad, sin acceso a otras entidades.",
  },
  {
    icon: History,
    title: "Historial para auditorías",
    description:
      "Cada movimiento en plantilla, contratos o prenómina conserva fecha, usuario y detalle para revisiones e inspecciones.",
  },
];

export function Security() {
  const [zoomOpen, setZoomOpen] = useState(false);
  const rolesShot = PRODUCT_SCREENSHOTS.seguridadPermisosRol;

  return (
    <Section id="seguridad" tone="navy" className="relative overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute -right-20 top-1/4 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-10 h-80 w-80 rounded-full bg-brand-400/10 blur-3xl" />

      <div className="relative z-10">
        <SectionHeading
          align="center"
          tone="light"
          eyebrow="Seguridad y control de accesos"
          title="Cada persona ve solo lo que le corresponde"
          description="Define con claridad qué puede ver o gestionar cada usuario dentro de su entidad, protegiendo salarios, expedientes y auditorías conforme a la Ley No. 149/2022."
        />

        <div className="mx-auto mt-14 grid max-w-[1200px] gap-8 lg:grid-cols-12 lg:items-center">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {SECURITY_POINTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 70}>
                  <div className="flex items-start gap-4 rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-accent-300">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-teal-100/85 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <AppFrame
                url={rolesShot.url}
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
                <div
                  onClick={() => setZoomOpen(true)}
                  className="group relative cursor-zoom-in bg-surface-mist p-3"
                >
                  <img
                    src={rolesShot.src}
                    alt={rolesShot.alt}
                    loading="lazy"
                    className="h-auto w-full rounded-xl border border-surface-line bg-white object-contain"
                  />
                  <p className="mt-2.5 text-center text-xs font-semibold text-ink-soft">
                    {rolesShot.caption}
                  </p>
                </div>
              </AppFrame>
            </Reveal>
          </div>
        </div>
      </div>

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
              <p className="text-xs font-bold text-ink sm:text-sm">{rolesShot.caption}</p>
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
                src={rolesShot.src}
                alt={rolesShot.alt}
                className="mx-auto h-auto max-w-full rounded-lg shadow-sm"
              />
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}