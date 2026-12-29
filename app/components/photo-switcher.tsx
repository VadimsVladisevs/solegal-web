import { useT } from "~/lib/i18n/use-t";

const groups = ["hero", "band"] as const;

type PhotoIndexes = Record<(typeof groups)[number], number>;

/** The index of each photo in the classic design, or option D instead of it. */
export type PickedOptions = PhotoIndexes & { optionD: boolean };

interface PhotoSwitcherProps {
  counts: PhotoIndexes;
  picked: PickedOptions;
  onPick: (picked: PickedOptions) => void;
}

/**
 * Temporary: lets the customer compare the photos and design option D on the
 * demo. Remove it with the unused options once they have chosen (steps 19, 23).
 */
export function PhotoSwitcher({ counts, picked, onPick }: PhotoSwitcherProps) {
  const t = useT().photoSwitcher;
  const button = (pressed: boolean) =>
    `size-11 text-nav font-semibold ${pressed ? "bg-brand text-on-brand" : "text-ink hover:text-brand"}`;
  return (
    <aside
      aria-label={t.label}
      className="sticky bottom-0 z-30 border-t border-line bg-surface pb-safe"
    >
      <div className="flex h-photo-switcher items-center justify-center gap-4 sm:gap-10">
        {groups.map((group) => (
          <div
            key={group}
            role="group"
            aria-label={t[group]}
            className="flex flex-col items-center sm:flex-row sm:gap-3"
          >
            <span
              aria-hidden="true"
              className="text-label font-semibold text-muted"
            >
              {t[group]}
            </span>
            <div className="flex">
              {Array.from({ length: counts[group] }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={!picked.optionD && i === picked[group]}
                  onClick={() =>
                    onPick({ ...picked, [group]: i, optionD: false })
                  }
                  className={button(!picked.optionD && i === picked[group])}
                >
                  {"ABC"[i]}
                </button>
              ))}
            </div>
          </div>
        ))}
        <div
          role="group"
          aria-label={t.design}
          className="flex flex-col items-center sm:flex-row sm:gap-3"
        >
          <span
            aria-hidden="true"
            className="text-label font-semibold text-muted"
          >
            {t.design}
          </span>
          <button
            type="button"
            aria-pressed={picked.optionD}
            onClick={() => onPick({ ...picked, optionD: true })}
            className={button(picked.optionD)}
          >
            D
          </button>
        </div>
      </div>
    </aside>
  );
}
