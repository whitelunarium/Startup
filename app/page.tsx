import { Hero } from "@/components/hero";
import { ProductGrid } from "@/components/product-grid";
import { SectionReveal } from "@/components/section-reveal";
import { SiteHeader } from "@/components/site-header";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-canvas">
      <SiteHeader />
      <Hero />

      <SectionReveal id="editorial" className="px-4 pb-8 pt-12 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-[10px] uppercase tracking-editorial text-black/55">
              New arrival edit
            </p>
            <h2 className="max-w-xl text-3xl font-medium uppercase leading-none tracking-tight sm:text-5xl">
              The monochrome collection.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-black/65">
            Precision silhouettes, soft structure, and quiet contrast arranged in a lookbook grid
            designed for browsing, not clutter.
          </p>
        </div>
      </SectionReveal>

      <ProductGrid products={products} />

      <SectionReveal id="journal" className="px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto grid max-w-[1600px] gap-10 bg-fog px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-editorial text-black/55">
              Journal note
            </p>
            <h3 className="max-w-2xl text-3xl font-medium uppercase leading-none tracking-tight sm:text-5xl">
              Styled like print, tuned for commerce.
            </h3>
          </div>
          <div className="space-y-6">
            <p className="max-w-md text-sm leading-6 text-black/70">
              The page keeps motion restrained, imagery dominant, and UI chrome minimal so the
              collection reads like an editorial spread.
            </p>
            <button className="inline-flex items-center justify-center bg-black px-6 py-3 text-xs uppercase tracking-[0.22em] text-white transition hover:bg-black/85">
              Explore all
            </button>
          </div>
        </div>
      </SectionReveal>
    </main>
  );
}
