import { SiteSettings } from '../types/content';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteTitle: 'TechTroubleshooting',
  defaultMetaTitle: 'TechTroubleshooting – Easy Step-by-Step Tech Fix Guides',
  defaultMetaDescription:
    'Fix Windows errors, Wi-Fi issues, browser problems, printer jams, battery drain, iPhone and Android glitches with simple step-by-step troubleshooting guides.',
  customDomain: 'https://techtroubleshooting.example',
  publisherId: '',
  supportEmail: 'support@techtroubleshooting.example',
  homeInitialCount: 6,
  announcementEnabled: false,
  announcementText:
    'New: Check out our updated Windows 11 Update & BSOD step-by-step troubleshooting checklists.',
  adSlots: {
    masterEnabled: true,
    leaderboard: true,
    inArticle: true,
    rectangle: true,
  },
  manualChecks: {
    domainPurchased: false,
    sslActive: false,
    searchConsole: false,
    cookieConsent: false,
    originalImages: true,
    mobileFriendly: true,
  },
};

export const ATTACHED_IMAGE_LIBRARY: Array<{ label: string; url: string }> = [
  { label: 'Windows Troubleshooting', url: '/assets/aistudio/image_a1b5375e.png' },
  { label: 'Wi-Fi No Internet Connection', url: '/assets/aistudio/image_49522047.png' },
  { label: 'Wi-Fi Signal & Router Speed', url: '/assets/aistudio/image_7e4e0f5c.png' },
  { label: 'Wi-Fi Connected (Laptop & Phone)', url: '/assets/aistudio/image_0d6e6ca5.png' },
  { label: 'Browser Problems', url: '/assets/aistudio/image_9dd49858.png' },
  { label: 'Laptop Battery Tips', url: '/assets/aistudio/image_95c72606.png' },
  { label: 'Windows Updates', url: '/assets/aistudio/image_ad7411aa.png' },
  { label: 'Printer Issues', url: '/assets/aistudio/image_af9744d9.png' },
  { label: 'iPhone & iOS Fixes', url: '/assets/aistudio/image_cd72a89e.png' },
  { label: 'Android Troubleshooting', url: '/assets/aistudio/image_ed53dfa6.png' },
  { label: 'Blue Screen Errors (BSOD)', url: '/assets/aistudio/image_ece70682.png' },
  { label: 'Laptop Maintenance', url: '/assets/aistudio/image_b4c4e458.png' },
];

export function normalizeDomain(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return 'https://techtroubleshooting.example';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function generateAdsTxt(publisherId: string): string {
  const cleanPub = publisherId.trim().replace(/^ca-/i, '') || 'pub-0000000000000000';
  return `# TechTroubleshooting ads.txt\ngoogle.com, ${cleanPub}, DIRECT, f08c47fec0942fa0\n`;
}

export function generateAdSenseSnippet(publisherId: string): string {
  const cleanClient = publisherId.trim() || 'ca-pub-XXXXXXXXXXXXXXXX';
  const normalized = cleanClient.startsWith('ca-') ? cleanClient : `ca-${cleanClient}`;
  return `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${normalized}"\n     crossorigin="anonymous"></script>`;
}

export function generateRobotsTxt(domain: string): string {
  const base = normalizeDomain(domain);
  return `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`;
}

export function generateSitemapXml(
  domain: string,
  slugs: string[]
): string {
  const base = normalizeDomain(domain);
  const staticPaths = [
    { path: '/', priority: '1.0', freq: 'daily' },
    { path: '/#/guides', priority: '0.9', freq: 'weekly' },
    { path: '/#/finder', priority: '0.85', freq: 'weekly' },
    { path: '/#/about', priority: '0.7', freq: 'monthly' },
    { path: '/#/contact', priority: '0.6', freq: 'monthly' },
    { path: '/#/privacy', priority: '0.5', freq: 'yearly' },
    { path: '/#/terms', priority: '0.5', freq: 'yearly' },
    { path: '/#/disclaimer', priority: '0.5', freq: 'yearly' },
  ];

  const urls = [
    ...staticPaths.map(
      (s) =>
        `  <url>\n    <loc>${base}${s.path}</loc>\n    <changefreq>${s.freq}</changefreq>\n    <priority>${s.priority}</priority>\n  </url>`
    ),
    ...slugs.map(
      (slug) =>
        `  <url>\n    <loc>${base}/#/guide/${slug}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.85</priority>\n  </url>`
    ),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}
