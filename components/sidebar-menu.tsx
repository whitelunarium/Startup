"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

type SidebarMenuProps = {
  open: boolean;
  onClose: () => void;
};

const links = ["New In", "Women", "Men", "Editorial", "Journal", "Stores"];

export function SidebarMenu({ open, onClose }: SidebarMenuProps) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            aria-label="Close menu overlay"
            className="fixed inset-0 z-40 bg-black/25"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed left-0 top-0 z-50 flex h-screen w-[min(88vw,24rem)] flex-col justify-between bg-white px-6 py-6 shadow-2xl sm:px-8"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-10">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-editorial text-black/60">Menu</span>
                <button
                  aria-label="Close menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-fog"
                  onClick={onClose}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="space-y-5">
                {links.map((link, index) => (
                  <motion.a
                    key={link}
                    href="#"
                    className="block text-3xl uppercase tracking-tight text-black transition hover:translate-x-1"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * index }}
                  >
                    {link}
                  </motion.a>
                ))}
              </nav>
            </div>

            <div className="space-y-3 text-sm text-black/60">
              <p>Client services</p>
              <p>Shipping & returns</p>
              <p>Contact</p>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
