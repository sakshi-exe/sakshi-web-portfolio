import { ArrowUpRight } from "lucide-react";
import { TerminalModal } from "@/src/components/ui/TerminalModal";

export function Footer() {
  return (
    <footer className="site-footer px-6 py-10 text-[#4b5563] sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <a href="#home" className="footer-signoff">
          <span className="site-brand-mark">S<span>.</span></span>
          <span>Designed &amp; developed by Sakshi Rakhade</span>
        </a>
        <a href="#home" className="footer-top inline-flex items-center gap-2 text-sm font-medium">
          Back to top <ArrowUpRight size={16} />
        </a>
      </div>
      <p className="footer-note mx-auto mt-8 max-w-[1440px] text-xs">AI &amp; ML · Full stack · Community</p>
      <TerminalModal />
    </footer>
  );
}
