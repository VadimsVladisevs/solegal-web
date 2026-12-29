import { Link } from "react-router";
import { useLocale, useT } from "~/lib/i18n/use-t";

interface DesignSwitcherProps {
  current: "new" | "previous";
}

/**
 * Temporary: lets the customer compare the new design (option C) with the
 * previous one on the demo. Remove it with the losing design once they have chosen (plan 23).
 */
export function DesignSwitcher({ current }: DesignSwitcherProps) {
  const t = useT().designSwitcher;
  const locale = useLocale();
  const options = [
    { id: "new", label: t.new, to: `/${locale}/` },
    { id: "previous", label: t.previous, to: `/${locale}/previous/` },
  ];
  return (
    <nav
      aria-label={t.label}
      className="sticky bottom-0 z-30 border-t border-line bg-surface pb-safe"
    >
      <ul className="flex h-design-switcher items-center justify-center gap-2">
        {options.map(({ id, label, to }) => (
          <li key={id}>
            <Link
              to={to}
              aria-current={id === current ? "page" : undefined}
              className={`inline-flex min-h-11 items-center px-4 text-small font-semibold ${id === current ? "bg-brand text-on-brand" : "text-ink hover:text-brand"}`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
