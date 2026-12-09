import { useT } from "~/lib/i18n/use-t";

const groups = ["hero", "band"] as const;

/** The index of the chosen option of each photo. */
export type PickedPhotos = Record<(typeof groups)[number], number>;

interface PhotoSwitcherProps {
  counts: PickedPhotos;
  picked: PickedPhotos;
  onPick: (picked: PickedPhotos) => void;
}

/**
 * Temporary: lets the customer compare the photo options on the demo. Remove
 * it with the unused photos once they have chosen (step 19).
 */
export function PhotoSwitcher({ counts, picked, onPick }: PhotoSwitcherProps) {
  const t = useT().photoSwitcher;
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
                  aria-pressed={i === picked[group]}
                  onClick={() => onPick({ ...picked, [group]: i })}
                  className={`size-11 text-nav font-semibold ${i === picked[group] ? "bg-brand text-on-brand" : "text-ink hover:text-brand"}`}
                >
                  {"ABC"[i]}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
