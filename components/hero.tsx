"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const heroImage =
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=2000&q=80";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-end overflow-hidden bg-black text-white">
      <Image
        src={heroImage}
        alt="Editorial fashion campaign hero"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/30 to-black/65" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1600px] flex-col justify-between px-4 pb-10 pt-28 sm:px-6 sm:pb-12 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-auto flex max-w-4xl flex-col items-center text-center"
        >
          <p className="mb-5 text-[10px] uppercase tracking-[0.45em] text-white/70">
            Spring Summer 2026
          </p>
          <h1 className="max-w-4xl text-5xl font-medium uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-[7rem]">
            Uniform dressing for quiet impact.
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
            An editorial landing page shaped by motion, space, and monochrome product storytelling.
          </p>
          <button className="mt-10 inline-flex min-w-52 items-center justify-center bg-white px-7 py-4 text-xs uppercase tracking-[0.24em] text-black transition hover:bg-fog">
            Shop Collection
          </button>
        </motion.div>
      </div>
    </section>
  );
}
