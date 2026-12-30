import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import ProductSection from "@/components/home/ProductSection";
import PromotionSection from "@/components/home/PromotionSection";
import HowItWorks from "@/components/home/HowItWorks";
import BrandStory from "@/components/home/BrandStory";

import TrustStrip from "@/components/layout/TrustStrip";
import Newsletter from "@/components/layout/Newsletter";

import { products } from "@/data/products";
import { getLocalImage } from "@/lib/images";

export default function Home() {
  const catalogue = products.map((product) => ({
    ...product,
    image:
      product.image ??
      getLocalImage(`/images/products/${product.slug}`),
  }));

  const featuredSlugs = [
    "fresh-red-apples",
    "fresh-bananas",
    "fresh-tomatoes",
    "fresh-carrots",
    "whole-pineapple",
    "fresh-avocado",
    "fresh-mint",
    "fresh-strawberries",
  ];

  const featuredProducts = featuredSlugs.flatMap((slug) => {
    const product = catalogue.find(
      (item) => item.slug === slug
    );

    return product ? [product] : [];
  });

  const specialOffers = catalogue.filter(
    (product) =>
      product.originalPriceCents !== undefined &&
      product.originalPriceCents > product.priceCents
  );

  return (
    <main>

      <HeroSection />

      <CategorySection />

      <ProductSection
        title="Fresh picks for you"
        description="Explore a few of our everyday favorites."
        products={featuredProducts}
      />

      <PromotionSection />

      <ProductSection
        title="Special Offers"
        description="Enjoy fresh fruits and vegetables at discounted prices."
        products={specialOffers}
        href="/shop?offers=true"
        linkLabel="View all offers"
        carousel={true}
      />

      <HowItWorks />

      <BrandStory />

      <TrustStrip />

      <Newsletter />

    </main>
  );
}