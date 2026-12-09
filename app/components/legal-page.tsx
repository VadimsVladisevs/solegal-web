import { useT } from "~/lib/i18n/use-t";
import { Container } from "./container";

interface LegalPageProps {
  title: string;
}

/** Privacy policy or cookies: a placeholder until step 20 brings the texts. */
export function LegalPage({ title }: LegalPageProps) {
  const t = useT();
  return (
    // The header is fixed, so the page starts below it.
    <Container className="flex min-h-[60svh] flex-col items-center gap-6 pt-40 pb-24 text-center">
      <h1 className="font-serif text-serif-h2 font-normal text-balance text-ink">
        {title}
      </h1>
      <p className="text-lead text-muted">{t.legal.preparing}</p>
    </Container>
  );
}
