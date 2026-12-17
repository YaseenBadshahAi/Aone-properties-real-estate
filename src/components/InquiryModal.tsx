import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { COMPANY_INFO, ESTATES } from '../data/estates';
import { PROPERTY_LISTINGS } from '../data/properties';

interface InquiryModalProps {
  isOpen: boolean;
  initialEstate?: string;
  onClose: () => void;
}

export function InquiryModal({ isOpen, initialEstate, onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [residence, setResidence] = useState(initialEstate || 'Portfolio Consultation');
  const [viewingMode, setViewingMode] = useState<'In-Person Private Tour' | 'Live Architectural Walkthrough'>('In-Person Private Tour');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setResidence(initialEstate || 'Portfolio Consultation');
      setError('');
      setSubmitted(false);
    }
  }, [isOpen, initialEstate]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setNotes('');
    setError('');
    setSubmitted(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/55 dark:bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-[#141422]/12 dark:border-white/15 bg-white dark:bg-[#09090d] p-6 sm:p-8 text-[#141422] dark:text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inquiry dialog"
          className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full text-[#141422]/65 hover:text-[#141422] hover:bg-black/5 dark:text-white/65 dark:hover:text-white dark:hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <CheckCircle2
              className="w-10 h-10 text-[#6e56cf] dark:text-[#a48cff] mx-auto mb-4"
              aria-hidden="true"
            />
            <h2
              id="inquiry-modal-title"
              className="text-2xl font-medium tracking-[-0.02em] text-[#141422] dark:text-white"
            >
              Inquiry Received
            </h2>
            <p className="mt-3 text-sm text-[#141422]/70 dark:text-white/70 leading-relaxed max-w-sm mx-auto">
              Thank you, {name.trim()}. An advisor at {COMPANY_INFO.name} will contact you at{' '}
              <span className="text-[#141422] dark:text-white font-medium">{email.trim()}</span>{' '}
              regarding{' '}
              <span className="text-[#5243a8] dark:text-[#d9d7ff] font-medium">{residence}</span> (
              {viewingMode}).
            </p>
            <div className="mt-7 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="px-5 py-2.5 rounded-full text-[13px] font-medium border border-[#141422]/15 text-[#141422]/80 hover:text-[#141422] hover:border-[#141422]/30 dark:border-white/15 dark:text-white/80 dark:hover:text-white dark:hover:border-white/30 transition-colors cursor-pointer"
              >
                New Inquiry
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-full text-[13px] font-medium bg-[#232046] text-white hover:bg-[#353166] dark:bg-[#d9d7ff] dark:text-[#1a1a2e] dark:hover:bg-white transition-colors cursor-pointer"
              >
                Return to Site
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2
              id="inquiry-modal-title"
              className="text-2xl font-medium tracking-[-0.02em] text-[#141422] dark:text-white"
            >
              Private Advisory Inquiry
            </h2>
            <p className="mt-1.5 text-sm text-[#141422]/60 dark:text-white/55">
              Arrange a confidential consultation or private residence viewing across our global portfolio.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-xs text-[#141422]/70 dark:text-white/65 mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Elena Vance"
                  required
                  className="w-full rounded-xl border border-[#141422]/15 dark:border-white/15 bg-[#f6f6fa] dark:bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#141422] dark:text-white placeholder:text-[#141422]/35 dark:placeholder:text-white/30 focus:border-[#6e56cf] dark:focus:border-[#a48cff] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-email"
                  className="block text-xs text-[#141422]/70 dark:text-white/65 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@example.com"
                  required
                  className="w-full rounded-xl border border-[#141422]/15 dark:border-white/15 bg-[#f6f6fa] dark:bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#141422] dark:text-white placeholder:text-[#141422]/35 dark:placeholder:text-white/30 focus:border-[#6e56cf] dark:focus:border-[#a48cff] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-residence"
                  className="block text-xs text-[#141422]/70 dark:text-white/65 mb-1.5"
                >
                  Residence or Market Interest
                </label>
                <select
                  id="inquiry-residence"
                  value={residence}
                  onChange={(e) => setResidence(e.target.value)}
                  className="w-full rounded-xl border border-[#141422]/15 dark:border-white/15 bg-[#f6f6fa] dark:bg-[#0e0e15] px-3.5 py-2.5 text-sm text-[#141422] dark:text-white focus:border-[#6e56cf] dark:focus:border-[#a48cff] focus:outline-none"
                >
                  <option value="Portfolio Consultation">General Portfolio Consultation</option>
                  <optgroup label="Available Properties & Plots">
                    {PROPERTY_LISTINGS.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title} — {item.city} ({item.plotSize})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Signature Developments">
                    {ESTATES.map((item) => (
                      <option key={item.id} value={item.name}>
                        {item.name} — {item.location}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div>
                <span className="block text-xs text-[#141422]/70 dark:text-white/65 mb-1.5">
                  Viewing Format
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(['In-Person Private Tour', 'Live Architectural Walkthrough'] as const).map(
                    (mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setViewingMode(mode)}
                        className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                          viewingMode === mode
                            ? 'bg-[#232046] text-white border-[#232046] dark:bg-[#d9d7ff] dark:text-[#1a1a2e] dark:border-[#d9d7ff]'
                            : 'bg-[#f6f6fa] text-[#141422]/70 border-[#141422]/12 hover:border-[#141422]/25 dark:bg-white/[0.03] dark:text-white/70 dark:border-white/12 dark:hover:border-white/25'
                        }`}
                      >
                        {mode}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-notes"
                  className="block text-xs text-[#141422]/70 dark:text-white/65 mb-1.5"
                >
                  Preferences or Timeline (Optional)
                </label>
                <textarea
                  id="inquiry-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred dates, architectural requirements, or target market..."
                  className="w-full rounded-xl border border-[#141422]/15 dark:border-white/15 bg-[#f6f6fa] dark:bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#141422] dark:text-white placeholder:text-[#141422]/35 dark:placeholder:text-white/30 focus:border-[#6e56cf] dark:focus:border-[#a48cff] focus:outline-none resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-rose-600 dark:text-rose-300">
                  {error}
                </p>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full text-[13px] font-medium text-[#141422]/70 hover:text-[#141422] dark:text-white/70 dark:hover:text-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full text-[13px] font-medium bg-[#232046] text-white hover:bg-[#353166] dark:bg-[#d9d7ff] dark:text-[#1a1a2e] dark:hover:bg-white transition-colors cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
