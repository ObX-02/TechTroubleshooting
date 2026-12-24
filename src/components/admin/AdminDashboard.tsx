import { ChangeEvent, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  DollarSign,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  AdminTab,
  ContactMessage,
  Guide,
  GuideCategory,
  PageRoute,
  SiteSettings,
  SubscriberRecord,
} from '../../types/content';
import { GUIDE_CATEGORIES } from '../../data/guides';
import {
  generateAdSenseSnippet,
  generateAdsTxt,
  generateRobotsTxt,
  generateSitemapXml,
} from '../../data/defaults';
import { GuideEditorModal } from './GuideEditorModal';

interface AdminDashboardProps {
  activeTab: AdminTab;
  onTabChange: (tab: AdminTab) => void;
  guides: Guide[];
  onSaveGuide: (guide: Guide) => void;
  onDeleteGuide: (guideId: string) => void;
  onToggleGuideStatus: (guideId: string) => void;
  onResetGuides: () => void;
  settings: SiteSettings;
  onUpdateSettings: (patch: Partial<SiteSettings>) => void;
  viewCounts: Record<string, number>;
  bookmarksCount: number;
  messages: ContactMessage[];
  onToggleMessageRead: (id: string) => void;
  onDeleteMessage: (id: string) => void;
  subscribers: SubscriberRecord[];
  onDeleteSubscriber: (email: string) => void;
  onImportBackup: (data: {
    guides?: Guide[];
    settings?: SiteSettings;
    subscribers?: SubscriberRecord[];
  }) => void;
  onNavigate: (route: PageRoute) => void;
  adminUsername: string;
  onLogout: () => void;
}

const NAV_ITEMS: Array<{ id: AdminTab; label: string; icon: typeof LayoutDashboard }> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'guides', label: 'Guides Manager', icon: FileText },
  { id: 'adsense', label: 'AdSense & Ads', icon: DollarSign },
  { id: 'checklist', label: 'Approval Check', icon: ClipboardCheck },
  { id: 'seo', label: 'SEO & Settings', icon: Globe },
  { id: 'inbox', label: 'Inbox & Users', icon: Inbox },
];

const MANUAL_CHECK_LABELS: Array<{ id: string; label: string; detail: string }> = [
  {
    id: 'domainPurchased',
    label: 'Custom Top-Level Domain Connected',
    detail: 'Use a clean custom domain (e.g., .com or .net) instead of a free subdomain.',
  },
  {
    id: 'sslActive',
    label: 'HTTPS / SSL Certificate Active',
    detail: 'Ensure all pages load securely via https:// without mixed-content warnings.',
  },
  {
    id: 'searchConsole',
    label: 'Submitted to Google Search Console',
    detail: 'Verify domain ownership and submit sitemap.xml so guides get indexed cleanly.',
  },
  {
    id: 'cookieConsent',
    label: 'Cookie Consent Banner (GDPR/EEA)',
    detail: 'Enable Google-certified CMP messaging for visitors in Europe and the UK.',
  },
  {
    id: 'originalImages',
    label: 'All Thumbnails & Articles Original',
    detail: 'Verify every image and troubleshooting guide is unique and free of copyright issues.',
  },
  {
    id: 'mobileFriendly',
    label: 'Mobile Responsive Layout Tested',
    detail: 'Confirm text, buttons, and ad containers fit cleanly on small phone screens.',
  },
];

function downloadTextFile(filename: string, content: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const formatUSD = (val: number, decimals = 0) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  }).format(Number.isFinite(val) ? val : 0);

export function AdminDashboard({
  activeTab,
  onTabChange,
  guides,
  onSaveGuide,
  onDeleteGuide,
  onToggleGuideStatus,
  onResetGuides,
  settings,
  onUpdateSettings,
  viewCounts,
  bookmarksCount,
  messages,
  onToggleMessageRead,
  onDeleteMessage,
  subscribers,
  onDeleteSubscriber,
  onImportBackup,
  onNavigate,
  adminUsername,
  onLogout,
}: AdminDashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editorGuide, setEditorGuide] = useState<Guide | null | 'new'>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [guideSearch, setGuideSearch] = useState('');
  const [guideFilterCat, setGuideFilterCat] = useState<GuideCategory | 'All'>('All');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [importNotice, setImportNotice] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // AdSense Calculator inputs
  const [dailyViews, setDailyViews] = useState(4000);
  const [ctr, setCtr] = useState(2.1);
  const [cpc, setCpc] = useState(0.95);

  const publishedGuides = useMemo(
    () => guides.filter((g) => (g.status ?? 'published') === 'published'),
    [guides]
  );
  const draftGuides = useMemo(
    () => guides.filter((g) => g.status === 'draft'),
    [guides]
  );
  const totalViews = useMemo(
    () => Object.values(viewCounts).reduce((sum, n) => sum + n, 0),
    [viewCounts]
  );
  const unreadCount = useMemo(
    () => messages.filter((m) => !m.read).length,
    [messages]
  );

  // Live AdSense Readiness Calculation
  const autoChecks = useMemo(
    () => [
      {
        id: 'auto-guides',
        label: 'At least 10 published original guides',
        detail: `Currently ${publishedGuides.length} published guides live on your site.`,
        passed: publishedGuides.length >= 10,
      },
      {
        id: 'auto-pubid',
        label: 'Google AdSense Publisher ID configured',
        detail: settings.publisherId
          ? `Set to ${settings.publisherId}`
          : 'Enter your ca-pub-... ID under AdSense & Ads.',
        passed: /^ca-pub-\d{10,20}$/i.test(settings.publisherId.trim()),
      },
      {
        id: 'auto-domain',
        label: 'Custom domain configured for sitemap & robots.txt',
        detail: settings.customDomain.includes('.example')
          ? 'Still using placeholder domain (.example).'
          : `Configured for ${settings.customDomain}`,
        passed:
          settings.customDomain.trim().length > 0 &&
          !settings.customDomain.includes('.example'),
      },
      {
        id: 'auto-legal',
        label: 'Required trust pages live (About, Contact, Privacy, Terms, Disclaimer)',
        detail: 'All five mandatory compliance pages are built and linked in the footer.',
        passed: true,
      },
      {
        id: 'auto-adslot',
        label: 'At least one responsive Ad Unit enabled',
        detail: 'Fixed-height slots protect Core Web Vitals (CLS 0.00).',
        passed:
          settings.adSlots.masterEnabled &&
          (settings.adSlots.leaderboard ||
            settings.adSlots.inArticle ||
            settings.adSlots.rectangle),
      },
    ],
    [publishedGuides.length, settings]
  );

  const passedAuto = autoChecks.filter((c) => c.passed).length;
  const passedManual = MANUAL_CHECK_LABELS.filter((c) => settings.manualChecks[c.id]).length;
  const readinessPct = Math.round(
    ((passedAuto + passedManual) / (autoChecks.length + MANUAL_CHECK_LABELS.length)) * 100
  );

  const filteredGuides = useMemo(() => {
    const q = guideSearch.trim().toLowerCase();
    return guides.filter((g) => {
      if (guideFilterCat !== 'All' && g.category !== guideFilterCat) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.slug.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
      );
    });
  }, [guides, guideSearch, guideFilterCat]);

  const revenueStats = useMemo(() => {
    const dailyClicks = (dailyViews * ctr) / 100;
    const dailyRev = dailyClicks * cpc;
    const monthlyRev = dailyRev * 30;
    const yearlyRev = dailyRev * 365;
    const rpm = (dailyRev / Math.max(dailyViews, 1)) * 1000;
    return { dailyClicks, dailyRev, monthlyRev, yearlyRev, rpm };
  }, [dailyViews, ctr, cpc]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleExportBackup = () => {
    const payload = JSON.stringify(
      { exportedAt: new Date().toISOString(), guides, settings, subscribers },
      null,
      2
    );
    downloadTextFile('techtroubleshooting-backup.json', payload, 'application/json');
  };

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && typeof parsed === 'object') {
          onImportBackup({
            guides: Array.isArray(parsed.guides) ? parsed.guides : undefined,
            settings: parsed.settings && typeof parsed.settings === 'object' ? parsed.settings : undefined,
            subscribers: Array.isArray(parsed.subscribers) ? parsed.subscribers : undefined,
          });
          setImportNotice('Backup imported successfully.');
        } else {
          setImportNotice('Invalid backup JSON structure.');
        }
      } catch {
        setImportNotice('Could not read JSON file.');
      }
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  const exportSubscribersCsv = () => {
    const rows = ['email,subscribed_at', ...subscribers.map((s) => `${s.email},${s.subscribedAt}`)];
    downloadTextFile('subscribers.csv', rows.join('\n'), 'text/csv;charset=utf-8');
  };

  const activeNavLabel = NAV_ITEMS.find((i) => i.id === activeTab)?.label ?? 'Overview';
  const adsTxtContent = generateAdsTxt(settings.publisherId);
  const adScriptContent = generateAdSenseSnippet(settings.publisherId);
  const robotsContent = generateRobotsTxt(settings.customDomain);
  const sitemapContent = generateSitemapXml(
    settings.customDomain,
    publishedGuides.map((g) => g.slug)
  );

  return (
    <div className="min-h-screen flex bg-[#F4F7FC] text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-[#082A6B] text-white border-r border-white/10">
        <div className="h-16 px-5 flex items-center border-b border-white/10">
          <button
            type="button"
            onClick={() => onTabChange('overview')}
            className="font-display text-lg font-extrabold tracking-tight text-white cursor-pointer"
          >
            Admin <span className="text-[#FACC15]">Console</span>
          </button>
        </div>

        <nav aria-label="Admin sections" className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onTabChange(id)}
                className={`w-full flex items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-white/15 text-[#FACC15]'
                    : 'text-blue-100/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                </span>
                {id === 'inbox' && unreadCount > 0 && (
                  <span className="rounded bg-[#FACC15] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#082A6B] tabular-nums">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="px-1 text-xs text-blue-100/85 truncate">
            Signed in as <strong className="text-[#FACC15]">{adminUsername}</strong>
          </div>
          <div className="rounded-lg bg-white/10 px-3.5 py-3 text-xs">
            <div className="flex items-center justify-between text-blue-100">
              <span>AdSense Readiness</span>
              <span className="font-mono font-bold text-[#FACC15] tabular-nums">
                {readinessPct}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full bg-[#4ADE80] transition-all duration-200"
                style={{ width: `${readinessPct}%` }}
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="w-full flex items-center justify-center gap-2 rounded-md border border-white/25 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Live Site
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 rounded-md bg-white/10 px-3 py-2 text-xs font-semibold text-[#FACC15] hover:bg-white/20 transition-colors cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#051D4D]/60 flex"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="w-64 max-w-[85vw] bg-[#082A6B] text-white flex flex-col h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
              <span className="font-display text-lg font-extrabold">
                Admin <span className="text-[#FACC15]">Console</span>
              </span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
                className="p-1 text-white/80 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1">
              {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    onTabChange(id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-semibold cursor-pointer ${
                    activeTab === id
                      ? 'bg-white/15 text-[#FACC15]'
                      : 'text-blue-100 hover:bg-white/10'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </button>
              ))}
            </nav>
            <div className="p-4 border-t border-white/10 space-y-2">
              <div className="px-1 text-xs text-blue-100/85 truncate">
                Signed in as <strong className="text-[#FACC15]">{adminUsername}</strong>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home' })}
                className="w-full rounded-md border border-white/25 px-3 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Back to Live Site
              </button>
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  onLogout();
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-white/10 px-3 py-2 text-xs font-semibold text-[#FACC15] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Breadcrumb Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#DCE5F2] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden rounded-md p-2 text-[#082A6B] hover:bg-[#F4F7FC] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <p className="text-sm text-slate-500 truncate">
              <span className="font-semibold text-[#082A6B]">Admin</span>
              <span aria-hidden="true" className="mx-2">/</span>
              <span>{activeNavLabel}</span>
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setEditorGuide('new')}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#082A6B] px-3.5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[#0B5FD9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="h-4 w-4 text-[#FACC15]" />
              New Guide
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-[#DCE5F2] bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#082A6B] hover:bg-[#F4F7FC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ExternalLink className="h-4 w-4" />
              Live Site
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1280px] w-full mx-auto space-y-6">
          {/* Local workspace transparency note */}
          <div className="rounded-lg border border-[#DCE5F2] bg-[#EAF2FF]/70 px-4 py-2.5 text-xs text-[#082A6B] flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong>Local Browser Storage Mode:</strong> All edits, guides, AdSense IDs, inbox
              messages, and settings update the live site immediately in this browser.
            </span>
            <button
              type="button"
              onClick={handleExportBackup}
              className="font-bold text-[#0B5FD9] hover:underline whitespace-nowrap cursor-pointer"
            >
              Export JSON Backup
            </button>
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#082A6B]">
                  Site Overview
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Live summary of your published content, ad configuration, and reader engagement.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <StatCard
                  label="Published Guides"
                  value={String(publishedGuides.length)}
                  sub={`${draftGuides.length} drafts saved`}
                />
                <StatCard
                  label="AdSense Readiness"
                  value={`${readinessPct}%`}
                  sub={`${passedAuto + passedManual}/${autoChecks.length + MANUAL_CHECK_LABELS.length} checks complete`}
                  accent
                />
                <StatCard
                  label="Guide Views (Local)"
                  value={String(totalViews)}
                  sub={`${bookmarksCount} saved bookmarks`}
                />
                <StatCard
                  label="Inbox & Subscribers"
                  value={String(messages.length + subscribers.length)}
                  sub={`${unreadCount} unread · ${subscribers.length} emails`}
                />
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7 rounded-xl border border-[#DCE5F2] bg-white p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display text-lg font-bold text-[#082A6B]">
                      Content Breakdown by Category
                    </h2>
                    <button
                      type="button"
                      onClick={() => onTabChange('guides')}
                      className="text-xs font-bold text-[#0B5FD9] hover:underline cursor-pointer"
                    >
                      Manage Guides
                    </button>
                  </div>
                  <div className="space-y-4">
                    {GUIDE_CATEGORIES.filter((c): c is GuideCategory => c !== 'All').map((cat) => {
                      const count = guides.filter((g) => g.category === cat).length;
                      const pct = Math.round((count / Math.max(guides.length, 1)) * 100);
                      return (
                        <div key={cat}>
                          <div className="flex items-center justify-between text-sm mb-1.5">
                            <span className="font-medium text-slate-800">{cat}</span>
                            <span className="font-mono text-xs font-semibold text-[#082A6B] tabular-nums">
                              {count} guides ({pct}%)
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-[#EAF2FF] overflow-hidden">
                            <div
                              className="h-full bg-[#082A6B] rounded-full"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-xl border border-[#DCE5F2] bg-white p-6 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#082A6B]">
                      Quick Actions
                    </h2>
                    <div className="mt-4 space-y-2.5">
                      <button
                        type="button"
                        onClick={() => setEditorGuide('new')}
                        className="w-full rounded-lg bg-[#FACC15] px-4 py-2.5 text-sm font-bold text-[#082A6B] hover:bg-[#fde047] transition-colors cursor-pointer text-left"
                      >
                        + Write &amp; Publish New Troubleshooting Guide
                      </button>
                      <button
                        type="button"
                        onClick={() => onTabChange('adsense')}
                        className="w-full rounded-lg border border-[#DCE5F2] bg-[#F4F7FC] px-4 py-2.5 text-sm font-semibold text-[#082A6B] hover:bg-white transition-colors cursor-pointer text-left"
                      >
                        Configure AdSense ID &amp; Download ads.txt
                      </button>
                      <button
                        type="button"
                        onClick={() => onTabChange('checklist')}
                        className="w-full rounded-lg border border-[#DCE5F2] bg-[#F4F7FC] px-4 py-2.5 text-sm font-semibold text-[#082A6B] hover:bg-white transition-colors cursor-pointer text-left"
                      >
                        Review AdSense Approval Checklist ({readinessPct}%)
                      </button>
                      <button
                        type="button"
                        onClick={() => onTabChange('seo')}
                        className="w-full rounded-lg border border-[#DCE5F2] bg-[#F4F7FC] px-4 py-2.5 text-sm font-semibold text-[#082A6B] hover:bg-white transition-colors cursor-pointer text-left"
                      >
                        Update SEO Meta &amp; Download Sitemap XML
                      </button>
                    </div>
                  </div>

                  <p className="mt-5 pt-4 border-t border-[#DCE5F2] text-xs text-slate-500">
                    Publisher ID:{' '}
                    <span className="font-mono font-semibold text-[#082A6B]">
                      {settings.publisherId || 'Not configured yet'}
                    </span>
                  </p>
                </div>
              </div>

              {/* Most viewed local guides */}
              <div className="rounded-xl border border-[#DCE5F2] bg-white overflow-hidden">
                <div className="px-6 py-4 border-b border-[#DCE5F2]">
                  <h2 className="font-display text-lg font-bold text-[#082A6B]">
                    Guide Activity (Current Browser)
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-[#DCE5F2] text-sm">
                    <thead className="bg-[#F4F7FC] text-left text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-6 py-3">Guide</th>
                        <th className="px-4 py-3">Category</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-6 py-3 text-right">Views</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE5F2]">
                      {[...guides]
                        .sort((a, b) => (viewCounts[b.id] ?? 0) - (viewCounts[a.id] ?? 0))
                        .slice(0, 6)
                        .map((g) => (
                          <tr key={g.id} className="hover:bg-[#F4F7FC]/60">
                            <td className="px-6 py-3 font-semibold text-[#082A6B]">
                              <button
                                type="button"
                                onClick={() => onNavigate({ page: 'guide', slug: g.slug })}
                                className="text-left hover:text-[#0B5FD9] hover:underline cursor-pointer"
                              >
                                {g.title}
                              </button>
                            </td>
                            <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                              {g.category}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <span
                                className={`text-xs font-semibold ${
                                  (g.status ?? 'published') === 'published'
                                    ? 'text-[#16A34A]'
                                    : 'text-amber-700'
                                }`}
                              >
                                {(g.status ?? 'published') === 'published' ? 'Published' : 'Draft'}
                              </span>
                            </td>
                            <td className="px-6 py-3 text-right font-mono tabular-nums text-slate-700">
                              {viewCounts[g.id] ?? 0}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: GUIDES MANAGER */}
          {activeTab === 'guides' && (
            <div className="space-y-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#082A6B]">
                    Guides Manager ({guides.length})
                  </h1>
                  <p className="mt-1 text-sm text-slate-600">
                    Create, edit, publish/draft, or remove troubleshooting pages live.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onResetGuides}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE5F2] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F4F7FC] cursor-pointer self-start"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Restore Default 12
                </button>
              </div>

              <div className="rounded-xl border border-[#DCE5F2] bg-white overflow-hidden">
                <div className="p-4 border-b border-[#DCE5F2] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative w-full sm:w-72">
                    <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="search"
                      value={guideSearch}
                      onChange={(e) => setGuideSearch(e.target.value)}
                      placeholder="Filter by title or slug..."
                      className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] pl-9 pr-3 py-2 text-sm focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <select
                    value={guideFilterCat}
                    onChange={(e) => setGuideFilterCat(e.target.value as GuideCategory | 'All')}
                    className="rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3 py-2 text-sm text-[#082A6B]"
                  >
                    {GUIDE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-[#DCE5F2] text-sm">
                    <thead className="bg-[#F4F7FC] text-left text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-5 py-3">Title &amp; URL</th>
                        <th className="px-4 py-3">Category</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Steps</th>
                        <th className="px-4 py-3 text-right">Views</th>
                        <th className="px-5 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE5F2]">
                      {filteredGuides.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                            No guides match this filter.
                          </td>
                        </tr>
                      ) : (
                        filteredGuides.map((g) => {
                          const isPub = (g.status ?? 'published') === 'published';
                          return (
                            <tr key={g.id} className="hover:bg-[#F4F7FC]/60">
                              <td className="px-5 py-3.5 max-w-md">
                                <p className="font-semibold text-[#082A6B] leading-snug">
                                  {g.title}
                                </p>
                                <p className="font-mono text-[11px] text-slate-500 truncate mt-0.5">
                                  /guide/{g.slug}
                                </p>
                              </td>
                              <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">
                                {g.category}
                              </td>
                              <td className="px-4 py-3.5 whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={() => onToggleGuideStatus(g.id)}
                                  className={`rounded px-2.5 py-1 text-xs font-bold cursor-pointer transition-colors ${
                                    isPub
                                      ? 'bg-[#F0FDF4] text-[#15803D] border border-[#16A34A]/30 hover:bg-[#DCFCE7]'
                                      : 'bg-amber-50 text-amber-800 border border-amber-300 hover:bg-amber-100'
                                  }`}
                                >
                                  {isPub ? 'Published' : 'Draft'}
                                </button>
                              </td>
                              <td className="px-4 py-3.5 text-right font-mono tabular-nums text-slate-700">
                                {g.steps.length}
                              </td>
                              <td className="px-4 py-3.5 text-right font-mono tabular-nums text-slate-700">
                                {viewCounts[g.id] ?? 0}
                              </td>
                              <td className="px-5 py-3.5 text-right whitespace-nowrap">
                                {confirmDeleteId === g.id ? (
                                  <span className="inline-flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        onDeleteGuide(g.id);
                                        setConfirmDeleteId(null);
                                      }}
                                      className="rounded bg-red-600 px-2.5 py-1 text-xs font-bold text-white cursor-pointer"
                                    >
                                      Confirm
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteId(null)}
                                      className="text-xs text-slate-600 hover:underline cursor-pointer"
                                    >
                                      Cancel
                                    </button>
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => onNavigate({ page: 'guide', slug: g.slug })}
                                      title="View live page"
                                      className="rounded p-1.5 text-slate-500 hover:bg-[#EAF2FF] hover:text-[#082A6B] cursor-pointer"
                                    >
                                      <ExternalLink className="h-4 w-4" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setEditorGuide(g)}
                                      title="Edit guide"
                                      className="rounded p-1.5 text-slate-500 hover:bg-[#EAF2FF] hover:text-[#082A6B] cursor-pointer"
                                    >
                                      <Pencil className="h-4 w-4" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteId(g.id)}
                                      title="Delete guide"
                                      className="rounded p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </button>
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ADSENSE & AD UNITS */}
          {activeTab === 'adsense' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#082A6B]">
                  AdSense &amp; Ad Unit Controls
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Set your Publisher ID, toggle live ad placements across the site, generate{' '}
                  <code>ads.txt</code>, and project potential earnings.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Publisher ID & Live Slot Switches */}
                <div className="lg:col-span-6 rounded-xl border border-[#DCE5F2] bg-white p-6 space-y-6">
                  <div>
                    <label
                      htmlFor="pub-id"
                      className="block text-sm font-bold text-[#082A6B] mb-1.5"
                    >
                      Google AdSense Publisher ID
                    </label>
                    <input
                      id="pub-id"
                      type="text"
                      value={settings.publisherId}
                      onChange={(e) => onUpdateSettings({ publisherId: e.target.value })}
                      placeholder="ca-pub-1234567890123456"
                      className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
                    />
                    <p className="mt-1.5 text-xs text-slate-500">
                      Automatically updates the generated <code>ads.txt</code> and verification
                      script on the right.
                    </p>
                  </div>

                  <div className="border-t border-[#DCE5F2] pt-5 space-y-4">
                    <h2 className="font-display text-base font-bold text-[#082A6B]">
                      Live Ad Slot Placements
                    </h2>
                    <SwitchRow
                      label="Master Ad Slot Preview"
                      description="Show or hide all reserved AdSense zones across the public website."
                      checked={settings.adSlots.masterEnabled}
                      onChange={(val) =>
                        onUpdateSettings({
                          adSlots: { ...settings.adSlots, masterEnabled: val },
                        })
                      }
                    />
                    <SwitchRow
                      label="Top Leaderboard (728 × 90)"
                      description="Displayed beneath hero headers on Home, Guides, and Guide Detail pages."
                      checked={settings.adSlots.leaderboard}
                      onChange={(val) =>
                        onUpdateSettings({
                          adSlots: { ...settings.adSlots, leaderboard: val },
                        })
                      }
                    />
                    <SwitchRow
                      label="In-Article Fluid Unit"
                      description="Placed cleanly between troubleshooting steps for high viewability."
                      checked={settings.adSlots.inArticle}
                      onChange={(val) =>
                        onUpdateSettings({
                          adSlots: { ...settings.adSlots, inArticle: val },
                        })
                      }
                    />
                    <SwitchRow
                      label="Sidebar Rectangle (300 × 250)"
                      description="Sticky desktop sidebar slot on Home, Fix Finder, and Guide pages."
                      checked={settings.adSlots.rectangle}
                      onChange={(val) =>
                        onUpdateSettings({
                          adSlots: { ...settings.adSlots, rectangle: val },
                        })
                      }
                    />
                  </div>
                </div>

                {/* Generated Code & ads.txt */}
                <div className="lg:col-span-6 space-y-6">
                  <CodeCard
                    title="ads.txt File"
                    code={adsTxtContent}
                    copied={copiedKey === 'ads'}
                    onCopy={() => handleCopy(adsTxtContent, 'ads')}
                    onDownload={() => downloadTextFile('ads.txt', adsTxtContent)}
                    note="Upload to your domain root (yourdomain.com/ads.txt)."
                  />
                  <CodeCard
                    title="AdSense Head Script"
                    code={adScriptContent}
                    copied={copiedKey === 'script'}
                    onCopy={() => handleCopy(adScriptContent, 'script')}
                    note="Paste inside the <head> tag of index.html when applying."
                  />
                </div>
              </div>

              {/* Revenue Estimator */}
              <div className="rounded-xl border border-[#DCE5F2] bg-white p-6">
                <h2 className="font-display text-lg font-bold text-[#082A6B]">
                  AdSense Revenue Estimator
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Illustrative projection based on your traffic and niche CPC/CTR benchmarks.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-6 space-y-5">
                    <div>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-medium text-slate-700">Daily Pageviews</span>
                        <span className="font-mono font-bold text-[#082A6B] tabular-nums">
                          {dailyViews.toLocaleString()}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={500}
                        max={100000}
                        step={500}
                        value={dailyViews}
                        onChange={(e) => setDailyViews(Number(e.target.value))}
                        className="w-full accent-[#082A6B]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-medium text-slate-700">Click-Through Rate (CTR)</span>
                        <span className="font-mono font-bold text-[#082A6B] tabular-nums">
                          {ctr.toFixed(1)}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0.5}
                        max={5}
                        step={0.1}
                        value={ctr}
                        onChange={(e) => setCtr(Number(e.target.value))}
                        className="w-full accent-[#082A6B]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-medium text-slate-700">Average CPC (USD)</span>
                        <span className="font-mono font-bold text-[#082A6B] tabular-nums">
                          {formatUSD(cpc, 2)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0.1}
                        max={4}
                        step={0.05}
                        value={cpc}
                        onChange={(e) => setCpc(Number(e.target.value))}
                        className="w-full accent-[#082A6B]"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-[#082A6B] p-4 text-white">
                      <p className="text-xs text-blue-100">Monthly Estimate</p>
                      <p className="mt-1 font-mono text-2xl font-bold text-[#FACC15] tabular-nums">
                        {formatUSD(revenueStats.monthlyRev)}
                      </p>
                    </div>
                    <div className="rounded-lg bg-[#F4F7FC] border border-[#DCE5F2] p-4">
                      <p className="text-xs text-slate-600">Yearly Estimate</p>
                      <p className="mt-1 font-mono text-2xl font-bold text-[#082A6B] tabular-nums">
                        {formatUSD(revenueStats.yearlyRev)}
                      </p>
                    </div>
                    <div className="rounded-lg bg-[#F4F7FC] border border-[#DCE5F2] p-4">
                      <p className="text-xs text-slate-600">Page RPM</p>
                      <p className="mt-1 font-mono text-xl font-bold text-[#082A6B] tabular-nums">
                        {formatUSD(revenueStats.rpm, 2)}
                      </p>
                    </div>
                    <div className="rounded-lg bg-[#F4F7FC] border border-[#DCE5F2] p-4">
                      <p className="text-xs text-slate-600">Daily Clicks</p>
                      <p className="mt-1 font-mono text-xl font-bold text-[#082A6B] tabular-nums">
                        {Math.round(revenueStats.dailyClicks).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: APPROVAL READINESS CHECKLIST */}
          {activeTab === 'checklist' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#082A6B]">
                    AdSense Approval Checklist
                  </h1>
                  <p className="mt-1 text-sm text-slate-600">
                    Track every technical and editorial requirement before submitting your site to
                    Google AdSense.
                  </p>
                </div>
                <span className="font-mono text-2xl font-extrabold text-[#16A34A] tabular-nums">
                  {readinessPct}% Ready
                </span>
              </div>

              <div className="h-3 w-full rounded-full bg-[#DCE5F2] overflow-hidden">
                <div
                  className="h-full bg-[#16A34A] transition-all duration-300"
                  style={{ width: `${readinessPct}%` }}
                />
              </div>

              <div className="rounded-xl border border-[#DCE5F2] bg-white p-6 space-y-4">
                <h2 className="font-display text-base font-bold text-[#082A6B]">
                  Automatic Site Checks
                </h2>
                <div className="divide-y divide-[#DCE5F2]">
                  {autoChecks.map((item) => (
                    <div key={item.id} className="py-3.5 flex items-start gap-3">
                      <CheckCircle2
                        className={`h-5 w-5 mt-0.5 shrink-0 ${
                          item.passed ? 'text-[#16A34A]' : 'text-amber-500'
                        }`}
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#082A6B]">
                          {item.label}{' '}
                          <span
                            className={`ml-2 text-xs font-medium ${
                              item.passed ? 'text-[#16A34A]' : 'text-amber-700'
                            }`}
                          >
                            {item.passed ? 'Passed' : 'Action needed'}
                          </span>
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#DCE5F2] bg-white p-6 space-y-4">
                <h2 className="font-display text-base font-bold text-[#082A6B]">
                  Manual Pre-Launch Tasks
                </h2>
                <div className="divide-y divide-[#DCE5F2]">
                  {MANUAL_CHECK_LABELS.map((item) => {
                    const done = Boolean(settings.manualChecks[item.id]);
                    return (
                      <label
                        key={item.id}
                        className="py-3.5 flex items-start gap-3 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={done}
                          onChange={(e) =>
                            onUpdateSettings({
                              manualChecks: {
                                ...settings.manualChecks,
                                [item.id]: e.target.checked,
                              },
                            })
                          }
                          className="mt-1 h-4 w-4 accent-[#16A34A]"
                        />
                        <div>
                          <p
                            className={`text-sm font-semibold ${
                              done ? 'text-[#15803D] line-through' : 'text-[#082A6B]'
                            }`}
                          >
                            {item.label}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5">{item.detail}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: SEO & SITE SETTINGS */}
          {activeTab === 'seo' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#082A6B]">
                  SEO &amp; Site Settings
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Update global metadata, homepage layout count, announcement bar, and download
                  fresh sitemap/robots files.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-6 rounded-xl border border-[#DCE5F2] bg-white p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#082A6B] mb-1.5">
                      Custom Website URL
                    </label>
                    <input
                      type="text"
                      value={settings.customDomain}
                      onChange={(e) => onUpdateSettings({ customDomain: e.target.value })}
                      placeholder="https://yourdomain.com"
                      className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 font-mono text-sm focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#082A6B] mb-1.5">
                      Default Meta Title
                    </label>
                    <input
                      type="text"
                      value={settings.defaultMetaTitle}
                      onChange={(e) => onUpdateSettings({ defaultMetaTitle: e.target.value })}
                      className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1.5">
                      <label className="text-xs font-bold text-[#082A6B]">
                        Default Meta Description
                      </label>
                      <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                        {settings.defaultMetaDescription.length}/160
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      value={settings.defaultMetaDescription}
                      onChange={(e) =>
                        onUpdateSettings({ defaultMetaDescription: e.target.value })
                      }
                      className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2 text-sm focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#082A6B] mb-1.5">
                        Support Email
                      </label>
                      <input
                        type="email"
                        value={settings.supportEmail}
                        onChange={(e) => onUpdateSettings({ supportEmail: e.target.value })}
                        className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#082A6B] mb-1.5">
                        Homepage Initial Guides Shown
                      </label>
                      <select
                        value={settings.homeInitialCount}
                        onChange={(e) =>
                          onUpdateSettings({ homeInitialCount: Number(e.target.value) })
                        }
                        className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm"
                      >
                        <option value={3}>3 guides (+ Load More)</option>
                        <option value={6}>6 guides (+ Load More)</option>
                        <option value={9}>9 guides (+ Load More)</option>
                        <option value={12}>All 12 guides upfront</option>
                      </select>
                    </div>
                  </div>

                  <div className="border-t border-[#DCE5F2] pt-4 space-y-3">
                    <SwitchRow
                      label="Top Announcement Bar"
                      description="Display a slim golden notice strip above the main navigation."
                      checked={settings.announcementEnabled}
                      onChange={(val) => onUpdateSettings({ announcementEnabled: val })}
                    />
                    <input
                      type="text"
                      value={settings.announcementText}
                      onChange={(e) => onUpdateSettings({ announcementText: e.target.value })}
                      className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-6">
                  <CodeCard
                    title="robots.txt"
                    code={robotsContent}
                    copied={copiedKey === 'robots'}
                    onCopy={() => handleCopy(robotsContent, 'robots')}
                    onDownload={() => downloadTextFile('robots.txt', robotsContent)}
                  />
                  <CodeCard
                    title={`sitemap.xml (${publishedGuides.length + 8} URLs)`}
                    code={sitemapContent}
                    copied={copiedKey === 'sitemap'}
                    onCopy={() => handleCopy(sitemapContent, 'sitemap')}
                    onDownload={() =>
                      downloadTextFile('sitemap.xml', sitemapContent, 'application/xml')
                    }
                    compactHeight
                  />

                  <div className="rounded-xl border border-[#DCE5F2] bg-white p-5 space-y-3">
                    <h2 className="font-display text-sm font-bold text-[#082A6B]">
                      Backup &amp; Restore Site Data
                    </h2>
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleExportBackup}
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#082A6B] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B5FD9] cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Export JSON
                      </button>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-4 py-2 text-xs font-bold text-[#082A6B] hover:bg-white cursor-pointer"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        Import JSON
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="application/json"
                        onChange={handleImportFile}
                        className="hidden"
                      />
                    </div>
                    {importNotice && (
                      <p className="text-xs font-medium text-[#15803D]">{importNotice}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: INBOX & SUBSCRIBERS */}
          {activeTab === 'inbox' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#082A6B]">
                  Contact Inbox &amp; Subscribers
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Messages submitted from your Contact page and emails collected from the
                  newsletter form appear here automatically.
                </p>
              </div>

              <div className="rounded-xl border border-[#DCE5F2] bg-white overflow-hidden">
                <div className="px-6 py-4 border-b border-[#DCE5F2] flex items-center justify-between">
                  <h2 className="font-display text-base font-bold text-[#082A6B]">
                    Contact Messages ({messages.length})
                  </h2>
                  <span className="text-xs font-semibold text-[#0B5FD9] tabular-nums">
                    {unreadCount} unread
                  </span>
                </div>

                {messages.length === 0 ? (
                  <div className="p-10 text-center text-sm text-slate-500">
                    No contact messages yet. Submit a test message on the{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'contact' })}
                      className="font-semibold text-[#0B5FD9] hover:underline cursor-pointer"
                    >
                      Contact page
                    </button>{' '}
                    to see it arrive here.
                  </div>
                ) : (
                  <div className="divide-y divide-[#DCE5F2]">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`p-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between ${
                          msg.read ? 'bg-white' : 'bg-[#EAF2FF]/45'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span className="font-bold text-[#082A6B]">{msg.name}</span>
                            <span>·</span>
                            <span>{msg.email}</span>
                            <span>·</span>
                            <span className="font-medium text-[#0B5FD9]">{msg.topic}</span>
                            <span>·</span>
                            <span>{msg.createdAt}</span>
                          </div>
                          <p className="mt-2 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                            {msg.message}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onToggleMessageRead(msg.id)}
                            className="rounded border border-[#DCE5F2] bg-white px-2.5 py-1 text-xs font-semibold text-[#082A6B] hover:bg-[#F4F7FC] cursor-pointer"
                          >
                            {msg.read ? 'Mark Unread' : 'Mark Read'}
                          </button>
                          <a
                            href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.topic)}`}
                            className="rounded border border-[#DCE5F2] bg-white px-2.5 py-1 text-xs font-semibold text-[#0B5FD9] hover:bg-[#EAF2FF]"
                          >
                            Reply
                          </a>
                          <button
                            type="button"
                            onClick={() => onDeleteMessage(msg.id)}
                            aria-label="Delete message"
                            className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-[#DCE5F2] bg-white overflow-hidden">
                <div className="px-6 py-4 border-b border-[#DCE5F2] flex items-center justify-between gap-4">
                  <h2 className="font-display text-base font-bold text-[#082A6B]">
                    Newsletter Subscribers ({subscribers.length})
                  </h2>
                  {subscribers.length > 0 && (
                    <button
                      type="button"
                      onClick={exportSubscribersCsv}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#082A6B] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0B5FD9] cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Export CSV
                    </button>
                  )}
                </div>

                {subscribers.length === 0 ? (
                  <div className="p-8 text-center text-sm text-slate-500">
                    No newsletter emails collected yet.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-[#DCE5F2] text-sm">
                      <thead className="bg-[#F4F7FC] text-left text-xs font-semibold text-slate-600">
                        <tr>
                          <th className="px-6 py-3">Email Address</th>
                          <th className="px-4 py-3">Subscribed</th>
                          <th className="px-6 py-3 text-right">Remove</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DCE5F2]">
                        {subscribers.map((sub) => (
                          <tr key={sub.email}>
                            <td className="px-6 py-3 font-medium text-[#082A6B]">{sub.email}</td>
                            <td className="px-4 py-3 text-xs text-slate-500">
                              {sub.subscribedAt}
                            </td>
                            <td className="px-6 py-3 text-right">
                              <button
                                type="button"
                                onClick={() => onDeleteSubscriber(sub.email)}
                                aria-label={`Remove ${sub.email}`}
                                className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Create / Edit Guide Modal */}
      {editorGuide !== null && (
        <GuideEditorModal
          initialGuide={editorGuide === 'new' ? null : editorGuide}
          onSave={(saved) => {
            onSaveGuide(saved);
            setEditorGuide(null);
          }}
          onClose={() => setEditorGuide(null)}
        />
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-5 ${
        accent
          ? 'border-[#082A6B] bg-[#082A6B] text-white'
          : 'border-[#DCE5F2] bg-white text-[#082A6B]'
      }`}
    >
      <p className={`text-xs font-medium ${accent ? 'text-blue-100' : 'text-slate-500'}`}>
        {label}
      </p>
      <p
        className={`mt-1.5 font-mono text-2xl sm:text-3xl font-bold tabular-nums ${
          accent ? 'text-[#FACC15]' : 'text-[#082A6B]'
        }`}
      >
        {value}
      </p>
      <p className={`mt-1 text-xs ${accent ? 'text-blue-100/80' : 'text-slate-500'}`}>{sub}</p>
    </div>
  );
}

function SwitchRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-semibold text-[#082A6B]">{label}</p>
        <p className="text-xs text-slate-500 mt-0.5">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border border-transparent transition-colors ${
          checked ? 'bg-[#16A34A]' : 'bg-slate-300'
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}

function CodeCard({
  title,
  code,
  copied,
  onCopy,
  onDownload,
  note,
  compactHeight,
}: {
  title: string;
  code: string;
  copied: boolean;
  onCopy: () => void;
  onDownload?: () => void;
  note?: string;
  compactHeight?: boolean;
}) {
  return (
    <div className="rounded-xl border border-[#DCE5F2] bg-white overflow-hidden">
      <div className="px-4 py-3 border-b border-[#DCE5F2] flex items-center justify-between gap-2 bg-[#F4F7FC]">
        <h3 className="font-display text-xs font-bold text-[#082A6B]">{title}</h3>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex items-center gap-1 rounded border border-[#DCE5F2] bg-white px-2.5 py-1 text-xs font-semibold text-[#082A6B] hover:bg-[#EAF2FF] cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#16A34A]" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          {onDownload && (
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center gap-1 rounded bg-[#082A6B] px-2.5 py-1 text-xs font-bold text-white hover:bg-[#0B5FD9] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Save
            </button>
          )}
        </div>
      </div>
      <pre
        className={`overflow-auto bg-[#051D4D] p-4 font-mono text-xs leading-relaxed text-[#FDE047] ${
          compactHeight ? 'max-h-48' : ''
        }`}
      >
        <code>{code}</code>
      </pre>
      {note && <p className="px-4 py-2 text-xs text-slate-500 border-t border-[#DCE5F2]">{note}</p>}
    </div>
  );
}
