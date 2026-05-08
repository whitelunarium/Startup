"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Search, ShoppingBag } from "lucide-react";
import { useState } from "react";

import { SidebarMenu } from "@/components/sidebar-menu";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSolid, setIsSolid] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsSolid(latest > 36);
  });

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-30 px-4 py-4 sm:px-6 lg:px-10"
        animate={{
          backgroundColor: isSolid ? "rgba(255,255,255,0.78)" : "rgba(255,255,255,0)",
          backdropFilter: isSolid ? "blur(18px)" : "blur(0px)",
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              aria-label="Open menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/60 text-black shadow-glass backdrop-blur-md transition hover:bg-white"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="h-4 w-4" />
            </button>
            <a href="#" className="text-xs uppercase tracking-[0.35em] text-black">
              Noir Atelier
            </a>
          </div>

          <div className="hidden items-center gap-8 text-xs uppercase tracking-editorial text-black/65 md:flex">
            <a href="#collection">Collection</a>
            <a href="#editorial">Editorial</a>
            <a href="#journal">Journal</a>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <button
              aria-label="Search"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-editorial text-black"
            >
              <Search className="h-4 w-4" />
              <span className="hidden sm:inline">Search</span>
            </button>
            <button
              aria-label="Bag"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-editorial text-black"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Bag (0)</span>
            </button>
          </div>
        </div>
      </motion.header>

      <SidebarMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
