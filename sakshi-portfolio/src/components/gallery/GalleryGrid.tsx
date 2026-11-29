import type { GalleryItem } from "@/src/data/gallery";

interface GalleryGridProps {
  items: GalleryItem[];
  onSelect: (item: GalleryItem) => void;
}

export function GalleryGrid({ items, onSelect }: GalleryGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item, index) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(item)}
          className={`group relative overflow-hidden rounded-[32px] border border-white/80 bg-white/90 p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${
            index % 2 === 0
              ? "bg-gradient-to-br from-[var(--accent-soft)]/20 to-[var(--accent-tint)]"
              : "bg-gradient-to-br from-[var(--primary-soft)] to-[var(--accent-tint)]"
          }`}
        >
          <div className="mb-4 h-44 rounded-[28px] bg-white/80 p-6 shadow-inner">
            <div className="flex h-full items-end justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-[#6b7280]">{item.category}</p>
                <h3 className="mt-3 text-xl font-semibold text-[#111827]">{item.title}</h3>
              </div>
              <div className="h-16 w-16 rounded-full bg-[var(--primary-soft)]" />
            </div>
          </div>
          <p className="text-sm leading-7 text-[#4b5563]">{item.caption}</p>
        </button>
      ))}
    </div>
  );
}
