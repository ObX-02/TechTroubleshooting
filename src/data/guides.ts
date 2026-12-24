import { Author, Guide, GuideCategory } from '../types/content';

export const GUIDE_CATEGORIES: Array<GuideCategory | 'All'> = [
  'All',
  'Windows & PC',
  'Wi-Fi & Network',
  'Mobile Devices',
  'Hardware & Browsers',
];

export const AUTHORS: Record<string, Author> = {
  'tariq-mahmood': {
    id: 'tariq-mahmood',
    name: 'Tariq Mahmood',
    role: 'Lead Systems Editor',
    credentials: 'CompTIA A+ & Network+ Specialist',
    bio: 'Tariq tests and writes clear step-by-step repair guides for Windows laptops, home routers, and office printers so everyday users can fix common errors safely without guesswork.',
  },
  'sara-chen': {
    id: 'sara-chen',
    name: 'Sara Chen',
    role: 'Mobile & Browser Support Writer',
    credentials: 'Consumer Tech Analyst',
    bio: 'Sara covers iOS, Android, web browsers, and laptop battery health, turning confusing error screens into calm checklists anyone can follow in under ten minutes.',
  },
};

export const GUIDES: Guide[] = [
  {
    id: 'g-01',
    slug: 'windows-troubleshooting-fix-errors-easily',
    title: 'Windows Troubleshooting: Fix Common Errors & Slow Performance Easily',
    shortTitle: 'Windows Troubleshooting',
    excerpt:
      'Step-by-step solutions to repair corrupted system files, stop random freezes, run built-in troubleshooters, and restore smooth Windows 11 and 10 performance.',
    seoDescription:
      'Complete Windows troubleshooting guide to fix errors, repair corrupted files with SFC and DISM, disable heavy startup apps, and speed up your PC safely.',
    category: 'Windows & PC',
    difficulty: 'Beginner',
    appliesTo: 'Windows 11 / Windows 10',
    publishedDate: 'March 20, 2026',
    updatedDate: 'March 24, 2026',
    readTime: '9 min read',
    authorId: 'tariq-mahmood',
    imageUrl: '/assets/aistudio/image_a1b5375e.png',
    imageAlt: 'Windows Troubleshooting guide showing laptop with repair tools and tip checklist',
    featured: true,
    quickSymptoms: [
      'PC feels sluggish after boot',
      'Apps freeze or crash unexpectedly',
      'Built-in Settings tools fail to open',
    ],
    introParagraphs: [
      'Most Windows glitches—sudden slowdowns, missing taskbar icons, crashing programs, or recurring pop-up errors—stem from just a handful of causes: corrupted system files, outdated drivers, full temporary folders, or too many programs launching at startup.',
      'Before resetting your PC or paying for a repair shop visit, work calmly through the verified diagnostic order below. Start with a full restart, inspect startup load, and use Windows’ built-in SFC and DISM repair utilities to restore damaged system components without touching your personal files.',
    ],
    beforeYouStart: [
      'Save any open documents or browser tabs before restarting.',
      'Confirm you are signed into an Administrator account for command fixes.',
      'Keep at least 15 GB of free storage space on your primary C: drive.',
    ],
    steps: [
      {
        title: 'Perform a True Restart (Not Fast Startup Shutdown)',
        summary: 'Clear stuck background services and temporary kernel memory.',
        details:
          'Modern Windows uses Fast Startup when you click Shut down, which saves parts of the session back to disk. Click Start → Power → Restart instead. A true restart flushes stalled services and often resolves audio, taskbar, and freezing issues immediately.',
      },
      {
        title: 'Run the Built-in System File Checker (SFC)',
        summary: 'Automatically detect and repair damaged Windows system files.',
        details:
          'Open Start, type cmd, right-click Command Prompt, and select Run as administrator. Run the scan below and wait until verification reaches 100% before closing the window.',
        command: 'sfc /scannow',
        commandNote: 'Takes 5–12 minutes. Do not close Command Prompt while scanning.',
      },
      {
        title: 'Repair the Windows System Image With DISM',
        summary: 'Restore healthy core files if SFC reports unfixable errors.',
        details:
          'If SFC cannot repair a corrupted component, the local component store itself may need refreshing from Windows Update. Run DISM in an Administrator Command Prompt, then restart and re-run sfc /scannow.',
        command: 'DISM /Online /Cleanup-Image /RestoreHealth',
        commandNote: 'Requires an active internet connection.',
      },
      {
        title: 'Trim Heavy Startup Programs in Task Manager',
        summary: 'Cut boot time and free up RAM for apps you actually use.',
        details:
          'Press Ctrl + Shift + Esc to open Task Manager, open the Startup apps tab, and look for items labeled "High" under Startup impact. Disable unnecessary launchers (chat apps, media updaters, cloud helpers) while keeping antivirus and touchpad drivers enabled.',
      },
      {
        title: 'Install Pending Drivers and Clean Temporary Files',
        summary: 'Keep display, chipset, and network hardware synced with the OS.',
        details:
          'Go to Settings → System → Storage → Temporary files to safely clear old update leftovers and thumbnails. Then open Settings → Windows Update → Advanced options → Optional updates to install recommended driver patches.',
      },
    ],
    errorTable: {
      caption: 'Quick Reference — Common Windows Symptoms and First Check',
      headers: ['Symptom', 'Likely Cause', 'Recommended First Step'],
      rows: [
        ['High disk usage (100%)', 'Search indexing or pending update', 'Wait 10 min, restart, check Task Manager'],
        ['Missing DLL popup error', 'Corrupt runtime or app file', 'Run sfc /scannow, reinstall affected app'],
        ['Frozen taskbar or Start menu', 'Windows Explorer hang', 'Task Manager → Restart Windows Explorer'],
        ['Very slow boot time', 'Startup bloat or low SSD space', 'Disable high-impact startup apps'],
      ],
    },
    preventionTips: [
      'Restart your computer once or twice a week instead of only closing the lid.',
      'Keep at least 15–20% of your SSD free so Windows can manage virtual memory cleanly.',
      'Create a System Restore Point before installing major graphics drivers or unfamiliar utilities.',
    ],
    faqs: [
      {
        question: 'Will sfc /scannow delete my photos or personal files?',
        answer:
          'No. System File Checker only inspects and replaces protected Windows system files. Your documents, photos, browser bookmarks, and installed apps stay untouched.',
      },
      {
        question: 'Is a third-party "PC Cleaner" app necessary?',
        answer:
          'Usually no. Built-in tools like Storage Sense, Task Manager, SFC, and DISM cover virtually every safe cleanup task without risking unwanted pop-ups or registry damage.',
      },
    ],
  },
  {
    id: 'g-02',
    slug: 'wifi-internet-problems-no-connection-fix',
    title: 'Wi-Fi & Internet Problems: Fix "No Internet Connection" on Windows',
    shortTitle: 'Wi-Fi No Internet Fix',
    excerpt:
      'Step-by-step troubleshooting to resolve the globe icon error, power-cycle your router correctly, flush stale DNS caches, and get back online quickly.',
    seoDescription:
      'Fix Windows No Internet Connection errors quickly. Learn proper router power cycling, DNS flushing, Winsock reset, and network adapter troubleshooting.',
    category: 'Wi-Fi & Network',
    difficulty: 'Beginner',
    appliesTo: 'Windows 11 / Windows 10 & Home Routers',
    publishedDate: 'March 18, 2026',
    updatedDate: 'March 23, 2026',
    readTime: '8 min read',
    authorId: 'tariq-mahmood',
    imageUrl: '/assets/aistudio/image_49522047.png',
    imageAlt: 'Laptop showing No Internet Connection icon next to Wi-Fi router with troubleshooting tips',
    featured: true,
    quickSymptoms: [
      'Taskbar shows a crossed-out globe icon',
      'Web pages refuse to load on Wi-Fi',
      'Other devices work while one PC stays offline',
    ],
    introParagraphs: [
      'When your Windows taskbar switches from Wi-Fi bars to a crossed-out globe saying "No Internet Connection", the break could sit in three different places: your laptop’s network stack, your home router, or your internet provider’s external line.',
      'Checking one layer at a time avoids wasting an hour changing random settings. Start by testing a phone on the same Wi-Fi network, power-cycle the router properly, and then reset Windows’ DNS and TCP/IP socket table if only your computer is affected.',
    ],
    beforeYouStart: [
      'Confirm Airplane Mode is turned OFF in Windows Quick Settings.',
      'Check whether a smartphone on the exact same Wi-Fi can open websites.',
      'Keep your Wi-Fi password handy in case you forget and rejoin the network.',
    ],
    steps: [
      {
        title: 'Run a Proper 30-Second Router Power Cycle',
        summary: 'Clear frozen modem sessions and renew your ISP connection cleanly.',
        details:
          'Unplug the power cable from both your modem and Wi-Fi router (do not just tap the power button). Wait a full 30 seconds so capacitors drain completely. Plug the modem in first, wait until its internet light stays solid, then reconnect the router.',
      },
      {
        title: 'Forget and Reconnect to Your Wi-Fi Network',
        summary: 'Refresh saved security keys and DHCP address leases.',
        details:
          'Open Settings → Network & internet → Wi-Fi → Manage known networks. Click Forget next to your home network name, restart Wi-Fi, select your network again, and re-enter the password carefully.',
      },
      {
        title: 'Flush DNS Cache and Reset Network Sockets',
        summary: 'Fix corrupted local routing tables preventing sites from loading.',
        details:
          'Open Command Prompt as administrator and enter the commands below one by one, pressing Enter after each. Restart your PC afterward to apply the fresh stack.',
        command: 'ipconfig /flushdns && netsh winsock reset',
        commandNote: 'Safe on all Windows PCs. Does not erase saved passwords.',
      },
      {
        title: 'Check Your Wireless Adapter in Device Manager',
        summary: 'Ensure the Wi-Fi hardware is enabled and running normally.',
        details:
          'Press Win + X and select Device Manager. Expand Network adapters, right-click your Wireless/Wi-Fi adapter, choose Disable device, wait five seconds, then right-click and choose Enable device.',
      },
      {
        title: 'Switch Briefly to Public DNS (Cloudflare or Google)',
        summary: 'Rule out slow or unreachable ISP DNS servers.',
        details:
          'If your router connects fine but domain names fail to resolve, edit your Wi-Fi IPv4 DNS settings to Manual using Preferred DNS 1.1.1.1 and Alternate DNS 8.8.8.8, then retest your browser.',
      },
    ],
    preventionTips: [
      'Avoid piling heavy objects or metal trays around your router vents to prevent overheating drops.',
      'Enable automatic router firmware checks once a month through your router’s admin app.',
      'Label your ethernet cables if you use a separate modem and router.',
    ],
    faqs: [
      {
        question: 'Why does my phone work on Wi-Fi while my laptop says No Internet?',
        answer:
          'That confirms your router and internet provider are online. Focus directly on your laptop: forget the network, flush DNS, toggle Airplane Mode, or restart your wireless adapter.',
      },
      {
        question: 'What if the router’s red LOS or globe light keeps blinking?',
        answer:
          'A steady red optical/LOS light usually indicates a physical fiber cut or ISP outage outside your home. Restart once, then contact your internet service provider.',
      },
    ],
  },
  {
    id: 'g-03',
    slug: 'browser-problems-chrome-edge-firefox-safari',
    title: 'Browser Problems: Fix Chrome, Edge, Firefox & Safari Loading Errors',
    shortTitle: 'Browser Problems',
    excerpt:
      'Resolve "This page isn’t working", ERR_CONNECTION_REFUSED, infinite loading spinners, heavy RAM usage, and misbehaving browser extensions.',
    seoDescription:
      'Solve Chrome, Edge, Firefox, and Safari errors fast. Fix ERR_CONNECTION_REFUSED, clear corrupted cache and cookies, disable faulty extensions, and boost speed.',
    category: 'Hardware & Browsers',
    difficulty: 'Beginner',
    appliesTo: 'Chrome, Edge, Firefox & Safari',
    publishedDate: 'March 16, 2026',
    updatedDate: 'March 22, 2026',
    readTime: '7 min read',
    authorId: 'sara-chen',
    imageUrl: '/assets/aistudio/image_9dd49858.png',
    imageAlt: 'Laptop showing Chrome, Edge, Firefox, and Safari icons with This page isn’t working error',
    featured: true,
    quickSymptoms: [
      'ERR_CONNECTION_REFUSED or ERR_TIMED_OUT',
      'Sites stuck loading or showing blank white pages',
      'Browser freezes when multiple tabs are open',
    ],
    introParagraphs: [
      'When a website displays "This page isn’t working" or refuses to load even though other apps have internet access, stale cached files, expired cookies, or a conflicting extension are usually to blame.',
      'Follow this fast five-step checklist across Chrome, Microsoft Edge, Firefox, and Safari to diagnose whether the issue belongs to the website itself, a browser plugin, or your stored site data.',
    ],
    beforeYouStart: [
      'Test the same website in an Incognito / Private window first.',
      'Make sure your device date and time are set to Automatic (wrong clocks break HTTPS sites).',
    ],
    steps: [
      {
        title: 'Test the Page Inside an Incognito / Private Window',
        summary: 'Instantly rule out bad cookies and most extensions.',
        details:
          'Open a Private window (Ctrl + Shift + N in Chrome/Edge, Ctrl + Shift + P in Firefox). If the website loads cleanly inside Private mode, the problem is caused by cached data or an extension in your regular profile.',
      },
      {
        title: 'Clear Cached Images and Corrupted Site Cookies',
        summary: 'Remove outdated scripts causing layout breaks and login loops.',
        details:
          'Press Ctrl + Shift + Delete, pick "Last 24 hours" or "Last 7 days", check Cached images and files (and Cookies if only logins fail), then click Clear data and reload the page with Ctrl + F5.',
      },
      {
        title: 'Disable Problematic Browser Extensions',
        summary: 'Identify ad blockers, proxy tools, or PDF plugins blocking pages.',
        details:
          'Open your Extensions page, temporarily pause recently added or VPN/proxy extensions, and refresh the affected site. Keep only trustworthy extensions you actively use to save memory and speed up browsing.',
      },
      {
        title: 'Check Proxy Settings & Update Your Browser',
        summary: 'Remove leftover proxy rules and patch security bugs.',
        details:
          'Open your browser’s About page to install the latest release. If every website shows ERR_CONNECTION_REFUSED, open system Network Proxy settings and ensure no manual proxy server is unexpectedly switched on.',
      },
      {
        title: 'Enable Memory Saver / Sleeping Tabs',
        summary: 'Stop dozens of background tabs from slowing your whole computer.',
        details:
          'Turn on Memory Saver in Chrome Settings → Performance or Sleeping Tabs in Edge Settings → System and performance. Inactive tabs pause automatically without losing your place.',
      },
    ],
    errorTable: {
      caption: 'Common Browser Error Messages Decoded',
      headers: ['Error Code', 'What It Means', 'Fastest Fix'],
      rows: [
        ['ERR_CONNECTION_REFUSED', 'Server rejected connection or local firewall/proxy blocked it', 'Check URL typo, disable VPN/proxy, test site elsewhere'],
        ['ERR_NAME_NOT_RESOLVED', 'Browser cannot look up the website IP', 'Flush DNS cache and check Wi-Fi connection'],
        ['ERR_SSL_PROTOCOL_ERROR', 'Secure HTTPS handshake failed', 'Sync device clock automatically and clear SSL state'],
        ['HTTP 502 / 503', 'The website’s own server is temporarily overloaded', 'Wait a few minutes and refresh'],
      ],
    },
    preventionTips: [
      'Audit and remove unused browser extensions every few months.',
      'Close unused video or streaming tabs when working on older laptops.',
      'Enable automatic browser updates so security certificates remain valid.',
    ],
    faqs: [
      {
        question: 'Will clearing cache delete my saved passwords?',
        answer:
          'No. Clearing cached images and files does not remove saved passwords or bookmarks. Just make sure the "Passwords" checkbox stays unchecked.',
      },
    ],
  },
  {
    id: 'g-04',
    slug: 'laptop-battery-tips-longer-life',
    title: 'Laptop Battery Tips: Fix Fast Drain & Extend Overall Battery Lifespan',
    shortTitle: 'Laptop Battery Tips',
    excerpt:
      'Practical power settings, charging habits, thermal tips, and quick checks to squeeze hours more runtime out of every charge while protecting battery health.',
    seoDescription:
      'Extend your laptop battery life with practical Windows power settings, smart charging habits, heat control, and battery health report checks.',
    category: 'Hardware & Browsers',
    difficulty: 'Beginner',
    appliesTo: 'Windows Laptops, MacBooks & Ultrabooks',
    publishedDate: 'March 14, 2026',
    updatedDate: 'March 21, 2026',
    readTime: '7 min read',
    authorId: 'sara-chen',
    imageUrl: '/assets/aistudio/image_95c72606.png',
    imageAlt: 'Laptop displaying 100% charged battery icon with optimization tips checklist',
    featured: true,
    quickSymptoms: [
      'Battery drops rapidly even during light browsing',
      'Laptop feels warm on the underside while charging',
      'Battery percentage jumps unpredictably',
    ],
    introParagraphs: [
      'Lithium-ion laptop batteries naturally lose capacity over years of charge cycles, yet sudden fast drain or sluggish runtime is often caused by bright displays, hidden background apps, or excessive heat trapping.',
      'By tuning four built-in settings and avoiding common charging mistakes, you can noticeably extend daily screen-on time and slow long-term chemical wear.',
    ],
    beforeYouStart: [
      'Check Settings → System → Power & battery to see which apps used the most energy over the last 24 hours.',
      'Place your laptop on a hard, flat desk rather than a bed or cushion while charging.',
    ],
    steps: [
      {
        title: 'Switch Power Mode to Best Power Efficiency on Battery',
        summary: 'Stop CPUs from boosting unnecessarily for simple reading tasks.',
        details:
          'Click the battery icon in the taskbar (or Settings → Power & battery) and pick "Best power efficiency" when unplugged. Dim screen brightness to 40–60%—your display is almost always the single largest power draw.',
      },
      {
        title: 'Generate a Real Windows Battery Health Report',
        summary: 'Compare Design Capacity vs. current Full Charge Capacity.',
        details:
          'Open Command Prompt and run the command below to save a detailed HTML health report inside your user folder. Open it in any browser to see cycle count and wear percentage.',
        command: 'powercfg /batteryreport',
        commandNote: 'Saves battery-report.html to your user profile directory.',
      },
      {
        title: 'Avoid Heat Buildup and Extreme 0% Discharges',
        summary: 'Heat accelerates lithium-ion aging faster than normal use.',
        details:
          'Never block bottom cooling vents on blankets or pillows while gaming or rendering. Try to plug in around 20% rather than draining completely to 0% every day. Many modern laptops also include an 80% battery charge limit toggle in manufacturer settings if kept plugged in on a desk.',
      },
      {
        title: 'Disable Unused Radios and Keyboard Backlight Timers',
        summary: 'Save steady background milliwatts all afternoon.',
        details:
          'Turn off Bluetooth when no headphones or wireless mouse are paired, set keyboard backlighting to dim after 30 seconds, and close heavy camera/meeting tabs once calls end.',
      },
    ],
    preventionTips: [
      'Use your original wattage-matched charger or a certified USB-C PD adapter.',
      'Store an unused laptop around 50% charge in a cool room rather than 0% or 100%.',
    ],
    faqs: [
      {
        question: 'Does leaving my laptop plugged in at 100% ruin the battery?',
        answer:
          'Modern laptops automatically stop charging current once full, so short plugged-in work is fine. However, constant heat plus staying at 100% for months accelerates wear—use an 80% charge cap if your brand provides one.',
      },
    ],
  },
  {
    id: 'g-05',
    slug: 'windows-updates-fix-stuck-errors',
    title: 'Windows Updates: Fix Stuck Downloads, Failed Installs & Keep Your PC Safe',
    shortTitle: 'Windows Updates',
    excerpt:
      'Fix Windows Update stuck at 0% or 99%, clear corrupted download folders, run the Update Troubleshooter, and install security patches cleanly.',
    seoDescription:
      'Fix stuck or failing Windows 11 and Windows 10 updates step by step. Clear SoftwareDistribution cache, resolve error codes, and keep your PC secure.',
    category: 'Windows & PC',
    difficulty: 'Intermediate',
    appliesTo: 'Windows 11 / Windows 10',
    publishedDate: 'March 12, 2026',
    updatedDate: 'March 20, 2026',
    readTime: '8 min read',
    authorId: 'tariq-mahmood',
    imageUrl: '/assets/aistudio/image_ad7411aa.png',
    imageAlt: 'Laptop showing Windows Update installing progress bar with security shield icon',
    featured: true,
    quickSymptoms: [
      'Update stuck downloading at 0%, 45%, or 99%',
      'Install fails with generic 0x80070002 or 0x800f081f code',
      'Update loops and rolls back after restarting',
    ],
    introParagraphs: [
      'Security updates protect your PC against newly discovered vulnerabilities, patch driver crashes, and keep browsers running reliably. When an update gets stuck halfway through, it is usually caused by insufficient free disk space, a stalled update service, or a damaged temporary download package.',
      'Give an active update at least 30 minutes before assuming it is frozen. If progress truly stops moving, follow the safe reset sequence below.',
    ],
    beforeYouStart: [
      'Plug laptops into AC power so the battery cannot die mid-install.',
      'Unplug unnecessary USB drives, printers, or secondary hubs during major updates.',
      'Verify at least 20 GB of free space on drive C:.',
    ],
    steps: [
      {
        title: 'Run the Built-in Windows Update Troubleshooter',
        summary: 'Let Windows automatically restart hung update services.',
        details:
          'Open Settings → System → Troubleshoot → Other troubleshooters. Locate Windows Update and click Run. Apply any recommended repairs, then restart your PC and check for updates again.',
      },
      {
        title: 'Clear the Stuck SoftwareDistribution Download Cache',
        summary: 'Remove half-downloaded or corrupted update packages safely.',
        details:
          'Open Command Prompt as administrator and stop the update service before clearing its temporary folder. Run the two lines below, then delete the contents of C:\\Windows\\SoftwareDistribution\\Download and restart the service.',
        command: 'net stop wuauserv && net stop bits',
        commandNote: 'After clearing the folder, run: net start bits && net start wuauserv',
      },
      {
        title: 'Check Disk Space and Temporarily Pause Third-Party Antivirus',
        summary: 'Ensure installers have room to unpack system files.',
        details:
          'Delete old downloads from your Downloads folder and run Storage Sense. If you rely on a third-party antivirus suite, pause real-time scanning strictly for the install window (Windows Defender works smoothly with updates automatically).',
      },
      {
        title: 'Download the Update Manually From Microsoft Update Catalog',
        summary: 'Bypass flaky background download throttling.',
        details:
          'Copy the KB number shown beside the failed update (for example, KB5035853), search that exact KB code on the official Microsoft Update Catalog, download the matching x64 standalone installer, and double-click to install cleanly.',
      },
    ],
    preventionTips: [
      'Set your Active Hours inside Windows Update settings so reboots never interrupt work.',
      'Check for updates once a week rather than deferring dozens of patches for months.',
    ],
    faqs: [
      {
        question: 'Is it safe to hold the power button if an update screen looks stuck?',
        answer:
          'Only as a last resort. Wait at least 45–60 minutes if you see the spinning circle—many major builds verify files quietly in the background without updating the percentage quickly.',
      },
    ],
  },
  {
    id: 'g-06',
    slug: 'printer-issues-paper-jam-not-connected',
    title: 'Printer Issues: Fix "Printer Not Connected", Paper Jams & Faded Ink Fast',
    shortTitle: 'Printer Issues',
    excerpt:
      'Quick, clear solutions to get HP, Epson, Canon, and Brother printers back online, clear stubborn paper jams safely, restart the Print Spooler, and sharpen print quality.',
    seoDescription:
      'Fix common printer problems easily: printer offline or not connected, paper jams, stuck print queues, low ink warnings, and streaky print quality.',
    category: 'Hardware & Browsers',
    difficulty: 'Beginner',
    appliesTo: 'HP, Canon, Epson & Brother Printers',
    publishedDate: 'March 10, 2026',
    updatedDate: 'March 19, 2026',
    readTime: '7 min read',
    authorId: 'tariq-mahmood',
    imageUrl: '/assets/aistudio/image_af9744d9.png',
    imageAlt: 'All-in-one printer with ink bottles and troubleshooting badges for paper jam and connection',
    featured: true,
    quickSymptoms: [
      'Printer status stuck on "Offline" or "Not Connected"',
      'Documents sit frozen in the Print Queue',
      'Paper jam alert or blurry, streaked ink lines',
    ],
    introParagraphs: [
      'Printers seem to stall right when you need a single boarding pass or form printed. Fortunately, almost every printer hiccup fits into three predictable buckets: lost Wi-Fi handshake, a jammed print spooler queue, or physical roller dust and dried nozzles.',
    ],
    beforeYouStart: [
      'Confirm your PC and wireless printer are connected to the EXACT same Wi-Fi band/name.',
      'Power off and unplug the printer before reaching inside for jammed paper.',
    ],
    steps: [
      {
        title: 'Restart the Windows Print Spooler Service',
        summary: 'Flush frozen print jobs blocking everything behind them.',
        details:
          'Press Win + R, type services.msc, and press Enter. Scroll to Print Spooler, right-click it, and select Restart. Alternatively, open an Administrator Command Prompt and run the command below to restart instantly.',
        command: 'net stop spooler && net start spooler',
        commandNote: 'Clears stuck service state immediately.',
      },
      {
        title: 'Clear a Paper Jam Without Tearing Rollers',
        summary: 'Remove jammed sheets smoothly in the direction of paper flow.',
        details:
          'Unplug the printer, open the rear access panel and input tray, and gently pull jammed paper straight out with both hands so torn corners do not stay inside. Use a phone flashlight to inspect tiny scraps near the pickup roller.',
      },
      {
        title: 'Reconnect Wireless Printers Cleanly',
        summary: 'Fix IP address changes after a router restart.',
        details:
          'Run a quick Wireless Status sheet directly from the printer screen to confirm its signal. On Windows, remove the stale duplicate entry under Settings → Bluetooth & devices → Printers & scanners, then click Add device to re-pair freshly.',
      },
      {
        title: 'Run a Printhead Cleaning & Nozzle Check',
        summary: 'Restore crisp text and fix horizontal white stripes.',
        details:
          'When colors look faded despite ink remaining inside the tank or cartridge, run one Nozzle Check followed by a single Printhead Cleaning cycle from your printer’s Maintenance menu. Avoid running more than two cleanings back-to-back to conserve ink.',
      },
    ],
    preventionTips: [
      'Print one small color test page every two weeks so inkjet nozzles never dry out.',
      'Fan a fresh stack of paper briefly before loading to reduce double-feeds and jams.',
    ],
    faqs: [
      {
        question: 'Why does my printer keep going offline every time my router reboots?',
        answer:
          'Routers sometimes assign the printer a brand-new IP address after rebooting. Assigning a static IP reservation in your router settings keeps the connection locked permanently.',
      },
    ],
  },
  {
    id: 'g-07',
    slug: 'iphone-ios-fixes-update-battery-wifi',
    title: 'iPhone & iOS Fixes: Solve Update Glitches, Battery Drain & Wi-Fi Drops',
    shortTitle: 'iPhone & iOS Fixes',
    excerpt:
      'Clean troubleshooting steps to unstick iOS updates, stop crashing apps, improve all-day iPhone battery life, and fix stubborn Wi-Fi or Bluetooth pairings.',
    seoDescription:
      'Easy iPhone and iOS troubleshooting guide covering stuck updates, crashing apps, battery drain settings, and Wi-Fi or Bluetooth connection fixes.',
    category: 'Mobile Devices',
    difficulty: 'Beginner',
    appliesTo: 'iPhone (iOS 17 / iOS 18 / iOS 19)',
    publishedDate: 'March 08, 2026',
    updatedDate: 'March 18, 2026',
    readTime: '7 min read',
    authorId: 'sara-chen',
    imageUrl: '/assets/aistudio/image_cd72a89e.png',
    imageAlt: 'Hand holding modern iPhone with iOS settings icons and easy solutions checklist',
    quickSymptoms: [
      'iPhone battery drains quickly after an iOS update',
      'Apps close immediately after opening',
      'Wi-Fi or Bluetooth headphones keep disconnecting',
    ],
    introParagraphs: [
      'iPhones are generally reliable, yet a major iOS update, full storage, or background app sync bug can quickly cause sluggish scrolling, warm batteries, or dropped Wi-Fi connections. Work through these safe Apple-recommended resets before erasing any data.',
    ],
    beforeYouStart: [
      'Keep at least 5–8 GB of free storage inside Settings → General → iPhone Storage.',
      'Ensure you have a recent iCloud or computer backup before attempting major updates.',
    ],
    steps: [
      {
        title: 'Force Restart Your iPhone',
        summary: 'Clear temporary system glitches without losing data.',
        details:
          'Press and quickly release Volume Up, press and quickly release Volume Down, then press and hold the Side button until the Apple logo appears. Release once the logo shows up.',
      },
      {
        title: 'Fix Rapid Post-Update Battery Drain',
        summary: 'Spot heavy background apps and enable smart charging limits.',
        details:
          'After an iOS update, Spotlight indexing runs for 24–48 hours and briefly uses extra energy. Check Settings → Battery to spot any single misbehaving app, turn off Background App Refresh for non-essential apps, and keep Optimized Battery Charging enabled.',
      },
      {
        title: 'Reset Network Settings for Stubborn Wi-Fi & Bluetooth',
        summary: 'Rebuild wireless configs without touching photos or apps.',
        details:
          'Go to Settings → General → Transfer or Reset iPhone → Reset → Reset Network Settings. Note that you will need to re-enter saved Wi-Fi passwords afterward.',
      },
      {
        title: 'Reinstall Crashing Apps via Offload App',
        summary: 'Repair broken app binaries while keeping your saved documents.',
        details:
          'Open Settings → General → iPhone Storage, pick the crashing app, tap Offload App, wait a moment, then tap Reinstall App.',
      },
    ],
    preventionTips: [
      'Avoid charging inside direct sunlight or thick insulated cases when fast charging.',
      'Update apps weekly from the App Store so older APIs stay compatible with new iOS releases.',
    ],
    faqs: [
      {
        question: 'Does Reset Network Settings erase my photos or messages?',
        answer:
          'No. It only clears saved Wi-Fi passwords, Bluetooth pairings, and cellular network preferences.',
      },
    ],
  },
  {
    id: 'g-08',
    slug: 'android-troubleshooting-crashes-network-battery',
    title: 'Android Troubleshooting: Fix App Crashes, Storage Full & Network Issues',
    shortTitle: 'Android Troubleshooting',
    excerpt:
      'Step-by-step fixes for freezing Android apps, "Storage Space Running Out" warnings, weak mobile data signals, and rapid overnight battery drain.',
    seoDescription:
      'Fix common Android problems easily: stop app crashes, clear cached storage safely, solve Wi-Fi and mobile data drops, and improve battery life.',
    category: 'Mobile Devices',
    difficulty: 'Beginner',
    appliesTo: 'Samsung, Pixel, Xiaomi & Android Devices',
    publishedDate: 'March 05, 2026',
    updatedDate: 'March 17, 2026',
    readTime: '8 min read',
    authorId: 'sara-chen',
    imageUrl: '/assets/aistudio/image_ed53dfa6.png',
    imageAlt: 'Android smartphone next to friendly green Android mascot holding wrench with step-by-step tips',
    quickSymptoms: [
      'Apps show "keeps stopping" pop-ups',
      'Storage nearly full despite few photos',
      'Weak Wi-Fi or slow 4G/5G connectivity',
    ],
    introParagraphs: [
      'Whether you use a Samsung Galaxy, Google Pixel, or another Android handset, sluggishness and app crashes usually trace back to overgrown app caches, outdated Android System WebView components, or restricted storage headroom.',
    ],
    beforeYouStart: [
      'Update Google Play Store apps—especially Android System WebView—before clearing app data.',
      'Back up important WhatsApp chats or local camera folders before deleting large media.',
    ],
    steps: [
      {
        title: 'Clear Cache (Not Data) for Crashing Apps',
        summary: 'Remove corrupted temp files without signing you out.',
        details:
          'Open Settings → Apps → select the crashing app → Storage & cache → tap Clear cache. Avoid tapping "Clear storage" unless you want to reset the app completely and sign back in.',
      },
      {
        title: 'Free Up Hidden Storage Quickly',
        summary: 'Restore smooth animations and stop update failures.',
        details:
          'Open the Files app (or Device Care) and inspect large downloaded videos, duplicate screenshots, and messaging app cache folders. Keeping at least 10% storage free helps Android stay snappy.',
      },
      {
        title: 'Reset Wi-Fi, Mobile & Bluetooth Settings',
        summary: 'Fix dropped calls, stuck mobile data, or pairing errors.',
        details:
          'Toggle Airplane Mode on for 15 seconds first. If problems continue, navigate to Settings → System → Reset options → Reset Mobile Network Settings / Reset Wi-Fi & Bluetooth.',
      },
      {
        title: 'Restrict Rogue Background Battery Users',
        summary: 'Stop rarely used apps from draining battery overnight.',
        details:
          'Open Settings → Battery → Battery usage. Select any non-messaging app consuming unusually high background power and switch it to "Restricted" mode while leaving alarm and chat apps unrestricted.',
      },
    ],
    preventionTips: [
      'Restart your Android phone once a week to refresh memory and cellular handshakes.',
      'Uninstall apps you have not opened in 90 days to reduce notifications and battery drain.',
    ],
    faqs: [
      {
        question: 'Are "RAM Booster" apps helpful on modern Android phones?',
        answer:
          'No. Android manages RAM automatically; force-closing apps constantly often makes the phone reopen them from scratch, actually using more battery.',
      },
    ],
  },
  {
    id: 'g-09',
    slug: 'blue-screen-errors-bsod-fix-guide',
    title: 'Blue Screen Errors (BSOD): Understand Stop Codes & Fix Them Safely',
    shortTitle: 'Blue Screen (BSOD)',
    excerpt:
      'Learn what common Windows stop codes really mean, how to boot into Safe Mode, update faulty graphics or chipset drivers, test RAM, and stop repeat crashes.',
    seoDescription:
      'Troubleshoot Windows Blue Screen of Death (BSOD) errors safely. Decode stop codes, enter Safe Mode, update drivers, run memory diagnostics, and prevent crashes.',
    category: 'Windows & PC',
    difficulty: 'Intermediate',
    appliesTo: 'Windows 11 / Windows 10',
    publishedDate: 'March 01, 2026',
    updatedDate: 'March 16, 2026',
    readTime: '9 min read',
    authorId: 'tariq-mahmood',
    imageUrl: '/assets/aistudio/image_ece70682.png',
    imageAlt: 'Laptop displaying Windows Blue Screen Error BSOD with warning icon and driver tips',
    quickSymptoms: [
      'Sudden blue screen followed by forced restart',
      'Repeating CRITICAL_PROCESS_DIED or MEMORY_MANAGEMENT code',
      'Crashes right after installing a new driver or USB device',
    ],
    introParagraphs: [
      'A Windows Blue Screen of Death (BSOD) looks alarming, yet it is actually a safety shutdown designed to protect your hardware and files when a low-level driver or hardware fault occurs. The single most useful clue is the short stop code printed at the bottom of the screen.',
    ],
    beforeYouStart: [
      'Snap a quick photo of the stop code on your phone so you can look it up calmly.',
      'Disconnect newly added USB hubs, game controllers, or external drives.',
    ],
    steps: [
      {
        title: 'Write Down the Stop Code & Undo Recent Changes',
        summary: 'Match the crash directly to a recent driver, app, or Windows patch.',
        details:
          'If crashes started immediately after updating a graphics card driver or installing a utility, boot into Safe Mode and roll back that driver in Device Manager or uninstall the recent program.',
      },
      {
        title: 'Run Windows Memory Diagnostic (Test Your RAM)',
        summary: 'Check for faulty memory sticks causing random crashes.',
        details:
          'Press Win + R, type mdsched.exe, and press Enter. Choose "Restart now and check for problems". Windows will scan your RAM modules before booting back to the desktop.',
        command: 'mdsched.exe',
        commandNote: 'Takes 10–15 minutes during reboot.',
      },
      {
        title: 'Check Your Drive Health With CHKDSK',
        summary: 'Repair disk file system errors causing read failures.',
        details:
          'Open Command Prompt as administrator and schedule a safe disk scan. If the drive is currently in use, type Y to run the scan cleanly on your next restart.',
        command: 'chkdsk C: /f /r',
        commandNote: 'Only run when you have time for a full reboot check.',
      },
      {
        title: 'Update GPU, Chipset & BIOS From Official Manufacturers',
        summary: 'Replace outdated or mismatched kernel-level drivers.',
        details:
          'Download drivers strictly from your laptop manufacturer’s support page (Dell, HP, Lenovo, ASUS) or official chipmakers (Intel, AMD, NVIDIA)—never from random third-party driver downloaders.',
      },
    ],
    errorTable: {
      caption: 'Common Windows BSOD Stop Codes & Starting Points',
      headers: ['Stop Code', 'Typical Cause', 'First Check'],
      rows: [
        ['MEMORY_MANAGEMENT', 'Unstable RAM or corrupt paging file', 'Run mdsched.exe and sfc /scannow'],
        ['VIDEO_TDR_FAILURE', 'Graphics driver timeout or overheat', 'Clean-update GPU driver & check cooling'],
        ['CRITICAL_PROCESS_DIED', 'Core OS file missing or corrupted', 'Safe Mode → DISM & SFC repair'],
        ['INACCESSIBLE_BOOT_DEVICE', 'Storage controller or drive issue', 'Check SSD cable/BIOS boot mode & chkdsk'],
      ],
    },
    preventionTips: [
      'Avoid overclocking RAM or CPU without testing full thermal stability.',
      'Keep laptop cooling fans free of dust buildup to avoid heat-triggered kernel panics.',
    ],
    faqs: [
      {
        question: 'Does one random blue screen mean my laptop is dying?',
        answer:
          'Not at all. A single isolated BSOD can happen from a brief driver hiccup or power fluctuation. Only repeated blue screens with the same stop code warrant deeper hardware diagnostics.',
      },
    ],
  },
  {
    id: 'g-10',
    slug: 'laptop-maintenance-cleaning-cooling-guide',
    title: 'Laptop Maintenance Guide: Clean Dust Safely, Optimize Cooling & Extend Lifespan',
    shortTitle: 'Laptop Maintenance',
    excerpt:
      'Step-by-step physical and software maintenance checklist: clean screens and keyboards safely, clear dust from fan vents, lower fan noise, and prevent overheating.',
    seoDescription:
      'Complete laptop maintenance guide: clean your screen safely, blow dust from cooling vents with air duster, optimize performance, and extend your laptop lifespan.',
    category: 'Hardware & Browsers',
    difficulty: 'Beginner',
    appliesTo: 'All Windows Laptops & MacBooks',
    publishedDate: 'February 24, 2026',
    updatedDate: 'March 15, 2026',
    readTime: '6 min read',
    authorId: 'tariq-mahmood',
    imageUrl: '/assets/aistudio/image_b4c4e458.png',
    imageAlt: 'Person cleaning laptop screen with microfiber cloth and air duster beside maintenance checklist',
    quickSymptoms: [
      'Fans spin loudly even during light tasks',
      'Keyboard keys feel sticky or gritty',
      'Laptop slows down noticeably when hot (thermal throttling)',
    ],
    introParagraphs: [
      'Ten minutes of gentle physical care every few months can add years to a laptop’s lifespan. Dust silently blankets cooling fins, forcing fans to scream while CPUs slow themselves down to stay safe.',
    ],
    beforeYouStart: [
      'Shut the laptop down completely and unplug the charger before cleaning.',
      'Use only dry microfiber cloths and upright compressed air—never spray liquid directly onto the screen or keyboard.',
    ],
    steps: [
      {
        title: 'Blow Dust From Vents & Keyboard Gaps',
        summary: 'Restore healthy airflow in short controlled bursts.',
        details:
          'Hold a can of compressed air upright (tilting it sprays freezing propellant!) and spray short half-second bursts across the keyboard at an angle and outward through side or rear exhaust vents. Avoid spinning fans violently with direct air blasts.',
      },
      {
        title: 'Wipe the Screen & Chassis With Microfiber',
        summary: 'Remove fingerprints and oil without scratching anti-glare coatings.',
        details:
          'Lightly mist a soft microfiber cloth with distilled water or a screen-safe ammonia-free cleaner—never paper towels or window cleaner—and wipe in gentle horizontal strokes.',
      },
      {
        title: 'Check Internal Temps & Elevate the Rear Edge',
        summary: 'Improve intake airflow during video calls or heavy multitasking.',
        details:
          'Place the laptop on a flat hard desk or angled stand so bottom intake vents pull cool air freely. If fans stay loud even while idle, inspect Task Manager for runaway background processes.',
      },
      {
        title: 'Run a Monthly Software Hygiene Sweep',
        summary: 'Keep storage, drivers, and antivirus definitions clean.',
        details:
          'Empty the Recycle Bin, run Windows Security Quick Scan, remove unused programs from Settings → Apps, and check that your backup drive or cloud sync is up to date.',
      },
    ],
    preventionTips: [
      'Never rest drinks directly beside your keyboard or close the lid on pens and earbuds.',
      'Always pack laptops inside a padded sleeve before placing them in a backpack.',
    ],
    faqs: [
      {
        question: 'Can I use a household vacuum cleaner on my laptop keyboard?',
        answer:
          'It is safer not to. Standard vacuums create static electricity that can damage sensitive electronics and can pop loose delicate laptop keycaps.',
      },
    ],
  },
  {
    id: 'g-11',
    slug: 'improve-weak-wifi-signal-router-speed',
    title: 'How to Improve Weak Wi-Fi Signal & Speed Up Your Home Router',
    shortTitle: 'Boost Wi-Fi Speed',
    excerpt:
      'Fix dead zones, slow video calls, and buffering rooms with better router placement, 2.4 GHz vs. 5 GHz band tuning, and simple channel tweaks.',
    seoDescription:
      'Easy step-by-step guide to fix weak Wi-Fi signals, eliminate home dead zones, switch Wi-Fi bands properly, and speed up your internet router.',
    category: 'Wi-Fi & Network',
    difficulty: 'Beginner',
    appliesTo: 'Dual-Band & Wi-Fi 6 Routers',
    publishedDate: 'February 20, 2026',
    updatedDate: 'March 14, 2026',
    readTime: '7 min read',
    authorId: 'tariq-mahmood',
    imageUrl: '/assets/aistudio/image_7e4e0f5c.png',
    imageAlt: 'Router and laptop with Wi-Fi & Internet Problems step-by-step guide and speed tips',
    quickSymptoms: [
      'Strong signal near the router, weak signal in bedrooms',
      'Video calls buffer despite paying for high speed',
      'Slow speeds during evening peak hours',
    ],
    introParagraphs: [
      'Before upgrading to an expensive internet plan, make sure your existing router isn’t hiding behind thick concrete walls, TV cabinets, or microwaves. Positioning and band choice often double real-world speeds for free.',
    ],
    beforeYouStart: [
      'Run a quick speed test both right next to the router and from your farthest room to compare.',
    ],
    steps: [
      {
        title: 'Reposition Your Router Higher and Centrally',
        summary: 'Walls, mirrors, and metal appliances absorb radio waves quickly.',
        details:
          'Place the router on an open shelf at chest height near the center of your home—away from cordless phones, microwaves, fish tanks, and closed wooden cabinets.',
      },
      {
        title: 'Choose 5 GHz for Speed, 2.4 GHz for Distance',
        summary: 'Connect each device to the frequency best suited for its spot.',
        details:
          'Use the 5 GHz network for laptops, smart TVs, and game consoles close to the router for faster throughput. Use 2.4 GHz for rooms behind multiple walls or smart home plugs.',
      },
      {
        title: 'Switch to a Less Crowded Wi-Fi Channel',
        summary: 'Reduce interference from neighboring apartment routers.',
        details:
          'Log into your router’s admin app and switch 2.4 GHz to channel 1, 6, or 11 (whichever is least crowded), or leave Auto-Channel optimization active on modern Wi-Fi 6 models.',
      },
      {
        title: 'Use Ethernet for Heavy Stationary Devices',
        summary: 'Offload desktops and smart TVs to free up wireless airspace.',
        details:
          'Plugging your main desk PC or streaming box directly into the router with a Cat6 cable provides rock-solid latency and frees Wi-Fi bandwidth for phones and tablets.',
      },
    ],
    preventionTips: [
      'Schedule an automatic weekly reboot inside router settings during overnight hours if speeds drift over time.',
      'Replace routers older than 5–6 years to benefit from Wi-Fi 6 efficiency.',
    ],
    faqs: [
      {
        question: 'Do aluminum foil tricks really boost Wi-Fi range?',
        answer:
          'Not reliably. Proper central elevation, updated firmware, or a simple mesh node deliver far more consistent coverage across multiple rooms.',
      },
    ],
  },
  {
    id: 'g-12',
    slug: 'wifi-connected-no-internet-laptop-phone',
    title: 'Fix "Wi-Fi Connected, But No Internet" on Both Laptop & Smartphone',
    shortTitle: 'Connected, No Internet',
    excerpt:
      'Solve the frustrating state where your phone and laptop both join the Wi-Fi successfully yet apps stay offline—covering IP conflicts, DNS, and captive portals.',
    seoDescription:
      'Fix Wi-Fi Connected But No Internet on laptops, iPhones, and Android phones. Step-by-step solutions for IP conflicts, DNS errors, and router handshakes.',
    category: 'Wi-Fi & Network',
    difficulty: 'Beginner',
    appliesTo: 'Laptops, iPhone & Android',
    publishedDate: 'February 15, 2026',
    updatedDate: 'March 12, 2026',
    readTime: '6 min read',
    authorId: 'sara-chen',
    imageUrl: '/assets/aistudio/image_0d6e6ca5.png',
    imageAlt: 'Laptop and connected smartphone beside router showing Wi-Fi & Internet Problems tips',
    quickSymptoms: [
      'Signal bars look full, yet apps spin indefinitely',
      'Public café or hotel Wi-Fi refuses to open login page',
      'Works after restarting router, then drops again next day',
    ],
    introParagraphs: [
      'Seeing full Wi-Fi bars alongside "No Internet Access" simply means your device successfully shook hands with the router itself—not that the router can pass traffic cleanly to the wider internet.',
    ],
    beforeYouStart: [
      'Disable any active VPN app briefly to test whether the VPN tunnel is blocking routing.',
    ],
    steps: [
      {
        title: 'Trigger Captive Portal Login Pages on Public Wi-Fi',
        summary: 'Accept terms on hotel, airport, or café networks.',
        details:
          'If you are away from home, open your browser and visit a simple non-HTTPS address like neverssl.com to force the network’s sign-in screen to pop up immediately.',
      },
      {
        title: 'Renew Your Device’s IP Address',
        summary: 'Fix duplicate IP conflicts between home gadgets.',
        details:
          'On Windows, run the two commands below in Command Prompt to request a fresh IP address directly from your router. On phones, toggling Airplane Mode for 20 seconds accomplishes the same refresh.',
        command: 'ipconfig /release && ipconfig /renew',
        commandNote: 'Briefly disconnects Wi-Fi for 3 seconds while renewing.',
      },
      {
        title: 'Check MAC Filtering, Parental Controls & VPN Rules',
        summary: 'Ensure the device isn’t accidentally paused inside your router app.',
        details:
          'Open your router companion app and verify the laptop or phone is not listed under Paused Devices, Bedtime Schedules, or blocked by a VPN kill switch.',
      },
      {
        title: 'Switch Private Wi-Fi Address Off Briefly on Home Networks',
        summary: 'Help older routers recognize your device consistently.',
        details:
          'Some older routers struggle with randomized MAC addresses. On your trusted home Wi-Fi network only, try toggling Private Wi-Fi Address / Randomized MAC off, forget, and rejoin.',
      },
    ],
    preventionTips: [
      'Avoid using public Wi-Fi without updating your device’s OS security patches first.',
      'Keep your router’s admin password changed from the default sticker on the back.',
    ],
    faqs: [
      {
        question: 'Why does turning off my VPN immediately restore internet?',
        answer:
          'If a VPN server drops or times out while its kill-switch stays active, it blocks all non-VPN traffic. Switching VPN servers or reconnecting resolves it immediately.',
      },
    ],
  },
];

export function getAuthorById(id: string): Author {
  return AUTHORS[id] ?? AUTHORS['tariq-mahmood'];
}

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function getRelatedGuides(currentId: string, limit = 3): Guide[] {
  const current = GUIDES.find((g) => g.id === currentId);
  const others = GUIDES.filter((g) => g.id !== currentId);
  const sameCat = others.filter((g) => current && g.category === current.category);
  const rest = others.filter((g) => !sameCat.includes(g));
  return [...sameCat, ...rest].slice(0, limit);
}
