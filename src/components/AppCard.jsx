import React from 'react';
import { Download, Star, Bookmark } from 'lucide-react';
import VerifiedBadge from './VerifiedBadge';

export default function AppCard({
  app,
  onOpenDetail,
  isBookmarked,
  onToggleBookmark,
}) {
  return (
    <article
      onClick={() => onOpenDetail(app)}
      className="depth-surface group relative flex cursor-pointer flex-col justify-between rounded-[26px] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#677E8A]/70"
    >
      <div>
        {/* Bagian Atas Kartu: Badge Rating/Unduhan & Bookmark */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#0E1D21]/90 px-2.5 py-1 text-xs font-medium text-[#E0B4B2]">
            <Star className="h-3.5 w-3.5 fill-[#E0B4B2] text-[#E0B4B2]" />
            <span>{app.rating.toFixed(1)}</span>
          </span>

          <div className="flex items-center gap-1.5">
            <span className="rounded-full border border-[#E0B4B2]/15 bg-[#0E1D21]/80 px-2.5 py-0.5 text-[11px] font-medium text-[#ABAFB5]">
              {app.format}
            </span>
            {onToggleBookmark && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleBookmark(app.id);
                }}
                aria-label="Simpan aplikasi"
                className={`flex h-7 w-7 items-center justify-center rounded-full border transition ${
                  isBookmarked
                    ? 'border-[#677E8A] bg-[#677E8A] text-[#0E1D21]'
                    : 'border-[#E0B4B2]/15 bg-[#0E1D21]/80 text-[#ABAFB5] hover:text-white'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Ikon & Judul APK */}
        <div className="flex items-center gap-3.5">
          <div
            style={{ backgroundColor: app.iconBg || '#122E34' }}
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#E0B4B2]/25 text-lg font-bold text-white shadow-lg"
          >
            {app.iconLabel || app.name.slice(0, 2).toUpperCase()}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-semibold text-white transition group-hover:text-[#E0B4B2]">
              {app.name}
            </h3>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="truncate text-xs text-[#ABAFB5]/85">{app.studioName}</span>
              {app.developerVerified && <VerifiedBadge compact />}
            </div>
          </div>
        </div>

        {/* Tag Ringkas */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#0E1D21]/90 px-2.5 py-0.5 text-[11px] text-[#E0B4B2]">
            {app.category}
          </span>
          {(app.tags || []).slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#E0B4B2]/15 px-2.5 py-0.5 text-[11px] text-[#ABAFB5]/80"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Kartu: Ukuran & Tombol Unduh */}
      <div className="mt-4 flex items-center justify-between border-t border-[#E0B4B2]/12 pt-3">
        <div className="text-xs text-[#ABAFB5]/85">
          <span>v{app.version}</span>
          <span className="mx-1.5">·</span>
          <span>{app.sizeMb} MB</span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#677E8A]/20 px-3 py-1.5 text-xs font-semibold text-white transition group-hover:bg-[#677E8A] group-hover:text-[#0E1D21]">
          <Download className="h-3.5 w-3.5" />
          <span>{app.downloads.toLocaleString('id-ID')}</span>
        </span>
      </div>
    </article>
  );
}
