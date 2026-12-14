import { ArrowRight, Building, CalendarClock, Receipt } from "lucide-react";
import { Section, SectionHeading } from "./Layout";
import { Reveal } from "./Reveal";

export function PricingImplantation() {
  return (
    <Section id="precios" tone="white" className="py-20 sm:py-24">
      <SectionHeading
        eyebrow="Precios e implantación"
        title="Cómo empezar con Sitecorp"
        description="Te mostramos la plataforma en una demostración y preparamos una propuesta adaptada a la estructura y tamaño de tu entidad."
      />

      <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
        <Reveal delay={0}>
          <div className="flex h-full flex-col rounded-2xl border border-surface-line bg-surface-mist p-7 shadow-soft">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-brand-600 shadow-xs">
              <Building className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="mt-4 font-display text-lg font-extrabold text-ink">Modalidad</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              En la nube. Tu equipo entra desde el navegador en app.sitecorp.cu, sin instalar nada.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="flex h-full flex-col rounded-2xl border border-brand-200 bg-brand-50/40 p-7 shadow-card">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500 text-white shadow-xs">
              <Receipt className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="mt-4 font-display text-lg font-extrabold text-ink">Precio</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Según el tamaño de tu entidad. Te enviamos una propuesta después de la demostración.
            </p>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="flex h-full flex-col rounded-2xl border border-surface-line bg-surface-mist p-7 shadow-soft">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-brand-600 shadow-xs">
              <CalendarClock className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="mt-4 font-display text-lg font-extrabold text-ink">Implantación</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Unas 4 semanas. Incluye la configuración inicial de tu estructura y la capacitación de
              tu equipo para usar el sistema.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="mt-10 text-center">
        <a
          href="#contacto"
          className="group inline-flex h-12 items-center justify-center rounded-xl bg-brand-500 px-7 text-sm font-semibold text-white shadow-soft transition-all hover:bg-brand-600 hover:shadow-lift sm:text-base"
        >
          Pedir una propuesta para mi entidad
          <ArrowRight
            className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </a>
      </div>
    </Section>
  );
}
