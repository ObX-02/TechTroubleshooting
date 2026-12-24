import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { AUTHORS } from '../data/guides';
import { Guide, PageRoute } from '../types/content';

interface InfoPageProps {
  onNavigate: (route: PageRoute) => void;
  guides?: Guide[];
}

interface ContactPageProps {
  supportEmail: string;
  onSubmitMessage: (payload: {
    name: string;
    email: string;
    topic: string;
    message: string;
  }) => void;
}

export function AboutPage({ onNavigate }: InfoPageProps) {
  const contributors = Object.values(AUTHORS);

  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <p className="text-xs font-bold uppercase tracking-wider text-[#0B5FD9]">
        About TechTroubleshooting
      </p>
      <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#082A6B]">
        Calm, practical tech fixes written for everyday people
      </h1>
      <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">
        TechTroubleshooting publishes tested, step-by-step troubleshooting articles covering
        Windows PCs, home Wi-Fi routers, browsers, printers, laptop batteries, iPhones, and Android
        phones. Every solution starts with safe, reversible steps before advanced commands.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 border-y border-[#DCE5F2] py-8">
        <div>
          <h2 className="font-display text-lg font-bold text-[#082A6B]">Step-by-Step Clarity</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            No buried answers or clickbait walls—every guide opens cleanly on its own page with
            interactive checkboxes.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-[#082A6B]">Tested Safety First</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Commands use only built-in operating system tools like SFC, DISM, and ipconfig without
            pushing risky downloads.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-[#082A6B]">Ad-Supported &amp; Free</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            All guides remain completely free to read, supported by clean, non-intrusive display
            advertising.
          </p>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082A6B]">
          Editorial Team
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {contributors.map((author) => (
            <div key={author.id} className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-6">
              <h3 className="font-display text-xl font-bold text-[#082A6B]">{author.name}</h3>
              <p className="text-xs font-semibold text-[#0B5FD9] mt-0.5">{author.role}</p>
              <p className="text-xs text-slate-500 mt-0.5">{author.credentials}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{author.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-12 rounded-xl bg-[#082A6B] p-7 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div>
          <h3 className="font-display text-xl font-bold">Need a specific tech error covered?</h3>
          <p className="mt-1 text-sm text-blue-100">
            Send us the exact error message or stop code and we will consider it for a new guide.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'contact' })}
          className="rounded-md bg-[#FACC15] px-5 py-2.5 text-sm font-bold text-[#082A6B] hover:bg-[#fde047] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Contact Us
        </button>
      </div>
    </div>
  );
}

export function ContactPage({ supportEmail, onSubmitMessage }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Troubleshooting Question');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onSubmitMessage({
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
    });
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <p className="text-xs font-bold uppercase tracking-wider text-[#0B5FD9]">Get in Touch</p>
      <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#082A6B]">
        Contact TechTroubleshooting
      </h1>
      <p className="mt-3 max-w-xl text-base text-slate-600 leading-relaxed">
        Reach out with guide feedback, error correction notes, advertising inquiries, or topic
        requests.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-4 space-y-5">
          <div className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-5">
            <Mail className="h-5 w-5 text-[#0B5FD9]" />
            <h2 className="mt-3 text-sm font-bold text-[#082A6B]">Support &amp; Editorial</h2>
            <p className="mt-1 text-sm text-slate-700 break-all">
              {supportEmail}
            </p>
            <p className="mt-2 text-xs text-slate-500">Replies within 1–2 business days.</p>
          </div>
          <div className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-5">
            <ShieldCheck className="h-5 w-5 text-[#16A34A]" />
            <h2 className="mt-3 text-sm font-bold text-[#082A6B]">Corrections &amp; Updates</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Windows, iOS, and Android menus shift with new updates. Let us know if a step needs
              updating and we will revise it promptly.
            </p>
          </div>
        </div>

        <div className="md:col-span-8">
          {submitted ? (
            <div className="rounded-xl border border-[#16A34A]/40 bg-[#F0FDF4] p-8 text-center">
              <CheckCircle2 className="mx-auto h-9 w-9 text-[#16A34A]" />
              <h2 className="mt-3 font-display text-2xl font-bold text-[#082A6B]">
                Thanks, {name}!
              </h2>
              <p className="mt-2 text-sm text-slate-700 max-w-md mx-auto">
                Your message was recorded in this preview. Before going live on your domain, link
                this form to your preferred email endpoint or form service.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-5 rounded-md bg-[#082A6B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B5FD9] cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-xl border border-[#DCE5F2] bg-white p-6 sm:p-8"
              noValidate
            >
              {error && (
                <p
                  role="alert"
                  className="rounded-md border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-800"
                >
                  {error}
                </p>
              )}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="block text-sm font-semibold text-[#082A6B] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-sm font-semibold text-[#082A6B] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="c-topic" className="block text-sm font-semibold text-[#082A6B] mb-1.5">
                  Topic
                </label>
                <select
                  id="c-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
                >
                  <option>Troubleshooting Question</option>
                  <option>Report an Outdated Step</option>
                  <option>Suggest a New Guide</option>
                  <option>Advertising / Privacy Inquiry</option>
                </select>
              </div>
              <div>
                <label htmlFor="c-msg" className="block text-sm font-semibold text-[#082A6B] mb-1.5">
                  Message
                </label>
                <textarea
                  id="c-msg"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe the error or feedback..."
                  className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-md bg-[#082A6B] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#0B5FD9] transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalShell title="Privacy Policy & Advertising Disclosure" updated="March 2026">
      <section>
        <h2>1. Information We Collect</h2>
        <p>
          TechTroubleshooting does not require visitor registration or collect sensitive personal
          passwords. Saved bookmarks, completed checklist steps, and display preferences are stored
          locally inside your browser’s <code>localStorage</code>.
        </p>
      </section>
      <section>
        <h2>2. Google AdSense &amp; Third-Party Cookies</h2>
        <p>
          Third-party vendors, including Google AdSense, may use cookies to serve ads based on a
          user’s prior visits to this website or other websites on the Internet.
        </p>
        <p>
          Google’s use of advertising cookies enables it and its partners to display relevant ads to
          visitors. Users may opt out of personalized advertising by visiting Google Ads Settings or
          aboutads.info at any time.
        </p>
      </section>
      <section>
        <h2>3. Consent &amp; Regional Privacy Rights</h2>
        <p>
          Visitors from the European Economic Area, United Kingdom, and California may adjust cookie
          preferences prior to personalized advertising and may contact us to request deletion of
          voluntarily submitted inquiry emails.
        </p>
      </section>
    </LegalShell>
  );
}

export function TermsPage() {
  return (
    <LegalShell title="Terms of Service" updated="March 2026">
      <section>
        <h2>1. Use of Content</h2>
        <p>
          All troubleshooting guides, checklists, tables, and command snippets on
          TechTroubleshooting are provided for educational and informational use.
        </p>
      </section>
      <section>
        <h2>2. Intellectual Property</h2>
        <p>
          Original written instructions, layout design, and site assets belong to
          TechTroubleshooting and may not be scraped or republished in full without permission.
        </p>
      </section>
      <section>
        <h2>3. External References</h2>
        <p>
          Software names such as Windows, Chrome, iOS, and Android belong to their respective
          owners. TechTroubleshooting is an independent help publication not affiliated with any
          hardware or OS vendor.
        </p>
      </section>
    </LegalShell>
  );
}

export function DisclaimerPage() {
  return (
    <LegalShell title="Technical Disclaimer" updated="March 2026">
      <section>
        <h2>Back Up Your Data First</h2>
        <p>
          Every troubleshooting guide is carefully reviewed for safety, yet computer hardware and
          software configurations vary widely. Always back up important files before resetting
          network configurations, clearing system folders, or updating firmware/drivers.
        </p>
      </section>
      <section>
        <h2>No Liability</h2>
        <p>
          TechTroubleshooting assumes no responsibility for accidental data loss, hardware damage,
          or warranty changes resulting from following technical guides. If you see physical smoke,
          swollen batteries, or repeated drive clicking, power off the device and consult a
          qualified local technician.
        </p>
      </section>
    </LegalShell>
  );
}

export function SitemapPage({ onNavigate, guides = [] }: InfoPageProps) {
  return (
    <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <p className="text-xs font-bold uppercase tracking-wider text-[#0B5FD9]">Complete Index</p>
      <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#082A6B]">
        HTML Sitemap
      </h1>
      <p className="mt-3 text-base text-slate-600">
        Direct links to all {guides.length} standalone troubleshooting pages, our Fix Finder tool,
        and site compliance pages.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-8">
          <h2 className="font-display text-xl font-bold text-[#082A6B] pb-2 border-b border-[#DCE5F2]">
            All Troubleshooting Guide Pages ({guides.length})
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            {guides.map((g, idx) => (
              <li key={g.id} className="flex gap-3 items-baseline">
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'guide', slug: g.slug })}
                    className="text-left font-semibold text-[#082A6B] hover:text-[#0B5FD9] hover:underline cursor-pointer"
                  >
                    {g.title}
                  </button>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {g.category} · {g.readTime}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4 space-y-8">
          <div>
            <h2 className="font-display text-xl font-bold text-[#082A6B] pb-2 border-b border-[#DCE5F2]">
              Tools &amp; Main Pages
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#082A6B]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'home' })}
                  className="hover:text-[#0B5FD9] hover:underline cursor-pointer"
                >
                  Home Page
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'guides' })}
                  className="hover:text-[#0B5FD9] hover:underline cursor-pointer"
                >
                  All Guides Library
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'finder' })}
                  className="hover:text-[#0B5FD9] hover:underline cursor-pointer"
                >
                  Interactive Fix Finder
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#082A6B] pb-2 border-b border-[#DCE5F2]">
              AdSense Trust Pages
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#082A6B]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="hover:text-[#0B5FD9] hover:underline cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="hover:text-[#0B5FD9] hover:underline cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'privacy' })}
                  className="hover:text-[#0B5FD9] hover:underline cursor-pointer"
                >
                  Privacy Policy &amp; Cookies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'terms' })}
                  className="hover:text-[#0B5FD9] hover:underline cursor-pointer"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'disclaimer' })}
                  className="hover:text-[#0B5FD9] hover:underline cursor-pointer"
                >
                  Technical Disclaimer
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function LegalShell({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-[780px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <p className="text-xs font-semibold text-[#0B5FD9]">Last updated {updated}</p>
      <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#082A6B]">
        {title}
      </h1>
      <div className="mt-8 space-y-8 text-[15.5px] leading-relaxed text-slate-700 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#082A6B] [&_h2]:mb-2.5 [&_p+p]:mt-3">
        {children}
      </div>
    </div>
  );
}
