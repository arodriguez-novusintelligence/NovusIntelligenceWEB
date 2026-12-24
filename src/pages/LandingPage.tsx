import { Needs } from "@/components/sections/Needs";
import { PageMetaTags } from "@/components/seo/PageMetaTags";
import { Hero } from "@/components/sections/Hero";
import { SolutionsGrid } from "@/components/sections/SolutionsGrid";
import { FeaturedDemos } from "@/components/sections/FeaturedDemos";
import { Methodology } from "@/components/sections/Methodology";
import { Testimonials } from "@/components/sections/Testimonials";
import { Partners } from "@/components/sections/Partners";
import { CTA } from "@/components/sections/CTA";
import { meta } from "@/content/site";

// Orden de la adenda de diseño: hero con demo → divisiones → demos destacadas →
// metodología → prueba social verificada → infraestructura → CTA.
export function LandingPage() {
  return (
    <>
      <PageMetaTags title={meta.defaultTitle} description={meta.defaultDescription} />
      <Hero />
      <Needs />
      <SolutionsGrid />
      <FeaturedDemos />
      <Methodology />
      <Testimonials />
      <Partners />
      <CTA />
    </>
  );
}
