import React, { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

interface HeaderProps {
  onOpenExport: () => void;
}

const NAV_LINKS = [
  { href: '#concepts', label: 'Concepts' },
  { href: '#sectors', label: 'Sectors' },
  { href: '#impact', label: 'Impact' },
  { href: '#strategy', label: 'Strategy' },
  { href: '#criteria', label: 'Criteria' }
];

export const Header: React.FC<HeaderProps> = ({ onOpenExport }) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="no-print sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element wordmark */}
        <a
          href="#top"
          className="font-serif text-lg font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
        >
          AI Industry Report
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Report sections" className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#1E3A8A] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenExport}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1E3A8A] rounded-md hover:bg-[#172E6E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Subtle reading progress hairline */}
      <div className="h-[2px] w-full bg-stone-200/70" aria-hidden="true">
        <div
          className="h-full bg-[#1E3A8A] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
};
