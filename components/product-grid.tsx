import { ProductCard } from "@/components/product-card";
import { SectionReveal } from "@/components/section-reveal";
import type { Product } from "@/data/products";

type ProductGridProps = {
  products: Product[];
};

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <SectionReveal id="collection" className="px-4 pb-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 gap-x-5 gap-y-10 md:auto-rows-[minmax(240px,_auto)] md:grid-cols-2 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 2} />
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}
