import { LegalPage } from "~/components/legal-page";
import { useT } from "~/lib/i18n/use-t";
import type { Route } from "./+types/cookies";

// Replaces the home page's tags, which the :lang layout would pass down.
export function meta({ matches }: Route.MetaArgs) {
  const { dictionary, firmName } = matches[1].loaderData;
  return [
    { title: `${dictionary.legal.cookies} · ${firmName}` },
    { name: "robots", content: "noindex" },
  ];
}

export default function Cookies() {
  return <LegalPage title={useT().legal.cookies} />;
}
