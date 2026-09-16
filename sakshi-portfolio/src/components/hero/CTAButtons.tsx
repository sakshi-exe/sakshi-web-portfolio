import { Button } from "@/src/components/ui/Button";

export function CTAButtons() {
  return (
    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
      <Button href="#work">Explore My Work</Button>
      <Button href="/resume/Sakshi-Rakhade-Resume.pdf" variant="secondary">
        Download Resume
      </Button>
    </div>
  );
}
