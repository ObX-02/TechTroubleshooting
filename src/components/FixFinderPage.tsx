import { useState } from 'react';
import { ArrowRight, CheckCircle2, Laptop, Printer, Smartphone, Wifi } from 'lucide-react';
import { AdSlotSettings, Guide, PageRoute } from '../types/content';
import { SafeImage } from './SafeImage';
import { AdSlot } from './AdSlot';

interface FixFinderPageProps {
  guides: Guide[];
  onNavigate: (route: PageRoute) => void;
  adSlots: AdSlotSettings;
}

interface DeviceFlow {
  id: string;
  label: string;
  icon: typeof Laptop;
  symptoms: Array<{
    label: string;
    quickCheck: string;
    guideSlug: string;
  }>;
}

const FLOWS: DeviceFlow[] = [
  {
    id: 'windows',
    label: 'Windows PC / Laptop',
    icon: Laptop,
    symptoms: [
      {
        label: 'General errors, slow speed, or app freezes',
        quickCheck: 'Try Start → Power → Restart (not Shut down), then run sfc /scannow.',
        guideSlug: 'windows-troubleshooting-fix-errors-easily',
      },
      {
        label: 'Windows Update stuck or failing to install',
        quickCheck: 'Check that drive C: has at least 20 GB free and run the Update Troubleshooter.',
        guideSlug: 'windows-updates-fix-stuck-errors',
      },
      {
        label: 'Blue Screen Error (BSOD) restart loop',
        quickCheck: 'Note the stop code on screen and unplug recently added USB accessories.',
        guideSlug: 'blue-screen-errors-bsod-fix-guide',
      },
      {
        label: 'Battery draining quickly on charge',
        quickCheck: 'Lower screen brightness to 50% and switch Power mode to Best power efficiency.',
        guideSlug: 'laptop-battery-tips-longer-life',
      },
      {
        label: 'Loud fan noise, dust buildup, or hot keyboard',
        quickCheck: 'Power off and clear exhaust vents with upright compressed air bursts.',
        guideSlug: 'laptop-maintenance-cleaning-cooling-guide',
      },
    ],
  },
  {
    id: 'wifi',
    label: 'Wi-Fi & Router',
    icon: Wifi,
    symptoms: [
      {
        label: 'Taskbar shows "No Internet Connection" globe icon',
        quickCheck: 'Unplug modem and router for a full 30 seconds, then power modem on first.',
        guideSlug: 'wifi-internet-problems-no-connection-fix',
      },
      {
        label: 'Wi-Fi connects with full bars, yet nothing loads',
        quickCheck: 'Disable any active VPN and renew IP address or toggle Airplane Mode.',
        guideSlug: 'wifi-connected-no-internet-laptop-phone',
      },
      {
        label: 'Weak signal or slow speeds in bedrooms',
        quickCheck: 'Elevate your router away from concrete walls and test 2.4 GHz vs. 5 GHz.',
        guideSlug: 'improve-weak-wifi-signal-router-speed',
      },
    ],
  },
  {
    id: 'mobile',
    label: 'iPhone & Android',
    icon: Smartphone,
    symptoms: [
      {
        label: 'iPhone update stuck, warm battery, or Wi-Fi drops',
        quickCheck: 'Perform a quick Volume Up → Volume Down → hold Side button force restart.',
        guideSlug: 'iphone-ios-fixes-update-battery-wifi',
      },
      {
        label: 'Android apps keep crashing or storage is full',
        quickCheck: 'Open Settings → Apps → Storage & cache and tap Clear cache first.',
        guideSlug: 'android-troubleshooting-crashes-network-battery',
      },
    ],
  },
  {
    id: 'peripherals',
    label: 'Browsers & Printers',
    icon: Printer,
    symptoms: [
      {
        label: 'Chrome / Edge / Firefox shows ERR_CONNECTION_REFUSED',
        quickCheck: 'Test the website in an Incognito/Private window to rule out cache/extensions.',
        guideSlug: 'browser-problems-chrome-edge-firefox-safari',
      },
      {
        label: 'Printer offline, paper jam, or faded print lines',
        quickCheck: 'Confirm printer and PC share the same Wi-Fi, then restart Print Spooler.',
        guideSlug: 'printer-issues-paper-jam-not-connected',
      },
    ],
  },
];

export function FixFinderPage({ guides, onNavigate, adSlots }: FixFinderPageProps) {
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>(FLOWS[0].id);
  const [selectedSymptomIdx, setSelectedSymptomIdx] = useState<number>(0);

  const activeDevice = FLOWS.find((d) => d.id === selectedDeviceId) ?? FLOWS[0];
  const activeSymptom = activeDevice.symptoms[selectedSymptomIdx] ?? activeDevice.symptoms[0];
  const matchedGuide = guides.find((g) => g.slug === activeSymptom.guideSlug) ?? guides[0];

  return (
    <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0B5FD9]">
          Interactive Troubleshooter
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#082A6B]">
          Quick Fix Finder
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          Select your device and choose the symptom that matches your screen to get an instant
          first check and jump directly to the full guide page.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Step 1 & Step 2 */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <h2 className="font-display text-base font-bold text-[#082A6B] mb-3">
              1. Choose your device
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {FLOWS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setSelectedDeviceId(id);
                    setSelectedSymptomIdx(0);
                  }}
                  className={`flex items-center gap-3 rounded-lg border p-4 text-left text-sm font-bold transition-colors cursor-pointer ${
                    selectedDeviceId === id
                      ? 'border-[#082A6B] bg-[#082A6B] text-white'
                      : 'border-[#DCE5F2] bg-[#F4F7FC] text-[#082A6B] hover:border-[#0B5FD9]'
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 shrink-0 ${
                      selectedDeviceId === id ? 'text-[#FACC15]' : 'text-[#0B5FD9]'
                    }`}
                  />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-base font-bold text-[#082A6B] mb-3">
              2. Pick the problem you see
            </h2>
            <div className="space-y-2.5">
              {activeDevice.symptoms.map((symptom, idx) => (
                <button
                  key={symptom.label}
                  type="button"
                  onClick={() => setSelectedSymptomIdx(idx)}
                  className={`w-full flex items-start gap-3 rounded-lg border p-4 text-left text-sm font-medium transition-colors cursor-pointer ${
                    selectedSymptomIdx === idx
                      ? 'border-[#0B5FD9] bg-[#EAF2FF] text-[#082A6B]'
                      : 'border-[#DCE5F2] bg-white text-slate-700 hover:bg-[#F4F7FC]'
                  }`}
                >
                  <CheckCircle2
                    className={`h-4 w-4 mt-0.5 shrink-0 ${
                      selectedSymptomIdx === idx ? 'text-[#16A34A]' : 'text-slate-300'
                    }`}
                  />
                  <span>{symptom.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Step 3: Instant Matched Solution */}
        <div className="lg:col-span-5 space-y-6">
          {matchedGuide && (
            <div className="overflow-hidden rounded-xl border-2 border-[#082A6B] bg-white shadow-md">
              <div className="bg-[#082A6B] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#FACC15]">
                Recommended Guide
              </div>
              <div className="aspect-video w-full overflow-hidden bg-[#F4F7FC]">
                <SafeImage
                  src={matchedGuide.imageUrl}
                  alt={matchedGuide.imageAlt}
                  fallbackTitle={matchedGuide.shortTitle}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="rounded-lg bg-[#F0FDF4] border border-[#16A34A]/30 p-3.5 text-sm text-[#14532D]">
                  <p className="font-bold text-xs uppercase tracking-wide text-[#16A34A]">
                    Fastest First Check
                  </p>
                  <p className="mt-1">{activeSymptom.quickCheck}</p>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#082A6B] leading-snug">
                  {matchedGuide.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {matchedGuide.excerpt}
                </p>

                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'guide', slug: matchedGuide.slug })}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#FACC15] px-4 py-3 text-sm font-bold text-[#082A6B] hover:bg-[#fde047] transition-colors cursor-pointer"
                >
                  Open Full Fix Guide
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          <AdSlot
            format="rectangle"
            visible={adSlots.masterEnabled && adSlots.rectangle}
          />
        </div>
      </div>
    </div>
  );
}
