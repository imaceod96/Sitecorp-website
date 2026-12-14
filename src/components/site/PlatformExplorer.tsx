import { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  ArrowRight,
  Briefcase,
  Building2,
  CalendarCheck2,
  Check,
  ChevronDown,
  Coins,
  Expand,
  FileSpreadsheet,
  GraduationCap,
  HardHat,
  LayoutDashboard,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { Section, SectionHeading } from "./Layout";
import { Reveal } from "./Reveal";
import { AppFrame } from "./mockups/AppFrame";
import { PRODUCT_SCREENSHOTS, type ScreenshotKey } from "@/lib/screenshots";

export interface PlatformExplorerProps {
  activeModuleId: string;
  onSelectModule: (moduleId: string) => void;
}

export interface ModuleItem {
  id: string;
  tabLabel: string;
  icon: typeof LayoutDashboard;
  title: string;
  description: string;
  points: string[];
  images: {
    key: ScreenshotKey;
    caption: string;
  }[];
}

export const PLATFORM_MODULES: ModuleItem[] = [
  {
    id: "resumen",
    tabLabel: "Resumen",
    icon: LayoutDashboard,
    title: "El estado de tu plantilla de un vistazo",
    description:
      "Al entrar ves la plantilla autorizada, los trabajadores activos, las vacantes y el porcentaje de ocupación, con avisos de contratos vencidos y datos por completar.",
    points: [
      "Indicadores al momento",
      "Avisos de contratos vencidos",
      "Gráficos por edad, sexo y nivel académico",
      "Vista de una entidad o del grupo",
    ],
    images: [
      { key: "heroResumen", caption: "Resumen ejecutivo de la entidad" },
      { key: "resumenAlertas", caption: "Avisos de contratos vencidos" },
      { key: "resumenReportes", caption: "Reportes de la plantilla por edad y sexo" },
    ],
  },
  {
    id: "organizacion",
    tabLabel: "Organización",
    icon: Building2,
    title: "Grupo, empresas y UEBs en una misma plataforma",
    description:
      "Cambias en un clic entre el grupo, sus empresas y sus UEBs. Cada entidad trabaja con sus propios datos y la dirección ve el consolidado.",
    points: [
      "Árbol Grupo → Empresa → UEB",
      "Buscador de entidades",
      "Datos separados por entidad",
      "Vista consolidada",
    ],
    images: [
      { key: "organizacionSelectorActual", caption: "Selector de entidades" },
      { key: "organizacionArbol", caption: "Árbol de entidades disponibles" },
    ],
  },
  {
    id: "personas",
    tabLabel: "Personas",
    icon: Users,
    title: "El expediente completo de cada trabajador",
    description:
      "Cada trabajador tiene una ficha con datos personales, contrato vigente, documentos, vacaciones y certificados médicos. Los candidatos se registran antes de contratar y sus datos pasan solos a la ficha.",
    points: [
      "Buscador por nombre, carné o código",
      "Ficha con historial",
      "Contrato vigente y anexos",
      "Expediente documental en PDF",
    ],
    images: [
      { key: "personasDirectorio", caption: "Directorio de trabajadores" },
      { key: "personasDatosPersonales", caption: "Ficha: datos personales" },
      { key: "personasContrato", caption: "Ficha: contrato, jornada y salario" },
      { key: "personasDocumentos", caption: "Ficha: expediente documental" },
      { key: "personasCandidatos", caption: "Listado de candidatos" },
    ],
  },
  {
    id: "plantilla",
    tabLabel: "Plantilla y Anexo 14B",
    icon: FileSpreadsheet,
    title: "Tu plantilla organizada igual que el Anexo 14B",
    description:
      "La plantilla se ordena por área, cargo y puesto. Ves las plazas ocupadas y vacantes y exportas el Anexo 14B cuando lo pidan.",
    points: [
      "Plazas autorizadas, ocupadas y vacantes",
      "Exportar Anexo 14B",
      "Nuevo trabajador o migración desde la plantilla",
      "Configurar estructura",
    ],
    images: [
      { key: "plantillaAnexo14b", caption: "Plantilla por área con Exportar Anexo14B" },
      { key: "plantillaPlazasVacantes", caption: "Plazas ocupadas y vacantes por cargo" },
    ],
  },
  {
    id: "contratacion",
    tabLabel: "Contratación",
    icon: Briefcase,
    title: "Cubre las vacantes sin papeleo",
    description:
      "Ves qué puestos tienen vacantes y los cubres desde la misma pantalla. Eliges persona, tipo de contrato y fecha, y el sistema completa puesto, salario y funciones.",
    points: [
      "Vacantes al momento",
      "Búsqueda de candidatos",
      "Funciones por puesto",
      "Pluriempleo",
    ],
    images: [
      { key: "contratacionVacantes", caption: "Puestos cubiertos y con vacantes" },
      { key: "contratacionCubrirPuesto", caption: "Formulario para cubrir un puesto" },
    ],
  },
  {
    id: "prenomina",
    tabLabel: "Prenómina",
    icon: Coins,
    title: "La prenómina del mes, lista para pagar",
    description:
      "Cada mes la prenómina sale de la plantilla, el salario, los días trabajados y las incidencias. Cierras el período, lo exportas a Excel y queda guardado. Los salarios salen de la escala de la entidad y del pago por antigüedad.",
    points: [
      "Días y horas calculados",
      "Prenómina ordinaria y de feriados",
      "Exportar a Excel",
      "Historial de períodos",
    ],
    images: [
      { key: "prenominaDetalle", caption: "Prenómina de octubre cerrada" },
      { key: "prenominaPeriodos", caption: "Períodos de prenómina" },
      { key: "prenominaEscalaSalarial", caption: "Escala salarial de la entidad" },
    ],
  },
  {
    id: "vacaciones",
    tabLabel: "Vacaciones y licencias",
    icon: CalendarCheck2,
    title: "Vacaciones y certificados médicos al día",
    description:
      "Cada trabajador tiene su saldo, su próximo devengo y su historial. Los certificados médicos se registran con fechas y documento, y se genera el modelo SC-4-04.",
    points: [
      "Saldo y devengo automático",
      "Aviso de límite de acumulación",
      "Modelo SC-4-04",
      "Historial por trabajador",
    ],
    images: [
      { key: "vacacionesSaldos", caption: "Saldos de vacaciones" },
      { key: "vacacionesFicha", caption: "Vacaciones de un trabajador" },
      { key: "vacacionesLicencias", caption: "Registro de certificados médicos" },
    ],
  },
  {
    id: "capacitacion",
    tabLabel: "Capacitación",
    icon: GraduationCap,
    title: "El plan de capacitación de todo el año",
    description:
      "Planificas el calendario anual por área, guardas los temas con sus documentos Word y PDF y marcas quién participó. Lo recibido queda en la ficha del trabajador.",
    points: [
      "Calendario anual",
      "Carpetas por área",
      "Documentos por tema",
      "Participantes por sesión",
    ],
    images: [
      { key: "capacitacionCalendario", caption: "Calendario anual de capacitaciones" },
      { key: "capacitacionCarpetas", caption: "Carpetas por área con temas y sesiones" },
    ],
  },
  {
    id: "sst",
    tabLabel: "SST",
    icon: HardHat,
    title: "Seguridad y Salud en el Trabajo en un solo módulo",
    description:
      "Capacitaciones de seguridad por cargo, matriz de riesgos y plan de medidas, equipos de protección, inspecciones, accidentes, salud ocupacional y comité.",
    points: [
      "Matriz probabilidad × severidad",
      "EPP por cargo y entregas",
      "Registro de accidentes e incidentes",
      "Chequeos de aptitud",
    ],
    images: [
      { key: "sstPanel", caption: "Panel de SST" },
      { key: "sstMatrizRiesgos", caption: "Matriz de riesgos" },
      { key: "sstEpp", caption: "Equipos de protección por cargo" },
      { key: "sstAccidentesSalud", caption: "Accidentes y control de aptitud" },
    ],
  },
  {
    id: "altas-bajas",
    tabLabel: "Altas y bajas",
    icon: ArrowLeftRight,
    title: "El registro de altas y bajas, siempre completo",
    description:
      "Cada alta, baja y reincorporación queda registrada con número, fecha, procedencia y motivo, y se exporta a Excel en el formato oficial.",
    points: [
      "Historial de la entidad",
      "Reincorporaciones sin duplicar al trabajador",
      "Aviso de datos incompletos",
      "Exportar a Excel",
    ],
    images: [
      { key: "altasBajasRegistro", caption: "Registro de altas y bajas" },
    ],
  },
  {
    id: "seguridad",
    tabLabel: "Seguridad y roles",
    icon: ShieldCheck,
    title: "Cada persona ve solo lo que le corresponde",
    description:
      "Creas los roles de cada entidad y eliges qué puede ver o modificar cada uno entre 47 permisos. Un usuario de una UEB no ve los datos de otra y cada cambio queda registrado.",
    points: [
      "Roles por entidad",
      "Salarios protegidos",
      "Permisos para ver o gestionar",
      "Historial para auditorías",
    ],
    images: [
      { key: "seguridadPermisosRol", caption: "Permisos del rol Administrador" },
    ],
  },
];

export function PlatformExplorer({
  activeModuleId,
  onSelectModule,
}: PlatformExplorerProps) {
  const [imageIndices, setImageIndices] = useState<Record<string, number>>({});
  const [zoomedImage, setZoomedImage] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  const activeModule =
    PLATFORM_MODULES.find((m) => m.id === activeModuleId) || PLATFORM_MODULES[0];
  const currentImgIndex = imageIndices[activeModule.id] ?? 0;
  const currentImgEntry =
    activeModule.images[currentImgIndex] || activeModule.images[0];
  const currentShot = PRODUCT_SCREENSHOTS[currentImgEntry.key];

  // Reset to first image if out of range when switching modules
  useEffect(() => {
    if (imageIndices[activeModule.id] === undefined) {
      setImageIndices((prev) => ({ ...prev, [activeModule.id]: 0 }));
    }
  }, [activeModule.id, imageIndices]);

  const setModuleImageIndex = (modId: string, idx: number) => {
    setImageIndices((prev) => ({ ...prev, [modId]: idx }));
  };

  return (
    <Section id="modulos" tone="mist" className="relative overflow-hidden py-20 sm:py-24">
      <SectionHeading
        eyebrow="Módulos de la plataforma"
        title="Todo lo que gestiona Capital Humano, en un solo lugar"
        description="Recorre las pantallas reales de Sitecorp módulo a módulo y comprueba cómo se conectan la plantilla, las personas, la prenómina, la capacitación y la SST."
      />

      {/* Desktop View: 11 Left Tabs + Right Details & Gallery */}
      <div className="mx-auto mt-14 hidden max-w-[1200px] lg:block">
        <div className="grid gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left Module Selector (11 modules) */}
          <div className="lg:col-span-3 space-y-1.5" role="tablist" aria-label="Módulos de Sitecorp">
            {PLATFORM_MODULES.map((mod) => {
              const Icon = mod.icon;
              const isSelected = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectModule(mod.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                    isSelected
                      ? "border-brand-500 bg-white text-ink shadow-card ring-1 ring-brand-500/30"
                      : "border-transparent bg-white/75 text-ink-soft hover:border-surface-line hover:bg-white hover:text-ink"
                  }`}
                >
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors ${
                      isSelected
                        ? "bg-brand-500 text-white"
                        : "bg-surface-mist text-brand-600"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="text-xs font-bold leading-tight">{mod.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Right Content & Gallery */}
          <div className="lg:col-span-9">
            <Reveal key={activeModule.id}>
              <div className="rounded-2xl border border-surface-line bg-white p-6 shadow-card">
                {/* Module Text + 3-4 Points */}
                <div className="mb-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#AEE1EC] bg-[#F4FAFC] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#12434F]">
                    {activeModule.tabLabel}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-extrabold text-ink">
                    {activeModule.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {activeModule.description}
                  </p>

                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {activeModule.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-xs font-semibold text-ink-soft sm:text-sm"
                      >
                        <Check className="h-4 w-4 shrink-0 text-teal-600" aria-hidden />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Large Browser Frame Image */}
                <AppFrame
                  url={currentShot.url}
                  actions={
                    <button
                      type="button"
                      onClick={() =>
                        setZoomedImage({
                          src: currentShot.src,
                          alt: currentShot.alt,
                          caption: currentImgEntry.caption,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-surface-line bg-surface-mist px-2.5 py-1 text-[11px] font-semibold text-brand-600 transition-colors hover:border-brand-300 hover:bg-brand-50"
                    >
                      <Expand className="h-3 w-3" aria-hidden />
                      Ampliar vista
                    </button>
                  }
                >
                  <div className="bg-surface-mist p-3">
                    <div
                      onClick={() =>
                        setZoomedImage({
                          src: currentShot.src,
                          alt: currentShot.alt,
                          caption: currentImgEntry.caption,
                        })
                      }
                      className="group relative cursor-zoom-in overflow-hidden rounded-xl border border-surface-line bg-white shadow-sm"
                    >
                      <img
                        src={currentShot.src}
                        alt={currentShot.alt}
                        loading="lazy"
                        className={
                          "portrait" in currentShot && currentShot.portrait
                            ? "mx-auto max-h-[500px] w-auto object-contain p-2"
                            : "h-auto w-full object-contain"
                        }
                      />
                      <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg bg-ink/85 px-3 py-1.5 text-xs font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5" aria-hidden />
                        Ampliar vista
                      </div>
                    </div>

                    {/* Pie de foto */}
                    <p className="mt-2.5 text-center text-xs font-semibold text-ink-soft">
                      {currentImgEntry.caption}
                    </p>
                  </div>
                </AppFrame>

                {/* Clickable Thumbnails below (when module has 2+ images, or always nicely aligned) */}
                {activeModule.images.length > 1 && (
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                    {activeModule.images.map((imgItem, idx) => {
                      const thumbShot = PRODUCT_SCREENSHOTS[imgItem.key];
                      const isCurrent = idx === currentImgIndex;
                      return (
                        <button
                          key={imgItem.key}
                          type="button"
                          onClick={() => setModuleImageIndex(activeModule.id, idx)}
                          className={`group overflow-hidden rounded-xl border bg-surface-mist p-1.5 text-left transition-all ${
                            isCurrent
                              ? "border-brand-500 ring-2 ring-brand-500/25 bg-white shadow-sm"
                              : "border-surface-line opacity-80 hover:border-brand-300 hover:opacity-100"
                          }`}
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-white">
                            <img
                              src={thumbShot.src}
                              alt={thumbShot.alt}
                              loading="lazy"
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                          <p className="mt-1.5 line-clamp-2 text-[11px] font-semibold leading-snug text-ink-soft group-hover:text-brand-600">
                            {imgItem.caption}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Mobile View: Accordion with Swipeable Horizontal Gallery */}
      <div className="mt-10 space-y-3 lg:hidden">
        {PLATFORM_MODULES.map((mod) => {
          const Icon = mod.icon;
          const isOpen = mod.id === activeModule.id;
          return (
            <div
              key={mod.id}
              className={`overflow-hidden rounded-2xl border bg-white transition-all ${
                isOpen ? "border-brand-500 shadow-card" : "border-surface-line shadow-sm"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => onSelectModule(mod.id)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
                      isOpen ? "bg-brand-500 text-white" : "bg-surface-mist text-brand-600"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="font-display text-sm font-bold text-ink">
                    {mod.tabLabel}
                  </span>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${
                    isOpen ? "rotate-180 text-brand-600" : ""
                  }`}
                  aria-hidden
                />
              </button>

              {isOpen && (
                <div className="border-t border-surface-line px-4 pb-5 pt-4">
                  <h3 className="font-display text-lg font-extrabold text-ink">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {mod.description}
                  </p>

                  <ul className="mt-3 space-y-1.5">
                    {mod.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-2 text-xs font-semibold text-ink-soft"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-teal-600" aria-hidden />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Swipeable gallery on mobile */}
                  <div className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2">
                    {mod.images.map((imgItem) => {
                      const shot = PRODUCT_SCREENSHOTS[imgItem.key];
                      return (
                        <div
                          key={imgItem.key}
                          className="w-[92%] shrink-0 snap-center sm:w-[85%]"
                        >
                          <AppFrame
                            url={shot.url}
                            actions={
                              <button
                                type="button"
                                onClick={() =>
                                  setZoomedImage({
                                    src: shot.src,
                                    alt: shot.alt,
                                    caption: imgItem.caption,
                                  })
                                }
                                className="inline-flex items-center gap-1 rounded-lg border border-surface-line bg-surface-mist px-2 py-0.5 text-[10px] font-semibold text-brand-600"
                              >
                                <Expand className="h-2.5 w-2.5" aria-hidden />
                                Ampliar vista
                              </button>
                            }
                          >
                            <div
                              onClick={() =>
                                setZoomedImage({
                                  src: shot.src,
                                  alt: shot.alt,
                                  caption: imgItem.caption,
                                })
                              }
                              className="bg-surface-mist p-2"
                            >
                              <img
                                src={shot.src}
                                alt={shot.alt}
                                loading="lazy"
                                className={
                                  "portrait" in shot && shot.portrait
                                    ? "mx-auto max-h-[340px] w-auto rounded-lg object-contain"
                                    : "h-auto w-full rounded-lg object-contain"
                                }
                              />
                              <p className="mt-2 text-center text-[11px] font-semibold text-ink-soft">
                                {imgItem.caption}
                              </p>
                            </div>
                          </AppFrame>
                        </div>
                      );
                    })}
                  </div>
                  {mod.images.length > 1 && (
                    <p className="mt-1 text-center text-[11px] text-ink-muted">
                      Desliza lateralmente para ver {mod.images.length} pantallas
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Explorer CTA */}
      <div className="mt-12 text-center">
        <a
          href="#contacto"
          className="group inline-flex h-12 items-center justify-center rounded-xl bg-brand-500 px-7 text-sm font-semibold text-white shadow-soft transition-all hover:bg-brand-600 hover:shadow-lift sm:text-base"
        >
          Quiero ver estos módulos con mis datos
          <ArrowRight
            className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </a>
      </div>

      {/* Lightbox Modal */}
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
