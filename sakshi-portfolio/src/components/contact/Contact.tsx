import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { ContactForm } from "@/src/components/contact/ContactForm";
import { SocialLinks } from "@/src/components/contact/SocialLinks";

export function Contact() {
  return (
    <section id="contact" className="portfolio-section portfolio-section--contact mt-16 rounded-[40px] bg-[var(--surface)] p-8 shadow-soft sm:p-10 lg:p-12">
      <SectionHeading title="Let's build something amazing together" subtitle="Reach out for AI, research, community, or product collaboration" />
      <div className="grid gap-6 xl:grid-cols-[1fr_0.85fr]">
        <div className="flex flex-col justify-between rounded-[32px] border border-white/80 bg-white/90 p-8 shadow-sm">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.28em] text-[#6b7280]">Get in touch</p>
            <h3 className="text-2xl font-semibold text-[#111827]">Ready to shape the next thoughtful experience?</h3>
            <p className="text-sm leading-7 text-[#4b5563]">
              Whether it&apos;s AI research, full stack development, or community-driven initiatives, I&apos;m excited to collaborate on meaningful work.
            </p>
          </div>
          <SocialLinks />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
