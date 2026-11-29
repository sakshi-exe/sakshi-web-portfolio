"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { CTAButtons } from "@/src/components/hero/CTAButtons";
import { HeroBackground } from "@/src/components/hero/HeroBackground";

export function Hero() {
  return (
    <section id="home" className="hero relative overflow-hidden">
      <HeroBackground />

      <div className="hero-inner relative mx-auto grid max-w-[1440px] items-center gap-12 px-6 pb-16 pt-12 sm:px-8 lg:min-h-[calc(100svh-84px)] lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="hero-copy relative z-10"
        >
          <div className="hero-eyebrow">
            <span className="hero-status-dot" />
            AI / ML · Product · Community
          </div>

          <p className="hero-intro">Curiosity, engineered</p>
          <h1 className="hero-title">
            into <span>impact.</span>
          </h1>
          <p className="hero-name">I’m Sakshi Rakhade</p>
          <p className="hero-description">
            An AI &amp; ML student, full stack developer, and community leader
            building thoughtful technology with people at its center.
          </p>

          <CTAButtons />

          <div className="hero-note">
            <Sparkles size={16} aria-hidden="true" />
            <span>Research-minded. Community-driven. Always building.</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 22 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: "easeOut" }}
          className="hero-portrait-wrap relative mx-auto w-full max-w-[570px]"
        >
          <div className="hero-orbit hero-orbit--one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit--two" aria-hidden="true" />
          <div className="hero-poster-word" aria-hidden="true">SAKSHI</div>

          <div className="hero-portrait">
            <Image
              src="/images/profile/Sakshi.png"
              alt="Portrait of Sakshi Rakhade"
              fill
              sizes="(min-width: 1024px) 42vw, 88vw"
              loading="eager"
              className="object-cover object-[center_30%]"
            />
            <div className="hero-photo-shade" />
            <div className="hero-photo-caption">
              <span>Curiosity in motion</span>
              <span>Portrait / 01</span>
            </div>
          </div>

          <div className="hero-float-card hero-float-card--top glass-panel">
            <span className="hero-float-mark">01</span>
            <span>Building across<br />AI &amp; the web</span>
          </div>
          <div className="hero-float-card hero-float-card--bottom glass-panel">
            <span className="hero-float-mark hero-float-mark--cherry">
              <Sparkles size={16} aria-hidden="true" />
            </span>
            <span>Ideas grow<br />in community</span>
          </div>
        </motion.div>
      </div>

      <a className="hero-scroll" href="#my-story">
        <span>Scroll to explore</span>
        <span className="hero-scroll-icon"><ArrowDown size={16} aria-hidden="true" /></span>
      </a>
      <a className="hero-index" href="#work" aria-label="Jump to selected projects">
        <span>Selected work</span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </section>
  );
}
