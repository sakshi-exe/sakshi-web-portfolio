import { Button } from "@/src/components/ui/Button";
import { ArrowDownRight, FileDown } from "lucide-react";

export function CTAButtons() {
  return (
    <div className="hero-actions mt-10 flex flex-col gap-4 sm:flex-row">
      <Button href="#work" className="hero-primary-action">
        Explore my work <ArrowDownRight size={17} aria-hidden="true" />
      </Button>
      <Button href="/resume/Sakshi-Rakhade-Resume.pdf" variant="secondary">
        <FileDown size={16} aria-hidden="true" /> Download résumé
      </Button>
    </div>
  );
}
