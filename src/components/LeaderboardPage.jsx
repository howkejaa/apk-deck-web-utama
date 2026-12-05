import React from 'react';
import { Trophy, Download } from 'lucide-react';
import VerifiedBadge from './VerifiedBadge';

export default function LeaderboardPage({ apps, onOpenDetail }) {
  const ranked = [...apps]
    .filter((a) => a.status === 'approved')
    .sort((a, b) => b.downloads - a.downloads);

  return (
    <div className="page-enter space-y-6">
      <div className="depth-elevated rounded-[30px] p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#622347] text-white">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white sm:text-2xl">
              Leaderboard APK Paling Banyak Diunduh
            </h1>
            <p className="text-xs text-[#ABAFB5] sm:text-sm">
              Peringkat otomatis berdasarkan jumlah unduhan pengguna di APKDECK.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {ranked.map((app, index) => {
          const rank = index + 1;
          const isTop3 = rank <= 3;
          return (
            <div
              key={app.id}
              onClick={() => onOpenDetail(app)}
              className={`flex cursor-pointer items-center justify-between gap-4 rounded-[24px] p-4 transition-all duration-300 hover:-translate-y-0.5 ${
                isTop3 ? 'depth-elevated' : 'depth-surface'
              }`}
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    rank === 1
                      ? 'bg-[#677E8A] text-[#0E1D21]'
                      : rank <= 3
                      ? 'bg-[#622347] text-white'
                      : 'bg-[#0E1D21] text-[#ABAFB5]'
                  }`}
                >
                  #{rank}
                </div>

                <div
                  style={{ backgroundColor: app.iconBg || '#122E34' }}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#E0B4B2]/20 text-base font-bold text-white"
                >
                  {app.iconLabel || app.name.slice(0, 2).toUpperCase()}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="truncate text-base font-semibold text-white">{app.name}</h2>
                    <span className="rounded-full bg-[#0E1D21] px-2 py-0.5 text-[11px] text-[#E0B4B2]">
                      {app.format}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <span className="truncate text-xs text-[#ABAFB5]">{app.studioName}</span>
                    {app.developerVerified && <VerifiedBadge compact />}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-bold text-white">
                    {app.downloads.toLocaleString('id-ID')}
                  </p>
                  <p className="text-[11px] text-[#ABAFB5]/80">unduhan</p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#677E8A] px-3.5 py-2 text-xs font-semibold text-[#0E1D21]">
                  <Download className="h-3.5 w-3.5" />
                  <span>Unduh</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
