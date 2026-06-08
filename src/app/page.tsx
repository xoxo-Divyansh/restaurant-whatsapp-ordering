import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AboutSection } from "@/components/sections/about-section";
import { ContactCta } from "@/components/sections/contact-cta";
import { HeroSection } from "@/components/sections/hero-section";
import { MenuPreview } from "@/components/sections/menu-preview";
import { OffersPreview } from "@/components/sections/offers-preview";
import { PopularDishesPreview } from "@/components/sections/popular-dishes-preview";
import { restaurant } from "@/data/restaurant";

export default function Home() {
  return (
    <>
      <SiteHeader restaurant={restaurant} />
      <main>
        <HeroSection restaurant={restaurant} />
        <PopularDishesPreview />
        <MenuPreview />
        <OffersPreview />
        <AboutSection />
        <ContactCta restaurant={restaurant} />
      </main>
      <SiteFooter restaurant={restaurant} />
    </>
  );
}
