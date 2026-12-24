import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types/content';

interface HeaderProps {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  readingProgress?: number;
  announcementEnabled?: boolean;
  announcementText?: string;
}

export function Header({
  route,
  onNavigate,
  readingProgress,
  announcementEnabled = false,
  announcementText = '',
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  const navItems: Array<{ label: string; target: PageRoute; active: boolean }> = [
    {
      label: 'Home',
      target: { page: 'home' },
      active: route.page === 'home',
    },
    {
      label: 'Guides',
      target: { page: 'guides' },
      active: route.page === 'guides' || route.page === 'guide',
    },
    {
      label: 'Fix Finder',
      target: { page: 'finder' },
      active: route.page === 'finder',
    },
    {
      label: 'About',
      target: { page: 'about' },
      active: route.page === 'about',
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#082A6B] text-white border-b border-white/10 shadow-sm">
      {announcementEnabled && announcementText.trim() && (
        <div className="bg-[#FACC15] text-[#082A6B] px-4 py-1.5 text-center text-xs font-bold">
          {announcementText}
        </div>
      )}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-white hover:text-[#FACC15] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tech<span className="text-[#FACC15]">Troubleshooting</span>
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.target)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  item.active ? 'text-[#FACC15] font-semibold' : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#FACC15] transition-opacity duration-200 ${
                    item.active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#FACC15] px-4 py-2 text-sm font-bold text-[#082A6B] hover:bg-[#fde047] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact Us
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Reading depth bar on standalone guide pages */}
      {typeof readingProgress === 'number' && (
        <div aria-hidden="true" className="h-[3px] w-full bg-[#051D4D]">
          <div
            className="h-full bg-[#FACC15] origin-left transition-transform duration-100"
            style={{ transform: `scaleX(${Math.min(1, Math.max(0, readingProgress))})` }}
          />
        </div>
      )}

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#051D4D]">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-[1200px] px-4 py-4 flex flex-col gap-1"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.target)}
                className={`w-full text-left px-3 py-3 rounded-md text-base font-medium transition-colors cursor-pointer ${
                  item.active
                    ? 'bg-white/10 text-[#FACC15]'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="mt-2 w-full rounded-md bg-[#FACC15] px-4 py-3 text-center text-sm font-bold text-[#082A6B] hover:bg-[#fde047] transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
