import { useState } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { PlatformExplorer } from "@/components/site/PlatformExplorer";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Solutions } from "@/components/site/Solutions";
import { Security } from "@/components/site/Security";
import { PricingImplantation } from "@/components/site/PricingImplantation";
import { Faq } from "@/components/site/Faq";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";
import { LegalModal, type LegalTabId } from "@/components/site/LegalModal";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";

const Index = () => {
  const [activeModuleId, setActiveModuleId] = useState("resumen");
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [activeLegalTab, setActiveLegalTab] = useState<LegalTabId>("aviso-legal");

  const handleOpenLegal = (tab: LegalTabId) => {
    setActiveLegalTab(tab);
    setLegalModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-brand-500 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Saltar al contenido
      </a>

      {/* Navegación superior fija */}
      <Navbar />

      <main id="contenido">
        {/* Hero principal + Franja de datos */}
        <Hero onSelectModule={setActiveModuleId} />

        {/* Comparativa Antes y Después */}
        <BeforeAfter />

        {/* Explorador de los 11 módulos */}
        <PlatformExplorer
          activeModuleId={activeModuleId}
          onSelectModule={setActiveModuleId}
        />

        {/* Cómo funciona (3 pasos) */}
        <HowItWorks />

        {/* Soluciones (4 tarjetas) */}
        <Solutions />

        {/* Seguridad y permisos */}
        <Security />

        {/* Precios e implantación */}
        <PricingImplantation />

        {/* Preguntas frecuentes */}
        <Faq />

        {/* Contacto y solicitud de demostración */}
        <FinalCta onOpenPrivacy={() => handleOpenLegal("privacidad")} />
      </main>

      {/* Pie de página */}
      <Footer
        onSelectModule={setActiveModuleId}
        onOpenLegal={(tab) => handleOpenLegal(tab)}
      />

      {/* Centro Legal */}
      <LegalModal
        open={legalModalOpen}
        onOpenChange={setLegalModalOpen}
        initialTab={activeLegalTab}
      />

      {/* Botón flotante de WhatsApp */}
      <WhatsAppFloat />
    </div>
  );
};

export default Index;