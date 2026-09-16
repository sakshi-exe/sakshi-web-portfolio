"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { MobileMenu } from "@/src/components/navbar/MobileMenu";
import { ThemeToggle } from "@/src/components/navbar/ThemeToggle";
import { useScroll } from "@/src/hooks/useScroll";

const navigation = [
  { label: "My Story", href: "#my-story" },
  { label: "What I Know", href: "#skills" },
  { label: "Things I've Built", href: "#work" },
  { label: "Beyond Coding", href: "#leadership" },
  { label: "Journey", href: "#journey" },
  { label: "Moments", href: "#moments" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const scrollY = useScroll();

  return (
    <header
      className={`sticky top-0 z-40 mx-auto w-full border-b border-white/70 bg-white/70 backdrop-blur-xl transition duration-500 ${
        scrollY > 16 ? "shadow-soft" : "shadow-none"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-6 py-4 sm:px-8 lg:px-10">
        <a href="#home" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.28em] text-[#1f2937]">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#a78bfa] to-[#93c5fd] text-white shadow-soft">SR</span>
          <span>Portfolio</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-[#4b5563] transition hover:text-[#111827]">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#1f2937] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]/40 md:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
