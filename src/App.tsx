import { useEffect, useMemo, useRef, useState } from 'react';
import { getAuthorById, GUIDES as DEFAULT_GUIDES } from './data/guides';
import { DEFAULT_SITE_SETTINGS } from './data/defaults';
import {
  AdminTab,
  ContactMessage,
  Guide,
  GuideCategory,
  PageRoute,
  SiteSettings,
  SubscriberRecord,
} from './types/content';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { GuideDetailPage } from './components/GuideDetailPage';
import { GuidesDirectory } from './components/GuidesDirectory';
import { FixFinderPage } from './components/FixFinderPage';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminAuthGate } from './components/admin/AdminAuthGate';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  SitemapPage,
  TermsPage,
} from './components/InfoPages';

const VALID_ADMIN_TABS: AdminTab[] = [
  'overview',
  'guides',
  'adsense',
  'checklist',
  'seo',
  'inbox',
];

function parseHashRoute(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw || raw === 'home') return { page: 'home' };
  if (raw.startsWith('admin')) {
    const parts = raw.split('/');
    const maybeTab = parts[1] as AdminTab | undefined;
    return {
      page: 'admin',
      tab: maybeTab && VALID_ADMIN_TABS.includes(maybeTab) ? maybeTab : 'overview',
    };
  }
  if (raw.startsWith('guide/')) {
    return { page: 'guide', slug: decodeURIComponent(raw.slice('guide/'.length)) };
  }
  if (raw.startsWith('guides')) {
    const parts = raw.split('/');
    const cat = parts[1] ? (decodeURIComponent(parts[1]) as GuideCategory | 'All') : 'All';
    return { page: 'guides', category: cat };
  }
  if (raw === 'finder') return { page: 'finder' };
  if (raw === 'about') return { page: 'about' };
  if (raw === 'contact') return { page: 'contact' };
  if (raw === 'privacy') return { page: 'privacy' };
  if (raw === 'terms') return { page: 'terms' };
  if (raw === 'disclaimer') return { page: 'disclaimer' };
  if (raw === 'sitemap') return { page: 'sitemap' };
  return { page: 'home' };
}

function buildHash(route: PageRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'admin':
      return route.tab && route.tab !== 'overview' ? `#/admin/${route.tab}` : '#/admin';
    case 'guide':
      return `#/guide/${encodeURIComponent(route.slug)}`;
    case 'guides':
      return route.category && route.category !== 'All'
        ? `#/guides/${encodeURIComponent(route.category)}`
        : '#/guides';
    default:
      return `#/${route.page}`;
  }
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function todayLabel(): string {
  return new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute());
  const [readingProgress, setReadingProgress] = useState(0);
  const lastTrackedRef = useRef<string | null>(null);
  // Bearer token kept strictly in JS/React memory (never localStorage/sessionStorage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [adminUsername, setAdminUsername] = useState<string>('');

  const [guides, setGuides] = useState<Guide[]>(() =>
    readJson<Guide[]>('tt_guides_v1', DEFAULT_GUIDES)
  );
  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = readJson<Partial<SiteSettings>>('tt_settings_v1', {});
    return {
      ...DEFAULT_SITE_SETTINGS,
      ...saved,
      adSlots: {
        ...DEFAULT_SITE_SETTINGS.adSlots,
        ...(saved.adSlots ?? {}),
      },
      manualChecks: {
        ...DEFAULT_SITE_SETTINGS.manualChecks,
        ...(saved.manualChecks ?? {}),
      },
    };
  });
  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    readJson<string[]>('tt_bookmarks', [])
  );
  const [completedMap, setCompletedMap] = useState<Record<string, number[]>>(() =>
    readJson<Record<string, number[]>>('tt_completed_steps', {})
  );
  const [viewCounts, setViewCounts] = useState<Record<string, number>>(() =>
    readJson<Record<string, number>>('tt_guide_views', {})
  );
  const [messages, setMessages] = useState<ContactMessage[]>(() =>
    readJson<ContactMessage[]>('tt_contact_messages', [])
  );
  const [subscribers, setSubscribers] = useState<SubscriberRecord[]>(() =>
    readJson<SubscriberRecord[]>('tt_subscribers_v1', [])
  );

  // Sync state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tt_guides_v1', JSON.stringify(guides));
    } catch {
      // ignore storage errors
    }
  }, [guides]);

  useEffect(() => {
    try {
      localStorage.setItem('tt_settings_v1', JSON.stringify(settings));
    } catch {
      // ignore storage errors
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem('tt_bookmarks', JSON.stringify(bookmarks));
    } catch {
      // ignore storage errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem('tt_completed_steps', JSON.stringify(completedMap));
    } catch {
      // ignore storage errors
    }
  }, [completedMap]);

  useEffect(() => {
    try {
      localStorage.setItem('tt_guide_views', JSON.stringify(viewCounts));
    } catch {
      // ignore storage errors
    }
  }, [viewCounts]);

  useEffect(() => {
    try {
      localStorage.setItem('tt_contact_messages', JSON.stringify(messages));
    } catch {
      // ignore storage errors
    }
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem('tt_subscribers_v1', JSON.stringify(subscribers));
    } catch {
      // ignore storage errors
    }
  }, [subscribers]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const publishedGuides = useMemo(
    () => guides.filter((g) => (g.status ?? 'published') === 'published'),
    [guides]
  );

  const activeGuide = useMemo(() => {
    if (route.page !== 'guide') return null;
    return guides.find((g) => g.slug === route.slug) ?? publishedGuides[0] ?? null;
  }, [route, guides, publishedGuides]);

  // Increment real local view counter when a reader opens a guide page
  useEffect(() => {
    if (route.page === 'guide' && activeGuide) {
      const key = activeGuide.id;
      if (lastTrackedRef.current !== key) {
        lastTrackedRef.current = key;
        setViewCounts((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }));
      }
    } else {
      lastTrackedRef.current = null;
    }
  }, [route.page, activeGuide]);

  // Dynamic SEO title, description & JSON-LD
  useEffect(() => {
    let title = settings.defaultMetaTitle;
    let description = settings.defaultMetaDescription;
    let jsonLd: Record<string, unknown> | null = null;

    if (route.page === 'guide' && activeGuide) {
      const author = getAuthorById(activeGuide.authorId);
      title = `${activeGuide.title} – ${settings.siteTitle}`;
      description = activeGuide.seoDescription;
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: activeGuide.title,
        description: activeGuide.seoDescription,
        author: { '@type': 'Person', name: author.name, jobTitle: author.role },
        step: activeGuide.steps.map((s, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: s.title,
          text: s.details,
        })),
      };
    } else if (route.page === 'admin') {
      title = `Admin Console – ${settings.siteTitle}`;
    } else if (route.page === 'guides') {
      title = `All Troubleshooting Guides – ${settings.siteTitle}`;
    } else if (route.page === 'finder') {
      title = `Quick Fix Finder – ${settings.siteTitle}`;
    } else if (route.page === 'about') {
      title = `About Us & Editorial Policy – ${settings.siteTitle}`;
    } else if (route.page === 'contact') {
      title = `Contact Us – ${settings.siteTitle}`;
    } else if (route.page === 'privacy') {
      title = `Privacy Policy & Ad Disclosure – ${settings.siteTitle}`;
    } else if (route.page === 'terms') {
      title = `Terms of Service – ${settings.siteTitle}`;
    } else if (route.page === 'disclaimer') {
      title = `Technical Disclaimer – ${settings.siteTitle}`;
    } else if (route.page === 'sitemap') {
      title = `HTML Sitemap – ${settings.siteTitle}`;
    }

    document.title = title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', description);

    const prevScript = document.getElementById('dynamic-guide-jsonld');
    if (prevScript) prevScript.remove();
    if (jsonLd) {
      const script = document.createElement('script');
      script.id = 'dynamic-guide-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [route, activeGuide, settings]);

  // Reading depth bar on guide pages
  useEffect(() => {
    if (route.page !== 'guide') {
      setReadingProgress(0);
      return;
    }
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setReadingProgress(docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [route.page]);

  const navigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    window.location.hash = buildHash(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const toggleBookmark = (guideId: string) => {
    setBookmarks((prev) =>
      prev.includes(guideId) ? prev.filter((id) => id !== guideId) : [...prev, guideId]
    );
  };

  const toggleStep = (guideId: string, stepIndex: number) => {
    setCompletedMap((prev) => {
      const list = prev[guideId] ?? [];
      const nextList = list.includes(stepIndex)
        ? list.filter((i) => i !== stepIndex)
        : [...list, stepIndex];
      return { ...prev, [guideId]: nextList };
    });
  };

  const resetSteps = (guideId: string) => {
    setCompletedMap((prev) => ({ ...prev, [guideId]: [] }));
  };

  const handleSaveGuide = (saved: Guide) => {
    setGuides((prev) => {
      const exists = prev.some((g) => g.id === saved.id);
      if (exists) return prev.map((g) => (g.id === saved.id ? saved : g));
      return [saved, ...prev];
    });
  };

  const handleDeleteGuide = (guideId: string) => {
    setGuides((prev) => prev.filter((g) => g.id !== guideId));
  };

  const handleToggleGuideStatus = (guideId: string) => {
    setGuides((prev) =>
      prev.map((g) =>
        g.id === guideId
          ? {
              ...g,
              status: (g.status ?? 'published') === 'published' ? 'draft' : 'published',
            }
          : g
      )
    );
  };

  const handleUpdateSettings = (patch: Partial<SiteSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleContactSubmit = (payload: {
    name: string;
    email: string;
    topic: string;
    message: string;
  }) => {
    const newMsg: ContactMessage = {
      id: `msg-${Date.now()}`,
      ...payload,
      createdAt: todayLabel(),
      read: false,
    };
    setMessages((prev) => [newMsg, ...prev]);
  };

  const handleSubscribe = (email: string) => {
    const normalized = email.trim().toLowerCase();
    setSubscribers((prev) => {
      if (prev.some((s) => s.email.toLowerCase() === normalized)) return prev;
      return [{ email: normalized, subscribedAt: todayLabel() }, ...prev];
    });
  };

  const unreadCount = useMemo(() => messages.filter((m) => !m.read).length, [messages]);
  const latestSubscriber = subscribers[0]?.email ?? null;

  const handleAdminLogout = async () => {
    const tokenToRevoke = authToken;
    setAuthToken(null);
    setAdminUsername('');
    if (tokenToRevoke) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${tokenToRevoke}` },
        });
      } catch {
        // ignore network error on logout
      }
    }
  };

  // Full-screen dedicated Admin Dashboard route (protected by server-verified login)
  if (route.page === 'admin') {
    if (!authToken) {
      return (
        <AdminAuthGate
          onAuthenticated={(token, username) => {
            setAuthToken(token);
            setAdminUsername(username);
          }}
          onBackToSite={() => navigate({ page: 'home' })}
        />
      );
    }

    return (
      <AdminDashboard
        activeTab={route.tab ?? 'overview'}
        onTabChange={(tab) => navigate({ page: 'admin', tab })}
        guides={guides}
        onSaveGuide={handleSaveGuide}
        onDeleteGuide={handleDeleteGuide}
        onToggleGuideStatus={handleToggleGuideStatus}
        onResetGuides={() => setGuides(DEFAULT_GUIDES)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        viewCounts={viewCounts}
        bookmarksCount={bookmarks.length}
        messages={messages}
        onToggleMessageRead={(id) =>
          setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read: !m.read } : m)))
        }
        onDeleteMessage={(id) => setMessages((prev) => prev.filter((m) => m.id !== id))}
        subscribers={subscribers}
        onDeleteSubscriber={(email) =>
          setSubscribers((prev) => prev.filter((s) => s.email !== email))
        }
        onImportBackup={(data) => {
          if (data.guides) setGuides(data.guides);
          if (data.settings) setSettings((prev) => ({ ...prev, ...data.settings }));
          if (data.subscribers) setSubscribers(data.subscribers);
        }}
        onNavigate={navigate}
        adminUsername={adminUsername}
        onLogout={handleAdminLogout}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header
        route={route}
        onNavigate={navigate}
        readingProgress={route.page === 'guide' ? readingProgress : undefined}
        announcementEnabled={settings.announcementEnabled}
        announcementText={settings.announcementText}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomeView
            guides={publishedGuides}
            initialVisibleCount={settings.homeInitialCount}
            onNavigate={navigate}
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            adSlots={settings.adSlots}
            subscribedEmail={latestSubscriber}
            onSubscribe={handleSubscribe}
          />
        )}

        {route.page === 'guide' && activeGuide && (
          <GuideDetailPage
            guide={activeGuide}
            allGuides={publishedGuides}
            isBookmarked={bookmarks.includes(activeGuide.id)}
            onToggleBookmark={toggleBookmark}
            completedSteps={completedMap[activeGuide.id] ?? []}
            onToggleStep={toggleStep}
            onResetSteps={resetSteps}
            onNavigate={navigate}
            adSlots={settings.adSlots}
          />
        )}

        {route.page === 'guides' && (
          <GuidesDirectory
            guides={publishedGuides}
            initialCategory={route.category ?? 'All'}
            onNavigate={navigate}
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            adSlots={settings.adSlots}
          />
        )}

        {route.page === 'finder' && (
          <FixFinderPage
            guides={publishedGuides}
            onNavigate={navigate}
            adSlots={settings.adSlots}
          />
        )}

        {route.page === 'about' && <AboutPage onNavigate={navigate} />}
        {route.page === 'contact' && (
          <ContactPage
            supportEmail={settings.supportEmail}
            onSubmitMessage={handleContactSubmit}
          />
        )}
        {route.page === 'privacy' && <PrivacyPolicyPage />}
        {route.page === 'terms' && <TermsPage />}
        {route.page === 'disclaimer' && <DisclaimerPage />}
        {route.page === 'sitemap' && (
          <SitemapPage onNavigate={navigate} guides={publishedGuides} />
        )}
      </main>

      <Footer
        guides={publishedGuides}
        onNavigate={navigate}
        showAdSlots={settings.adSlots.masterEnabled}
        unreadMessages={unreadCount}
        onToggleAdSlots={() =>
          handleUpdateSettings({
            adSlots: {
              ...settings.adSlots,
              masterEnabled: !settings.adSlots.masterEnabled,
            },
          })
        }
      />
    </div>
  );
}
