"use client";

export function Loader() {
  return (
    <div className="flex min-h-[18rem] items-center justify-center rounded-[28px] border border-[#e5e7eb] bg-white/80 p-12 shadow-soft">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--primary-soft)]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-transparent border-t-[var(--primary)]" />
      </div>
    </div>
  );
}
