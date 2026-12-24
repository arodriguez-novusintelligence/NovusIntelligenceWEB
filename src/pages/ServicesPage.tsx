import { PageMetaTags } from "@/components/seo/PageMetaTags";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CTA } from "@/components/sections/CTA";
import { PageHeader } from "@/components/sections/PageHeader";

export function ServicesPage() {
  return (
    <>
      <PageMetaTags
        title="Servicios — Novus Intelligence Solutions"
        description="Cinco pilares de servicio: IA, sistemas multiagente, automatización inteligente, integración cloud y analítica avanzada."
      />

      <PageHeader
        eyebrow="Servicios"
        title={
          <>
            Cinco capacidades que <span className="text-primary">construyen ventaja competitiva</span>
          </>
        }
        intro="Combinamos IA, ingeniería cloud y entendimiento de negocio para llevar tus iniciativas de la idea a producción — con gobernanza, seguridad y resultados medibles."
      />

      <ServicesGrid heading={false} />
      <CTA />
    </>
  );
}
