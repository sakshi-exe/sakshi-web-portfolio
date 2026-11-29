import { motion } from "framer-motion";

interface CertificateCardProps {
  title: string;
  issuer: string;
  year: string;
  category: string;
}

export function CertificateCard({ title, issuer, year, category }: CertificateCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7 }}
      className="rounded-[32px] border border-[var(--border)] bg-white/95 p-6 shadow-sm"
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-[#111827]">{title}</h3>
        <span className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-xs uppercase tracking-[0.28em] text-[var(--primary)]">
          {year}
        </span>
      </div>
      <p className="mt-4 text-sm leading-7 text-[#4b5563]">{issuer}</p>
      <div className="mt-5 inline-flex rounded-full bg-[var(--accent-tint)] px-3 py-1 text-xs uppercase tracking-[0.28em] text-[#6b7280]">
        {category}
      </div>
    </motion.article>
  );
}
