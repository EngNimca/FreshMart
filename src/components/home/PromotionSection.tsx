import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

import Container from "@/components/layout/Container";
import PromotionCarousel from "@/components/home/PromotionCarousel";

export default function PromotionSection() {
  const slides = [
    // Vegetable Promotion
    <article
      key="vegetables"
      className="grid w-full overflow-hidden rounded-xl bg-[#F4F4F2] sm:min-h-[320px] sm:grid-cols-[1fr_1fr]"
    >
      <div className="relative z-10 flex flex-col items-start justify-center gap-5 p-7 sm:p-8">
        <span className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-foreground">
          Everyday Freshness
        </span>

        <h2 className="font-heading text-3xl font-bold leading-tight text-foreground lg:text-4xl">
          Purely Fresh Vegetables
        </h2>

        <p className="text-sm leading-relaxed text-muted sm:text-base">
          Discover colorful vegetables and fresh ingredients
          for your everyday meals.
        </p>

        <Link
          href="/shop?category=vegetables"
          className="inline-flex items-center gap-3 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          Shop Now
          <FiArrowRight size={18} />
        </Link>
      </div>

      <div className="relative min-w-0 overflow-hidden aspect-[4/3] sm:aspect-auto sm:min-h-[320px]">
        <Image
          src="/images/banners/vegetables-promo-transparent.png"
          alt="Fresh vegetables in woven baskets"
          fill
          draggable={false}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
          className="pointer-events-none origin-bottom scale-110 object-contain object-bottom"
        />
      </div>
    </article>,

    // Fruit Promotion
    <article
      key="fruits"
      className="grid w-full overflow-hidden rounded-xl bg-accent sm:min-h-[320px] sm:grid-cols-[1fr_1fr]"
    >
      <div className="relative z-10 flex flex-col items-start justify-center gap-5 p-7 sm:p-8">
        <span className="rounded-full bg-white/40 px-4 py-2 text-sm font-medium text-foreground">
          Seasonal Favorites
        </span>

        <h2 className="font-heading text-3xl font-bold leading-tight text-foreground lg:text-4xl">
          Fresh Fruits, Pure Quality
        </h2>

        <p className="text-sm leading-relaxed text-foreground/75 sm:text-base">
          Enjoy naturally sweet mangoes, oranges and your
          favorite seasonal fruits.
        </p>

        <Link
          href="/shop?category=fruits"
          className="inline-flex items-center gap-3 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          Shop Now
          <FiArrowRight size={18} />
        </Link>
      </div>

      <div className="relative min-w-0 overflow-hidden aspect-[4/3] sm:aspect-auto sm:min-h-[320px]">
        <Image
          src="/images/banners/fruits-promo-transparent.png"
          alt="A colorful selection of fresh fruits"
          fill
          draggable={false}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
          className="pointer-events-none origin-bottom scale-110 object-contain object-bottom"
        />
      </div>
    </article>,
  ];

  return (
    <section className="section-spacing">
      <Container>
        <PromotionCarousel slides={slides} />
      </Container>
    </section>
  );
}