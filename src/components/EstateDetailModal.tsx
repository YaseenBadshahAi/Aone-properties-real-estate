import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { EstateItem } from '../data/estates';

interface EstateDetailModalProps {
  estate: EstateItem | null;
  onClose: () => void;
  onRequestViewing: (estateName: string) => void;
}

export function EstateDetailModal({
  estate,
  onClose,
  onRequestViewing,
}: EstateDetailModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [estate?.id]);

  useEffect(() => {
    if (!estate) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [estate, onClose]);

  if (!estate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="estate-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/55 dark:bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#141422]/12 dark:border-white/15 bg-white dark:bg-[#09090d] text-[#141422] dark:text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close residence details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/85 dark:bg-black/60 border border-[#141422]/12 dark:border-white/15 text-[#141422] dark:text-white/80 hover:bg-white dark:hover:text-white dark:hover:bg-black transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#ded9f4] via-[#eae7f8] to-[#f6f6fa] dark:from-[#231d47] dark:via-[#100d20] dark:to-black">
          {!imgError ? (
            <img
              src={estate.image}
              alt={`${estate.name} in ${estate.location}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#141422]/60 dark:text-white/60 text-sm">
              {estate.name}
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#09090d] via-transparent to-black/20"
          />
        </div>

        <div className="p-6 sm:p-8 -mt-8 relative">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#141422]/60 dark:text-white/60 tabular-nums">
            <span className="font-medium text-[#5243a8] dark:text-[#cfc4ff]">{estate.status}</span>
            <span aria-hidden="true">·</span>
            <span>{estate.location}</span>
            <span aria-hidden="true">·</span>
            <span>{estate.elevation}</span>
          </div>

          <div className="mt-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h2
              id="estate-modal-title"
              className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#141422] dark:text-white"
            >
              {estate.name}
            </h2>
            <span className="text-xl font-medium text-[#5243a8] dark:text-[#d9d7ff] tabular-nums">
              {estate.price}
            </span>
          </div>

          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#141422]/75 dark:text-white/75">
            {estate.summary}
          </p>

          {/* Key Dimensions */}
          <div className="mt-6 grid grid-cols-3 gap-4 py-4 border-y border-[#141422]/10 dark:border-white/10 tabular-nums">
            <div>
              <span className="block text-xs text-[#141422]/50 dark:text-white/50">
                Interior Area
              </span>
              <span className="mt-0.5 block text-sm font-medium text-[#141422] dark:text-white">
                {estate.areaSqFt}
              </span>
            </div>
            <div>
              <span className="block text-xs text-[#141422]/50 dark:text-white/50">Bedrooms</span>
              <span className="mt-0.5 block text-sm font-medium text-[#141422] dark:text-white">
                {estate.bedrooms} Suites
              </span>
            </div>
            <div>
              <span className="block text-xs text-[#141422]/50 dark:text-white/50">Bathrooms</span>
              <span className="mt-0.5 block text-sm font-medium text-[#141422] dark:text-white">
                {estate.bathrooms}
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xs font-medium tracking-[0.04em] text-[#141422]/55 dark:text-white/50 mb-3">
                Architectural Highlights
              </h3>
              <ul className="space-y-2.5 text-sm text-[#141422]/80 dark:text-white/80">
                {estate.architecturalHighlights.map((highlight) => (
                  <li key={highlight} className="leading-snug flex gap-2.5">
                    <span className="text-[#6e56cf] dark:text-[#a48cff] select-none" aria-hidden="true">
                      —
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-medium tracking-[0.04em] text-[#141422]/55 dark:text-white/50 mb-3">
                Material Palette
              </h3>
              <div className="text-sm text-[#141422]/80 dark:text-white/80 leading-relaxed">
                {estate.materials.join(' · ')}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-[13px] font-medium text-[#141422]/70 hover:text-[#141422] dark:text-white/70 dark:hover:text-white border border-[#141422]/15 hover:border-[#141422]/30 dark:border-white/15 dark:hover:border-white/30 transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onRequestViewing(estate.name)}
              className="px-6 py-2.5 rounded-full text-[13px] font-medium bg-[#232046] text-white hover:bg-[#353166] dark:bg-[#d9d7ff] dark:text-[#1a1a2e] dark:hover:bg-white transition-colors cursor-pointer"
            >
              Request Private Viewing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
