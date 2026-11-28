export function HeroBackground() {
  return (
    <div className="hero-ambient pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <span className="hero-ambient-glow hero-ambient-glow--lime" />
      <span className="hero-ambient-glow hero-ambient-glow--blue" />
      <span className="hero-ambient-grid" />
    </div>
  );
}
