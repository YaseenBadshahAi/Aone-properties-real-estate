import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/estates';

interface NavbarProps {
  onOpenInquiry: (estateName?: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'estates', label: 'Estates' },
  { id: 'projects2', label: 'Projects' },
  { id: 'inquire', label: 'Inquire' },
];

export function Navbar({ onOpenInquiry }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <div className="fixed top-3.5 left-1/2 -translate-x-1/2 z-50 w-[min(800px,calc(100%-24px))]">
      <header
        className="relative flex items-center justify-between gap-4 sm:gap-6 py-2 pr-2 pl-4 sm:pl-[18px] rounded-full transition-all duration-300"
        style={{
          background: 'var(--glass)',
          border: '1px solid var(--glass-line)',
          boxShadow: 'var(--glass-shadow)',
          backdropFilter: 'blur(24px) saturate(185%)',
          WebkitBackdropFilter: 'blur(24px) saturate(185%)',
        }}
      >
        {/* Brand Zone */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="relative z-10 flex items-center gap-2.5 text-[14px] sm:text-[15px] font-medium tracking-[-0.015em] text-[#141422] dark:text-white whitespace-nowrap shrink-0 transition-colors"
        >
          {!logoFailed ? (
            <img
              src={COMPANY_INFO.logoMark}
              alt={`${COMPANY_INFO.name} logo`}
              onError={() => setLogoFailed(true)}
              className="w-6 h-6 object-contain shrink-0 invert dark:invert-0 transition-[filter] duration-300"
            />
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5 shrink-0"
              aria-hidden="true"
            >
              <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.3l6.8 3.8v7.8L12 19.7l-6.8-3.8V8.1L12 4.3z" />
            </svg>
          )}
          <span>{COMPANY_INFO.name}</span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="relative z-10 hidden md:flex items-center gap-6 text-[13px]" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#141422] dark:text-white font-medium'
                    : 'text-[#141422]/70 hover:text-[#141422] dark:text-white/70 dark:hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Primary Action + Mobile Menu Toggle */}
        <div className="relative z-10 flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenInquiry()}
            className="inline-flex items-center justify-center bg-[#18182e]/88 text-white hover:bg-[#18182e] dark:bg-[#e5e3ff]/90 dark:text-[#141428] dark:hover:bg-white text-[13px] font-medium px-5 py-2.5 rounded-full whitespace-nowrap shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            Get in touch
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#141422]/85 dark:text-white/85 hover:bg-white/30 dark:hover:bg-white/15 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden mt-2 p-3 rounded-2xl flex flex-col gap-1"
          style={{
            background: 'var(--glass)',
            border: '1px solid var(--glass-line)',
            boxShadow: 'var(--glass-shadow)',
            backdropFilter: 'blur(24px) saturate(185%)',
            WebkitBackdropFilter: 'blur(24px) saturate(185%)',
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={handleLinkClick}
              className={`px-4 py-2.5 rounded-xl text-sm transition-colors ${
                activeId === link.id
                  ? 'bg-white/45 dark:bg-white/18 text-[#141422] dark:text-white font-medium'
                  : 'text-[#141422]/75 dark:text-white/75 hover:text-[#141422] dark:hover:text-white hover:bg-white/25 dark:hover:bg-white/10'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}
