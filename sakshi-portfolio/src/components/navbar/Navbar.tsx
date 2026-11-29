"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { MobileMenu } from "@/src/components/navbar/MobileMenu";
import { ThemeToggle } from "@/src/components/navbar/ThemeToggle";
import { useScroll } from "@/src/hooks/useScroll";

const navigation = [
  { label: "Story", href: "#my-story" },
  { label: "Expertise", href: "#skills" },
  { label: "Selected work", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#my-story");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const scrollY = useScroll();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const activeEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

        if (activeEntry) {
          setActiveHref(`#${activeEntry.target.id}`);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );

    navigation.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header
      className={`site-nav sticky top-0 z-40 mx-auto w-full transition duration-500 ${
        scrollY > 16 ? "site-nav--scrolled" : ""
      }`}
    >
      <div className="site-nav-inner mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 py-3 sm:px-8 lg:px-12">
        <a href="#home" className="site-brand" aria-label="Sakshi Rakhade — home">
          <span className="site-brand-mark">S<span>.</span></span>
          <span className="site-brand-name">Sakshi Rakhade</span>
        </a>

        <nav className="site-nav-links hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeHref === item.href ? "location" : undefined}
            >
              {item.label}
              {activeHref === item.href ? (
                <motion.span
                  layoutId="active-nav-indicator"
                  className="site-nav-active-indicator"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              ) : null}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            className="nav-menu-button inline-flex h-11 w-11 items-center justify-center rounded-full md:hidden"
            onClick={() => setOpen((isOpen) => !isOpen)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
          >
            <Menu size={18} />
          </button>
        </div>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
