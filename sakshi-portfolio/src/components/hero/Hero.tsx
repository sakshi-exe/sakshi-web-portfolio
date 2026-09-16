"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { CTAButtons } from "@/src/components/hero/CTAButtons";
import { FloatingIcons } from "@/src/components/hero/FloatingIcons";
import { HeroBackground } from "@/src/components/hero/HeroBackground";
import { CursorGlow } from "@/src/components/ui/CursorGlow";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-6 py-20 sm:px-8 lg:px-10"
    >
      <HeroBackground />
      <CursorGlow />

      <div className="relative mx-auto flex max-w-[1400px] flex-col gap-16 lg:flex-row lg:items-center lg:justify-between">
        {/* Left Content */}
        <div className="relative z-10 max-w-2xl">
          <span className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#a78bfa]/20 bg-white/80 px-4 py-2 text-sm font-medium text-[#4b5563] shadow-soft backdrop-blur-xl">
            <Sparkles size={18} className="text-[#a78bfa]" />
            AI & ML student, full stack developer, and community leader.
          </span>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="space-y-6"
          >
            <p className="text-sm uppercase tracking-[0.36em] text-[#6b7280]">
              Hello, I’m
            </p>

            <h1 className="section-heading text-5xl font-semibold leading-tight tracking-[-0.04em] text-[#111827] sm:text-6xl">
              Sakshi Rakhade
            </h1>

            <div className="grid gap-4 text-lg text-[#4b5563] sm:grid-cols-2 sm:gap-6">
              <p className="rounded-[24px] bg-white/80 p-5 shadow-soft">
                AI & ML Student
              </p>

              <p className="rounded-[24px] bg-white/80 p-5 shadow-soft">
                Full Stack Developer • Community Leader
              </p>
            </div>

            <p className="max-w-xl text-base leading-8 text-[#4b5563] sm:text-lg">
              Building AI-driven solutions, leading student communities, and
              creating thoughtful digital experiences grounded in research and
              impact.
            </p>

            <CTAButtons />
          </motion.div>
        </div>

        {/* Featured Profile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative z-10 flex w-full max-w-[520px] items-center justify-center"
        >
          <div className="relative isolate overflow-hidden rounded-[32px] border border-white/80 bg-white/90 px-8 py-10 shadow-soft sm:px-10 sm:py-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(167,139,250,0.2),transparent_34%),radial-gradient(circle_at_20%_30%,rgba(147,197,253,0.18),transparent_30%)]" />

            <div className="relative flex flex-col items-center gap-6">
              {/* Profile Image */}
              <div className="relative h-52 w-52 rounded-full bg-gradient-to-br from-[#a78bfa] to-[#93c5fd] p-1 shadow-[0_40px_80px_rgba(167,139,250,0.18)]">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[#fffdfb]">
                  <Image
                    src="/images/profile/Sakshi.png"
                    alt="Sakshi Rakhade"
                    fill
                    sizes="208px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              <div className="text-center">
                <p className="text-sm uppercase tracking-[0.32em] text-[#6b7280]">
                  Featured Profile
                </p>

                <h2 className="mt-3 text-3xl font-semibold text-[#111827]">
                  Research-led AI, community impact, and polished product
                  thinking.
                </h2>
              </div>

              <div className="grid w-full gap-3 sm:grid-cols-2">
                {[
                  "AI & ML",
                  "Full Stack Development",
                  "Community Leadership",
                  "Technical Event Management",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-3xl border border-[#e5e7eb] bg-white/90 px-4 py-4 text-sm text-[#4b5563] shadow-sm"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-12 top-16 h-40 w-40 rounded-full bg-[#93c5fd]/20 blur-3xl" />

          <div className="pointer-events-none absolute bottom-6 left-5 h-24 w-24 rounded-full bg-[#f9a8d4]/25 blur-3xl" />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative mx-auto mt-16 flex max-w-[1400px] items-center justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#e5e7eb] bg-white/85 text-sm text-[#6b7280] shadow-soft">
          <ArrowDownRight size={18} className="text-[#a78bfa]" />
        </div>

        <span className="ml-4 text-sm uppercase tracking-[0.32em] text-[#6b7280]">
          Scroll to discover
        </span>
      </div>

      <FloatingIcons />
    </section>
  );
}