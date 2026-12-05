import React, { useState } from 'react';
import { CATEGORIES } from '../data/mockCatalog';
import HeroBlockSlider from './HeroBlockSlider';
import AppCard from './AppCard';

export default function DashboardCatalog({
  banners,
  apps,
  onOpenDetail,
  bookmarkedIds,
  onToggleBookmark,
}) {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedFormat, setSelectedFormat] = useState('Semua');

  const filtered = apps.filter((app) => {
    if (app.status !== 'approved') return false;
    const matchCat = selectedCategory === 'Semua' || app.category === selectedCategory;
    const matchFmt = selectedFormat === 'Semua' || app.format === selectedFormat;
    return matchCat && matchFmt;
  });

  return (
    <div className="page-enter space-y-6">
      <HeroBlockSlider
        banners={banners}
        onSelectBanner={(banner) => {
          const target = apps.find((a) => a.id === banner.targetAppId);
          if (target) onOpenDetail(target);
        }}
      />

      {/* Baris Filter Kategori Pill & Format */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 ${
                  active
                    ? 'bg-[#677E8A] text-[#0E1D21] shadow-md'
                    : 'border border-[#E0B4B2]/15 bg-[#122E34]/85 text-[#ABAFB5] hover:border-[#677E8A]/60 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-[#E0B4B2]/15 bg-[#122E34]/85 p-1">
          {['Semua', 'APK', 'WebAPK'].map((fmt) => (
            <button
              key={fmt}
              type="button"
              onClick={() => setSelectedFormat(fmt)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                selectedFormat === fmt
                  ? 'bg-[#0E1D21] text-white'
                  : 'text-[#ABAFB5]/80 hover:text-white'
              }`}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Aplikasi */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-white">Katalog Aplikasi Terkurasi</h1>
          <span className="text-xs text-[#ABAFB5]">{filtered.length} aplikasi tersedia</span>
        </div>

        {filtered.length === 0 ? (
          <div className="depth-surface rounded-[26px] p-8 text-center text-sm text-[#ABAFB5]">
            Belum ada aplikasi pada kategori dan format ini.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((app) => (
              <AppCard
                key={app.id}
                app={app}
                onOpenDetail={onOpenDetail}
                isBookmarked={bookmarkedIds.includes(app.id)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
