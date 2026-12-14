import type { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, HelpCircle } from "lucide-react";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Layout";

interface FaqItem {
  question: string;
  answer: ReactNode;
}

const FAQS: FaqItem[] = [
  {
    question: "¿Qué es Sitecorp y para quién es?",
    answer:
      "Sitecorp es una plataforma de gestión de Capital Humano diseñada para grupos empresariales, empresas estatales, UEBs y organizaciones cubanas. Centraliza plantilla y Anexo 14B, expedientes laborales, contratación, prenómina, vacaciones, capacitación y SST en un mismo sistema.",
  },
  {
    question: "¿Sirve para un grupo con varias empresas y UEBs?",
    answer:
      "Sí. Puedes manejar todo el árbol Grupo → Empresa → UEB dentro de la misma plataforma y cambiar de entidad en un clic. Cada unidad opera con sus propios datos mientras la dirección consulta la situación consolidada.",
  },
  {
    question: "¿Cómo pasamos los datos desde Excel?",
    answer:
      "Descargas la plantilla Excel oficial desde Ajustes y subes la información de tus trabajadores. El sistema revisa y valida los datos antes de importarlos para evitar errores o duplicidades.",
  },
  {
    question: "¿Calcula la prenómina y se puede exportar?",
    answer:
      "Sí. Cada mes la prenómina se calcula a partir de la plantilla, la escala salarial, el pago por antigüedad, los días trabajados y las incidencias. Puedes revisar los totales, cerrar el período y exportarlo directamente a Excel.",
  },
  {
    question: "¿Incluye vacaciones, certificados médicos, capacitación y SST?",
    answer:
      "Sí. Controla saldos y devengos de vacaciones con avisos de límite, registra certificados médicos emitiendo el modelo SC-4-04, organiza el plan anual de capacitación y gestiona todo el módulo de Seguridad y Salud en el Trabajo.",
  },
  {
    question: "¿Funciona en la nube o en nuestro servidor?",
    answer:
      "Sitecorp funciona en la nube. Solo necesitas un navegador y conexión a internet para entrar en app.sitecorp.cu. No hay que instalar programas ni mantener servidores.",
  },
  {
    question: "¿Quién puede ver los salarios y los datos personales?",
    answer:
      "Únicamente las personas a las que asignes esos permisos dentro de su entidad. Puedes crear roles propios para dirección, especialistas de Capital Humano o responsables de área y restringir el acceso a salarios y expedientes.",
  },
  {
    question: "¿Cumple con la Ley 149/2022?",
    answer:
      "Sí. Sitecorp está pensado para cumplir con la Ley No. 116 (Código de Trabajo) y la Ley No. 149/2022 de Protección de Datos Personales, aplicando separación por entidad, permisos por rol y registro de cambios.",
  },
  {
    question: "¿Cuánto cuesta?",
    answer:
      "El precio depende de la cantidad de entidades y trabajadores de tu organización. Tras la demostración te enviamos una propuesta ajustada al tamaño de tu entidad. La implantación dura unas 4 semanas, con la configuración inicial y la capacitación incluidas.",
  },
  {
    question: "¿Cómo es la demostración?",
    answer:
      "Es una sesión práctica de unos 30 minutos donde te mostramos la plataforma en vivo con un ejemplo parecido a tu organización. Revisamos contigo la plantilla, los contratos, la prenómina y resolvemos todas las dudas de tu equipo.",
  },
];

export function Faq() {
  return (
    <Section id="faq" tone="mist" className="py-20 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Preguntas frecuentes"
            title="Respuestas claras antes de solicitar tu demostración"
            description="Resolvemos las dudas habituales de directivos y especialistas de Capital Humano sobre implantación, uso diario y seguridad."
          />

          <Reveal delay={120} className="mt-8">
            <div className="rounded-2xl border border-surface-line bg-white p-6 shadow-soft">
              <div className="flex items-center gap-2 text-brand-600">
                <HelpCircle className="h-5 w-5" aria-hidden />
                <h3 className="font-display text-base font-bold text-ink">
                  ¿Tienes otra duda sobre tu entidad?
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                Escríbenos o solicita una demostración guiada y revisamos tu estructura sin compromiso.
              </p>
              <a
                href="#contacto"
                className="group mt-4 inline-flex items-center gap-2 text-xs font-bold text-brand-600 hover:text-brand-700"
              >
                Solicitar demostración
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <Accordion
            type="single"
            collapsible
            className="divide-y divide-surface-line rounded-2xl border border-surface-line bg-white px-5 shadow-sm sm:px-6"
          >
            {FAQS.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`} className="border-b-0">
                <AccordionTrigger className="py-5 text-left font-display text-sm font-bold text-ink hover:text-brand-600 hover:no-underline sm:text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </Section>
  );
}