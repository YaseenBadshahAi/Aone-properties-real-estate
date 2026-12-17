import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { COMPANY_INFO, CTA_IMAGE } from '../data/estates';
import { ScrollScaleText } from './ScrollTextScale';

interface CtaFooterProps {
  isDark: boolean;
  onOpenInquiry: () => void;
}

export function CtaFooter({ isDark, onOpenInquiry }: CtaFooterProps) {
  const [imgError, setImgError] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);

  const handleContactSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();

    if (cleanName.length < 2) {
      setFormError('Please enter your name.');
      return;
    }
    if (cleanPhone.length < 7) {
      setFormError('Please enter a valid phone number.');
      return;
    }

    setFormError('');
    const text = `Hello ${COMPANY_INFO.name}, I'm ${cleanName} (${cleanPhone}). ${message.trim() || 'I would like to inquire about available properties.'}`;
    setWhatsappHref(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(text)}`);
  };

  return (
    <>
      {/* Full-Width Twilight CTA Banner */}
      <section
        className="relative h-[74vh] min-h-[420px] grid place-items-center text-center overflow-hidden bg-[#f6f6fa] dark:bg-black transition-colors duration-300"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, #000000, #3a1f6e 55%, #000000)'
            : 'linear-gradient(180deg, #f6f6fa, #5e4c92 55%, #f6f6fa)',
        }}
      >
        {!imgError && (
          <img
            src={CTA_IMAGE}
            alt="Twilight infinity terrace overlooking an illuminated skyline"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.35) 32%, rgba(0,0,0,0.4) 68%, #000000 100%)'
              : 'linear-gradient(180deg, #f6f6fa 0%, rgba(16,14,28,0.42) 32%, rgba(16,14,28,0.48) 68%, #f6f6fa 100%)',
          }}
        />

        <div className="relative z-10 max-w-[520px] px-5">
          <ScrollScaleText minScale={0.82} peakScale={1.03} exitScale={0.88}>
            <p className="text-[clamp(14px,1.25vw,17px)] leading-[1.55] text-white/95 mb-6 text-balance">
              Explore distinguished estates, iconic design, and verified plots across Islamabad, Mardan, and Swat.
            </p>
          </ScrollScaleText>
          <button
            type="button"
            onClick={onOpenInquiry}
            className="inline-flex items-center justify-center bg-[#d9d7ff] text-[#1a1a2e] text-[13px] font-medium px-6 py-2.5 rounded-full whitespace-nowrap transition-all duration-200 hover:bg-white hover:-translate-y-0.5 cursor-pointer"
          >
            Schedule Private Viewing
          </button>
        </div>
      </section>

      {/* Contact & Social Channels Section (#inquire) */}
      <section
        id="inquire"
        className="px-[6%] py-[10vh] max-w-[1020px] mx-auto bg-[#f6f6fa] dark:bg-black transition-colors duration-300"
      >
        <ScrollScaleText minScale={0.78} peakScale={1.04} exitScale={0.88}>
          <h2 className="text-[clamp(26px,3.2vw,44px)] font-medium tracking-[-0.03em] text-center text-[#141422] dark:text-white mb-12">
            Get in touch
          </h2>
        </ScrollScaleText>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Left Column: Direct Details + Social Accounts */}
          <div>
            <ul className="space-y-4 text-[15px]">
              <li>
                <span className="block text-xs text-[#141422]/55 dark:text-white/50 mb-0.5">
                  Phone
                </span>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  className="text-[#141422] dark:text-white hover:text-[#5243a8] dark:hover:text-[#d9d7ff] transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>

              <li>
                <span className="block text-xs text-[#141422]/55 dark:text-white/50 mb-0.5">
                  Email
                </span>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-[#141422] dark:text-white hover:text-[#5243a8] dark:hover:text-[#d9d7ff] transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>

              <li>
                <span className="block text-xs text-[#141422]/55 dark:text-white/50 mb-0.5">
                  Office Address
                </span>
                <a
                  href={COMPANY_INFO.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#141422] dark:text-white hover:text-[#5243a8] dark:hover:text-[#d9d7ff] transition-colors"
                >
                  <span>{COMPANY_INFO.address}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-60" aria-hidden="true" />
                </a>
              </li>

              <li>
                <span className="block text-xs text-[#141422]/55 dark:text-white/50 mb-0.5">
                  Office Hours
                </span>
                <span className="text-[#141422]/85 dark:text-white/85">{COMPANY_INFO.hours}</span>
              </li>
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              {COMPANY_INFO.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] border border-[#141422]/15 dark:border-white/18 text-[#141422]/85 dark:text-white/85 hover:bg-[#232046] hover:text-white hover:border-[#232046] dark:hover:bg-[#786ee6]/38 dark:hover:text-white transition-colors"
                >
                  <span>{social.name}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
                </a>
              ))}

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium bg-[#187c3e] text-white hover:bg-[#156934] dark:bg-[#25d366] dark:text-[#0b2916] dark:hover:bg-[#34e075] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp us</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Property Form */}
          <div className="rounded-2xl border border-[#141422]/10 dark:border-white/12 bg-white dark:bg-[#0c0a18] p-6 shadow-[0_8px_28px_rgba(20,20,40,0.04)] dark:shadow-none">
            {whatsappHref ? (
              <div className="py-4 text-center">
                <CheckCircle2
                  className="w-9 h-9 text-[#6e56cf] dark:text-[#a48cff] mx-auto mb-3"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-medium text-[#141422] dark:text-white">
                  Inquiry Prepared
                </h3>
                <p className="mt-2 text-sm text-[#141422]/65 dark:text-white/65">
                  Your message for {COMPANY_INFO.name} is ready. Open WhatsApp below to send it directly to our Mingora advisory desk.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-medium bg-[#187c3e] text-white hover:bg-[#156934] dark:bg-[#25d366] dark:text-[#0b2916] dark:hover:bg-[#34e075] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Open WhatsApp Chat</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setWhatsappHref(null);
                      setName('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="px-4 py-2.5 rounded-full text-[13px] font-medium text-[#141422]/70 hover:text-[#141422] dark:text-white/70 dark:hover:text-white transition-colors cursor-pointer"
                  >
                    Edit Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="grid gap-3.5" noValidate>
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#141422]/15 dark:border-white/16 bg-[#f6f6fa] dark:bg-[#07060f] text-sm text-[#141422] dark:text-white placeholder:text-[#141422]/40 dark:placeholder:text-white/35 focus:border-[#6e56cf] dark:focus:border-[#a48cff] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="sr-only">
                    Phone number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone number"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#141422]/15 dark:border-white/16 bg-[#f6f6fa] dark:bg-[#07060f] text-sm text-[#141422] dark:text-white placeholder:text-[#141422]/40 dark:placeholder:text-white/35 focus:border-[#6e56cf] dark:focus:border-[#a48cff] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    Which property are you looking for?
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Which property are you looking for?"
                    className="w-full px-4 py-3 rounded-xl border border-[#141422]/15 dark:border-white/16 bg-[#f6f6fa] dark:bg-[#07060f] text-sm text-[#141422] dark:text-white placeholder:text-[#141422]/40 dark:placeholder:text-white/35 focus:border-[#6e56cf] dark:focus:border-[#a48cff] focus:outline-none resize-y min-h-[110px]"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs text-rose-600 dark:text-rose-300">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#232046] text-white hover:bg-[#353166] dark:bg-[#d9d7ff] dark:text-[#1a1a2e] dark:hover:bg-white text-[13px] font-medium px-6 py-3.5 rounded-full transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="px-[6%] py-[5vh] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#141422]/60 dark:text-white/55 border-t border-[#141422]/10 dark:border-white/10 bg-[#f6f6fa] dark:bg-black transition-colors duration-300">
        <span className="inline-flex items-center gap-2">
          <img
            src={COMPANY_INFO.logoMark}
            alt=""
            aria-hidden="true"
            className="w-4 h-4 object-contain invert opacity-75 dark:invert-0 dark:opacity-85"
          />
          <span>© 2026 {COMPANY_INFO.name}</span>
        </span>
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-6">
          <a href="#home" className="hover:text-[#141422] dark:hover:text-white transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-[#141422] dark:hover:text-white transition-colors">
            About
          </a>
          <a
            href="#properties"
            className="hover:text-[#141422] dark:hover:text-white transition-colors"
          >
            Properties
          </a>
          <a
            href="#projects2"
            className="hover:text-[#141422] dark:hover:text-white transition-colors"
          >
            Projects
          </a>
          <a
            href="#reviews"
            className="hover:text-[#141422] dark:hover:text-white transition-colors"
          >
            Reviews
          </a>
          <a
            href="#inquire"
            className="hover:text-[#141422] dark:hover:text-white transition-colors"
          >
            Inquire
          </a>
        </nav>
        <span>All rights reserved</span>
      </footer>
    </>
  );
}
