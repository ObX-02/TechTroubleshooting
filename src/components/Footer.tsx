import { Guide, PageRoute } from '../types/content';

interface FooterProps {
  guides: Guide[];
  onNavigate: (route: PageRoute) => void;
  showAdSlots: boolean;
  onToggleAdSlots: () => void;
  unreadMessages?: number;
}

export function Footer({
  guides,
  onNavigate,
  showAdSlots,
  onToggleAdSlots,
  unreadMessages = 0,
}: FooterProps) {
  return (
    <footer className="mt-20 bg-[#082A6B] text-white">
      <div className="h-1 w-full bg-[#FACC15]" aria-hidden="true" />
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="font-display text-2xl font-extrabold tracking-tight text-white cursor-pointer"
            >
              Tech<span className="text-[#FACC15]">Troubleshooting</span>
            </button>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-blue-100/85">
              Practical, tested step-by-step guides to solve Windows errors, Wi-Fi drops, browser
              issues, printer jams, battery drain, and smartphone problems—without confusing jargon.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                role="switch"
                aria-checked={showAdSlots}
                onClick={onToggleAdSlots}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border border-transparent transition-colors duration-200 ${
                  showAdSlots ? 'bg-[#16A34A]' : 'bg-white/25'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ${
                    showAdSlots ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
              <span className="text-xs font-medium text-blue-100">
                Preview AdSense slot zones ({showAdSlots ? 'On' : 'Off'})
              </span>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#FACC15]">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/90">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'guides', category: 'Windows & PC' })}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  Windows & PC
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'guides', category: 'Wi-Fi & Network' })}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  Wi-Fi & Network
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'guides', category: 'Mobile Devices' })}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  Mobile Devices
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'guides', category: 'Hardware & Browsers' })}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  Hardware & Browsers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'finder' })}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  Interactive Fix Finder
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#FACC15]">
              Popular Fixes
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/90">
              {guides.slice(0, 4).map((g) => (
                <li key={g.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'guide', slug: g.slug })}
                    className="text-left hover:text-[#FACC15] transition-colors cursor-pointer"
                  >
                    {g.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#FACC15]">
              Trust & AdSense Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/90">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  About Us & Editorial Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'privacy' })}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  Privacy Policy & Cookies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'terms' })}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'disclaimer' })}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  Technical Disclaimer
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'sitemap' })}
                  className="hover:text-[#FACC15] transition-colors cursor-pointer"
                >
                  HTML Sitemap
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'admin', tab: 'overview' })}
                  className="inline-flex items-center gap-2 font-semibold text-[#FACC15] hover:underline transition-colors cursor-pointer"
                >
                  Admin Dashboard
                  {unreadMessages > 0 && (
                    <span className="rounded bg-[#FACC15] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#082A6B] tabular-nums">
                      {unreadMessages}
                    </span>
                  )}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-blue-100/75">
          <p>© {new Date().getFullYear()} TechTroubleshooting. All step-by-step guides provided free for educational use.</p>
          <p>Always back up important files before making system changes.</p>
        </div>
      </div>
    </footer>
  );
}
