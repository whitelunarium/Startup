"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

const layoutClasses: Record<Product["layout"], string> = {
  standard: "md:col-span-1 md:row-span-1",
  tall: "md:col-span-1 md:row-span-2",
  wide: "md:col-span-2 md:row-span-1",
  feature: "md:col-span-2 md:row-span-2",
};

const mediaClasses: Record<Product["layout"], string> = {
  standard: "aspect-[4/5]",
  tall: "aspect-[4/6]",
  wide: "aspect-[16/10]",
  feature: "aspect-[4/5] md:aspect-[16/18]",
};

export function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <motion.article
      className={`group ${layoutClasses[product.layout]}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <a href="#" className="block space-y-4">
        <div className={`relative overflow-hidden bg-fog ${mediaClasses[product.layout]}`}>
          <Image
            src={product.frontImage}
            alt={`${product.name} front view`}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover object-center transition duration-700 ease-out group-hover:scale-[1.02] group-hover:opacity-0"
          />
          <Image
            src={product.backImage}
            alt={`${product.name} back view`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover object-center opacity-0 transition duration-700 ease-out group-hover:scale-[1.02] group-hover:opacity-100"
          />
        </div>

        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-editorial text-black/50">{product.category}</p>
            <h3 className="text-sm uppercase tracking-[0.12em] text-black">{product.name}</h3>
          </div>
          <span className="text-sm text-black/70">{product.price}</span>
        </div>
      </a>
    </motion.article>
  );
}
