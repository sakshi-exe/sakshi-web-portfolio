"use client";

import { useState } from "react";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { GalleryGrid } from "@/src/components/gallery/GalleryGrid";
import { Lightbox } from "@/src/components/gallery/Lightbox";
import { gallery } from "@/src/data/gallery";
import type { GalleryItem } from "@/src/data/gallery";

export function Gallery() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <section id="moments" className="portfolio-section portfolio-section--moments mt-16 rounded-[40px] bg-white/90 p-8 shadow-soft sm:p-10 lg:p-12">
      <SectionHeading title="Moments" subtitle="Gallery of events, workshops, and milestone moments" />
      <p className="moments-intro max-w-2xl text-sm leading-7 text-[#4b5563]">
        A collection of the spaces where ideas, collaboration, and community come together.
      </p>
      <GalleryGrid items={gallery} onSelect={setSelected} />
      <Lightbox item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
