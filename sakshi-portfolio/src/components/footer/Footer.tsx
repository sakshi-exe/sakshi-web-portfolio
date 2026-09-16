import { ArrowUpRight } from "lucide-react";
import { TerminalModal } from "@/src/components/ui/TerminalModal";

export function Footer() {
  return (
    <footer className="border-t border-white/70 bg-white/90 py-10 px-6 text-[#4b5563] sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 text-center sm:flex-row sm:items-center sm:justify-between">
        <p>Designed and Developed with ❤️ by Sakshi Rakhade.</p>
        <a href="#home" className="inline-flex items-center gap-2 text-sm font-medium text-[#1f2937] transition hover:text-[#6d28d9]">
          Back to Top <ArrowUpRight size={16} />
        </a>
      </div>
      <p className="mt-4 text-center text-xs text-[#9ca3af]">Tip: press Ctrl+Shift+T for a hidden terminal easter egg.</p>
      <TerminalModal />
    </footer>
  );
}
