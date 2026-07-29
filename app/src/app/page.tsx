import Hero from "@/components/shop/hero";
import HeroCarousel from "@/components/shop/hero-carousel";
import HomeFeature from "@/components/shop/home-features";
import ProductList from "@/components/shop/product-list";
import CategorySection from "@/components/shop/category-list";
import Footer from "@/components/layouts/Footer";
import SectionReveal from "@/components/ui/section-reveal";

export default function Home() {
  return (
    <>
      <main className="flex flex-col">
        <SectionReveal>
        <Hero />
        </SectionReveal>

        <SectionReveal>
        <HeroCarousel />
        </SectionReveal>


        <SectionReveal>
        <CategorySection />
        </SectionReveal>


        <SectionReveal>
        <HomeFeature />
        </SectionReveal>


        <SectionReveal>
        <ProductList />
        </SectionReveal>
        </main>
      <Footer />
    </>
  );
}
