import { CheckCircle2, XCircle } from "lucide-react";
import { Section, SectionHeading } from "./Layout";
import { Reveal } from "./Reveal";

const BEFORE_ITEMS = [
  "Plantilla en Excel",
  "Expedientes en carpetas",
  "Contratos que vencen sin aviso",
  "Prenómina a mano",
  "Cada UEB con su propia versión de los datos",
];

const AFTER_ITEMS = [
  "Una sola base para todo el grupo",
  "Avisos de contratos vencidos",
  "Prenómina calculada desde la plantilla",
  "Cada UEB en su espacio con la dirección viendo el consolidado",
];

export function BeforeAfter() {
  return (
    <Section id="comparativa" tone="white" className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Antes y después"
        title="Deja atrás las hojas de cálculo sueltas"
      />

      <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col rounded-2xl border border-surface-line bg-surface-mist p-7 shadow-soft">
            <span className="inline-flex w-fit rounded-xl border border-surface-line bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink-muted">
              Antes
            </span>
            <h3 className="mt-4 font-display text-lg font-extrabold text-ink">
              Trabajo fragmentado y manual
            </h3>
            <ul className="mt-5 space-y-3.5">
              {BEFORE_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-muted">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600/80" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="flex h-full flex-col rounded-2xl border border-brand-200 bg-brand-50/40 p-7 shadow-card">
            <span className="inline-flex w-fit rounded-xl border border-[#AEE1EC] bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#12434F]">
              Con Sitecorp
            </span>
            <h3 className="mt-4 font-display text-lg font-extrabold text-ink">
              Toda la organización alineada
            </h3>
            <ul className="mt-5 space-y-3.5">
              {AFTER_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-medium text-ink-soft">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
