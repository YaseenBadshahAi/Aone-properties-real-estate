import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/estates';
import type { PropertyListing } from '../data/properties';

interface PropertyDetailModalProps {
  property: PropertyListing | null;
  onClose: () => void;
  onBookVisit: (propertyTitle: string) => void;
}

export function PropertyDetailModal({
  property,
  onClose,
  onBookVisit,
}: PropertyDetailModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [property?.id]);

  useEffect(() => {
    if (!property) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [property, onClose]);

  if (!property) return null;

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    `Hello ${COMPANY_INFO.name}, I would like details and payment plan information for ${property.title} (${property.plotSize}, ${property.priceLabel}).`
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 sm:p-6 bg-black/55 dark:bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#141422]/12 dark:border-white/15 bg-white dark:bg-[#09090d] text-[#141422] dark:text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close property details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/85 dark:bg-black/60 border border-[#141422]/12 dark:border-white/15 text-[#141422] dark:text-white/80 hover:bg-white dark:hover:text-white dark:hover:bg-black transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#ded9f4] via-[#eae7f8] to-[#f6f6fa] dark:from-[#231d47] dark:via-[#100d20] dark:to-black">
          {!imgError ? (
            <img
              src={property.image}
              alt={`${property.title} in ${property.location}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-sm text-[#141422]/60 dark:text-white/60">
              {property.title}
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#09090d] via-transparent to-black/20"
          />
        </div>

        <div className="p-6 sm:p-8 -mt-6 relative">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#141422]/60 dark:text-white/60">
            <span className="font-medium text-[#5243a8] dark:text-[#cfc4ff]">
              {property.city}
            </span>
            <span aria-hidden="true">·</span>
            <span>{property.location}</span>
          </div>

          <div className="mt-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h2
              id="property-modal-title"
              className="text-2xl font-medium tracking-[-0.02em] text-[#141422] dark:text-white"
            >
              {property.title}
            </h2>
            <div className="sm:text-right tabular-nums">
              <span className="text-xl font-semibold text-[#5243a8] dark:text-[#d9d7ff]">
                {property.priceLabel}
              </span>
              <span className="block text-xs text-[#141422]/55 dark:text-white/50">
                {property.priceContext}
              </span>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#141422]/75 dark:text-white/75">
            {property.summary}
          </p>

          <div className="mt-6 grid grid-cols-3 gap-4 py-4 border-y border-[#141422]/10 dark:border-white/10">
            <div>
              <span className="block text-xs text-[#141422]/50 dark:text-white/50">Plot Size</span>
              <span className="mt-0.5 block text-sm font-medium text-[#141422] dark:text-white">
                {property.plotSize}
              </span>
            </div>
            <div>
              <span className="block text-xs text-[#141422]/50 dark:text-white/50">Type</span>
              <span className="mt-0.5 block text-sm font-medium text-[#141422] dark:text-white">
                {property.category}
              </span>
            </div>
            <div>
              <span className="block text-xs text-[#141422]/50 dark:text-white/50">Payment</span>
              <span className="mt-0.5 block text-sm font-medium text-[#141422] dark:text-white">
                {property.paymentPlan}
              </span>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-xs font-medium tracking-[0.03em] text-[#141422]/55 dark:text-white/50 mb-3">
              Key Property Highlights
            </h3>
            <ul className="space-y-2.5 text-sm text-[#141422]/80 dark:text-white/80">
              {property.highlights.map((item) => (
                <li key={item} className="leading-snug flex gap-2.5">
                  <span className="text-[#6e56cf] dark:text-[#a48cff] select-none" aria-hidden="true">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-medium bg-[#187c3e] text-white hover:bg-[#156934] dark:bg-[#25d366] dark:text-[#0b2916] dark:hover:bg-[#34e075] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Advisor</span>
            </a>
            <button
              type="button"
              onClick={() => onBookVisit(property.title)}
              className="px-6 py-2.5 rounded-full text-[13px] font-medium bg-[#232046] text-white hover:bg-[#353166] dark:bg-[#d9d7ff] dark:text-[#1a1a2e] dark:hover:bg-white transition-colors cursor-pointer"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
