import { ArrowRight, Briefcase, Building2, Layers, Network } from "lucide-react";
import { Section, SectionHeading } from "./Layout";
import { Reveal } from "./Reveal";

interface OrgSolution {
  id: string;
  icon: typeof Building2;
  title: string;
  description: string;
}

const ORG_SOLUTIONS: OrgSolution[] = [
  {
    id: "grupos",
    icon: Building2,
    title: "Grupos empresariales",
    description:
      "Supervisa todas las empresas y UEBs del grupo desde una misma plataforma sin pedir reportes manuales cada semana. La dirección consulta el estado consolidado mientras cada entidad gestiona su día a día.",
  },
  {
    id: "empresas",
    icon: Briefcase,
    title: "Empresas con estructura funcional",
    description:
      "Ordena tus direcciones, departamentos y centros de trabajo bajo una sola entidad jurídica. Controla plantilla autorizada, contratación, prenómina y expedientes con total claridad.",
  },
  {
    id: "ueb",
    icon: Layers,
    title: "Unidades Empresariales de Base (UEB)",
    description:
      "Cada UEB opera de forma autónoma sobre sus propios trabajadores, plazas e incidencias sin mezclarse con otras unidades. La empresa cabecera mantiene la visión unificada y el control normativo.",
  },
  {
    id: "multinivel",
    icon: Network,
    title: "Organizaciones multinivel",
    description:
      "Adapta el sistema a tantos niveles jerárquicos como necesite tu entidad, desde la dirección general hasta talleres, brigadas o turnos. Cada responsable accede exactamente a la información de su ámbito.",
  },
];

export function Solutions() {
  return (
    <Section id="soluciones" tone="mist" className="py-20 sm:py-24">
      <SectionHeading
        eyebrow="Soluciones"
        title="Se adapta a la estructura real de tu organización"
        description="Ya dirijas un grupo completo, una empresa individual o una red de UEBs, trabajas sobre la misma estructura con la que operas cada día."
      />

      <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ORG_SOLUTIONS.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.id} delay={index * 70}>
              <div className="flex h-full flex-col rounded-2xl border border-surface-line bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-10 text-center">
        <a
          href="#contacto"
          className="group inline-flex h-12 items-center justify-center rounded-xl bg-brand-500 px-7 text-sm font-semibold text-white shadow-soft transition-all hover:bg-brand-600 hover:shadow-lift sm:text-base"
        >
          Valorar encaje en mi organización
          <ArrowRight
            className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </a>
      </div>
    </Section>
  );
}