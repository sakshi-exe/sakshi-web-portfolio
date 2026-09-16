"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { GalleryItem } from "@/src/data/gallery";

interface LightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export function Lightbox({ item, onClose }: LightboxProps) {
  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-3xl rounded-[36px] border border-white/10 bg-white p-6 shadow-2xl"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-[#6b7280]">{item.category}</p>
                <h3 className="mt-2 text-2xl font-semibold text-[#111827]">{item.title}</h3>
              </div>
              <button
                type="button"
                className="rounded-full border border-[#e5e7eb] bg-[#f8f5f2] p-3 text-[#111827] transition hover:bg-white"
                onClick={onClose}
              >
                <X size={18} />
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-[0.9fr_0.5fr]">
              <div className="rounded-[28px] bg-[#f8f5f2] p-6 text-sm leading-7 text-[#4b5563]">
                <p>{item.caption}</p>
              </div>
              <div className="rounded-[28px] bg-[#fff5f7] p-6 text-sm text-[#6b7280]">
                <p className="font-semibold text-[#111827]">Experience the moment</p>
                <p className="mt-3">A visual story built for live events, workshops, and community celebrations.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
