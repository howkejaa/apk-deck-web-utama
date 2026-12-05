import React from 'react';
import { Check } from 'lucide-react';

export default function VerifiedBadge({ compact = false }) {
  return (
    <span
      title="Developer Terverifikasi APKDECK"
      className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-[#14532D] px-2 py-0.5 text-[11px] font-medium text-emerald-100 shadow-sm"
    >
      <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500/25 text-emerald-200">
        <Check className="h-2.5 w-2.5 stroke-[3]" />
      </span>
      {!compact && <span>Terverifikasi</span>}
    </span>
  );
}
