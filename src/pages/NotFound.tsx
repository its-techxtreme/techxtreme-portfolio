import { ButtonLink } from "../components/ui/Button";
import { Reveal } from "../components/ui/Reveal";
import { SectionLabel } from "../components/ui/SectionLabel";
import { Seo } from "../components/seo/Seo";

export function NotFound() {
  return (
    <main className="page-shell">
      <Seo
        title="Page not found"
        path="/404"
        description="That page isn't here — head back to the portfolio or start from the work index."
      />
      <Reveal>
        <SectionLabel>404</SectionLabel>
        <h1 className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-tight tracking-tight">
          Wrong shelf.
          <br />
          <span className="text-gradient">Try the index.</span>
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted">
          This page doesn&rsquo;t exist — the link may be old or mistyped. The work index lists every shipped
          build, and each one opens a full case study.
        </p>
      </Reveal>

      <Reveal className="mt-10 flex flex-wrap gap-4">
        <ButtonLink to="/work">Browse the work →</ButtonLink>
        <ButtonLink to="/contact" variant="ghost">
          Ask directly →
        </ButtonLink>
      </Reveal>
    </main>
  );
}