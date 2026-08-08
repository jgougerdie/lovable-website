import { PageMeta } from "@/components/layout/PageMeta";
import { Hero } from "@/components/home/Hero";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { CategoriesEditorial } from "@/components/home/CategoriesEditorial";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { FeaturedBundle } from "@/components/home/FeaturedBundle";
import { BrandStatement } from "@/components/home/BrandStatement";
import { EffectsShowcase } from "@/components/home/EffectsShowcase";
import { Testimonials } from "@/components/home/Testimonials";

export default function Home() {
  return (
    <>
      <PageMeta
        title="Tools for the Next Frame"
        description="Professional video effects, motion graphics, transitions and creative assets for editors, filmmakers and motion designers."
      />
      <Hero />
      <FeaturedProducts />
      <CategoriesEditorial />
      <BeforeAfter />
      <FeaturedBundle />
      <BrandStatement />
      <EffectsShowcase />
      <Testimonials />
    </>
  );
}
