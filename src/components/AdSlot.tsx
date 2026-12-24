interface AdSlotProps {
  format: 'leaderboard' | 'in-article' | 'rectangle';
  label?: string;
  visible: boolean;
  className?: string;
}

const FORMAT_SPECS = {
  leaderboard: {
    heightClass: 'min-h-[90px] sm:min-h-[100px]',
    dimensions: 'Responsive Leaderboard · 728 × 90 / 320 × 100',
    slotNote: 'Policy-compliant top display slot with fixed minimum height (CLS 0.00).',
  },
  'in-article': {
    heightClass: 'min-h-[160px] sm:min-h-[190px]',
    dimensions: 'Responsive In-Article Ad · Fluid Width',
    slotNote: 'Balanced ad slot placed cleanly between troubleshooting steps.',
  },
  rectangle: {
    heightClass: 'min-h-[250px]',
    dimensions: 'Medium Rectangle · 300 × 250',
    slotNote: 'Sidebar anchor unit matching standard IAB display specs.',
  },
} as const;

export function AdSlot({ format, label = 'Advertisement', visible, className = '' }: AdSlotProps) {
  if (!visible) return null;
  const spec = FORMAT_SPECS[format];

  return (
    <aside
      aria-label={label}
      data-ad-slot={format}
      className={`w-full rounded-lg border border-dashed border-[#B7C8E2] bg-[#F4F7FC] px-4 py-4 flex flex-col items-center justify-center text-center ${spec.heightClass} ${className}`}
    >
      <span className="text-[11px] font-semibold tracking-wider uppercase text-[#082A6B]/70">
        {label}
      </span>
      <p className="mt-1 font-mono text-xs text-[#082A6B] tabular-nums">{spec.dimensions}</p>
      <p className="mt-1 max-w-md text-xs text-slate-600">{spec.slotNote}</p>
    </aside>
  );
}
