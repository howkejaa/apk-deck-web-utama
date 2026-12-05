import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Layers } from 'lucide-react';

export default function HeroBlockSlider({ banners, onSelectBanner }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeBanners = banners && banners.length > 0 ? banners : [];

  useEffect(() => {
    if (safeBanners.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % safeBanners.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [safeBanners.length, paused]);

  if (safeBanners.length === 0) return null;

  const goPrev = () => {
    setIndex((prev) => (prev - 1 + safeBanners.length) % safeBanners.length);
  };

  const goNext = () => {
    setIndex((prev) => (prev + 1) % safeBanners.length);
  };

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden rounded-[32px] border border-[#E0B4B2]/20 bg-[#122E34]/80 shadow-depth"
    >
      {/* Track Geser Horizontal Super Halus */}
      <div
        className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {safeBanners.map((banner) => (
          <div
            key={banner.id}
            className="w-full shrink-0 p-6 sm:p-8 lg:p-10"
            style={{
              background: `linear-gradient(135deg, ${banner.accentFrom || '#122E34'} 0%, #0E1D21 56%, ${
                banner.accentTo || '#622347'
              } 100%)`,
            }}
          >
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E0B4B2]/25 bg-[#0E1D21]/80 px-3.5 py-1 text-xs font-medium text-[#E0B4B2]">
                  <Layers className="h-3.5 w-3.5 text-[#677E8A]" />
                  <span>{banner.badge}</span>
                </span>

                <h2 className="max-w-xl text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                  {banner.title}
                </h2>

                <p className="max-w-xl text-sm leading-relaxed text-[#ABAFB5] sm:text-base">
                  {banner.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectBanner(banner)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#677E8A] px-5 py-2.5 text-sm font-semibold text-[#0E1D21] shadow-lg transition hover:brightness-110"
                  >
                    <Download className="h-4 w-4" />
                    <span>Lihat Aplikasi</span>
                  </button>

                  <span className="rounded-full border border-[#E0B4B2]/20 bg-[#0E1D21]/70 px-3.5 py-2 text-xs font-medium text-[#E0B4B2]">
                    Format {banner.format} · Maks. 70 MB
                  </span>
                </div>
              </div>

              {/* Blok Visual Kedalaman Kanan */}
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-sm rounded-[26px] border border-[#E0B4B2]/25 bg-[#0E1D21]/85 p-5 shadow-depth">
                  <div className="flex items-center justify-between border-b border-[#E0B4B2]/15 pb-3">
                    <span className="text-xs font-medium text-[#E0B4B2]">Etalase APKDECK</span>
                    <span className="rounded-full bg-[#122E34] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      {banner.format}
                    </span>
                  </div>
                  <div className="mt-4 space-y-2.5">
                    <div className="h-3 w-3/4 rounded-full bg-[#122E34]" />
                    <div className="h-3 w-1/2 rounded-full bg-[#677E8A]/45" />
                    <div className="mt-4 grid grid-cols-2 gap-2.5 pt-1">
                      <div className="rounded-2xl border border-[#E0B4B2]/15 bg-[#122E34]/75 p-3">
                        <p className="text-[11px] text-[#ABAFB5]/80">Biaya Publikasi</p>
                        <p className="mt-0.5 text-sm font-semibold text-white">Gratis 100%</p>
                      </div>
                      <div className="rounded-2xl border border-[#E0B4B2]/15 bg-[#622347]/40 p-3">
                        <p className="text-[11px] text-[#E0B4B2]/80">Kurasi Owner</p>
                        <p className="mt-0.5 text-sm font-semibold text-white">Terverifikasi</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Indikator Slide & Kontrol Geser */}
      <div className="flex items-center justify-between border-t border-[#E0B4B2]/15 bg-[#0E1D21]/80 px-5 py-3">
        <div className="flex items-center gap-2">
          {safeBanners.map((b, i) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? 'w-7 bg-[#677E8A]' : 'w-2 bg-[#ABAFB5]/35 hover:bg-[#ABAFB5]/60'
              }`}
            />
          ))}
          <span className="ml-2 text-xs text-[#ABAFB5]">
            {index + 1} / {safeBanners.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E0B4B2]/20 bg-[#122E34] text-[#ABAFB5] transition hover:text-white"
            aria-label="Banner sebelumnya"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E0B4B2]/20 bg-[#122E34] text-[#ABAFB5] transition hover:text-white"
            aria-label="Banner berikutnya"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
