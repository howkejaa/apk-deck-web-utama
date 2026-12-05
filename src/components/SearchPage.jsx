import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/mockCatalog';
import AppCard from './AppCard';

export default function SearchPage({
  apps,
  onOpenDetail,
  bookmarkedIds,
  onToggleBookmark,
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua');
  const [format, setFormat] = useState('Semua');

  const q = query.trim().toLowerCase();
  const results = apps.filter((app) => {
    if (app.status !== 'approved') return false;
    const matchCat = category === 'Semua' || app.category === category;
    const matchFmt = format === 'Semua' || app.format === format;
    if (!q) return matchCat && matchFmt;
    const inName = app.name.toLowerCase().includes(q);
    const inStudio = app.studioName.toLowerCase().includes(q);
    const inTags = (app.tags || []).some((t) => t.toLowerCase().includes(q));
    return matchCat && matchFmt && (inName || inStudio || inTags);
  });

  return (
    <div className="page-enter space-y-6">
      <div className="depth-elevated rounded-[30px] p-5 sm:p-6">
        <h1 className="text-xl font-bold text-white">Pencarian APK & WebAPK</h1>
        <div className="mt-4 flex items-center gap-3 rounded-full border border-[#E0B4B2]/25 bg-[#0E1D21]/90 px-4 py-3 focus-within:border-[#677E8A]">
          <Search className="h-4 w-4 text-[#677E8A]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik nama aplikasi, studio developer, atau tag..."
            className="w-full bg-transparent text-sm text-white placeholder-[#ABAFB5]/50 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-full bg-[#122E34] p-1 text-[#ABAFB5] hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  category === cat
                    ? 'bg-[#677E8A] text-[#0E1D21]'
                    : 'bg-[#0E1D21]/75 text-[#ABAFB5] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex gap-1.5">
            {['Semua', 'APK', 'WebAPK'].map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => setFormat(fmt)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                  format === fmt ? 'bg-[#622347] text-white' : 'bg-[#0E1D21]/75 text-[#ABAFB5]'
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {results.map((app) => (
          <AppCard
            key={app.id}
            app={app}
            onOpenDetail={onOpenDetail}
            isBookmarked={bookmarkedIds.includes(app.id)}
            onToggleBookmark={onToggleBookmark}
          />
        ))}
      </div>
    </div>
  );
}
