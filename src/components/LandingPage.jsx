import React from 'react';
import { ShieldCheck, UploadCloud, Download, Smartphone, Laptop } from 'lucide-react';
import BrandLogo from './BrandLogo';
import HeroBlockSlider from './HeroBlockSlider';
import AppCard from './AppCard';

export default function LandingPage({
  banners,
  featuredApps,
  onNavigate,
  onOpenDetail,
  currentUser,
}) {
  return (
    <div className="page-enter space-y-8">
      {/* Pembuka dengan Banner Balok Auto-Slide Halus */}
      <div className="depth-elevated rounded-[34px] p-5 sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo size="lg" onClick={() => onNavigate('dashboard')} />
            <span className="rounded-full border border-[#E0B4B2]/20 bg-[#0E1D21]/85 px-3 py-1 text-xs text-[#E0B4B2]">
              Alternatif Distribusi APK & WebAPK Gratis
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {currentUser ? (
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="rounded-full bg-[#677E8A] px-5 py-2.5 text-sm font-semibold text-[#0E1D21] shadow-lg transition hover:brightness-110"
              >
                Buka Katalog Utama
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="rounded-full border border-[#E0B4B2]/25 bg-[#0E1D21]/85 px-5 py-2.5 text-sm font-medium text-white transition hover:border-[#677E8A]"
                >
                  Masuk Akun
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('register')}
                  className="rounded-full bg-[#677E8A] px-5 py-2.5 text-sm font-semibold text-[#0E1D21] shadow-lg transition hover:brightness-110"
                >
                  Daftar Gratis
                </button>
              </>
            )}
          </div>
        </div>

        <HeroBlockSlider
          banners={banners}
          onSelectBanner={(banner) => {
            const target = featuredApps.find((a) => a.id === banner.targetAppId);
            if (target) onOpenDetail(target);
            else onNavigate('dashboard');
          }}
        />
      </div>

      {/* Ringkasan Nilai Platform (Jelas & Jujur) */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="depth-surface rounded-[26px] p-5">
          <UploadCloud className="h-5 w-5 text-[#677E8A]" />
          <h3 className="mt-3 text-base font-semibold text-white">Rilis APK & WebAPK Gratis</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#ABAFB5]">
            Solusi etalase mandiri bagi kreator yang ingin membagikan file .apk atau WebAPK (maks. 70 MB) tanpa biaya pendaftaran konsol.
          </p>
        </div>

        <div className="depth-surface rounded-[26px] p-5">
          <ShieldCheck className="h-5 w-5 text-[#E0B4B2]" />
          <h3 className="mt-3 text-base font-semibold text-white">Kurasi Owner & Studio Terverifikasi</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#ABAFB5]">
            Setiap akun developer dan unggahan aplikasi ditinjau terlebih dahulu agar katalog tetap rapi, aman, dan berstatus centang hijau tua.
          </p>
        </div>

        <div className="depth-surface rounded-[26px] p-5">
          <div className="flex items-center gap-2 text-[#677E8A]">
            <Smartphone className="h-5 w-5" />
            <Laptop className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-base font-semibold text-white">Nyaman di HP, Laptop & PC</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#ABAFB5]">
            Navigasi floating pill dan radial sidebar dirancang responsif untuk menjelajahi aplikasi unggulan maupun papan peringkat unduhan.
          </p>
        </div>
      </div>

      {/* Sorotan Aplikasi Populer */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Aplikasi Pilihan di APKDECK</h2>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="rounded-full border border-[#E0B4B2]/20 bg-[#122E34] px-4 py-1.5 text-xs font-medium text-[#E0B4B2] transition hover:border-[#677E8A]"
          >
            Lihat Semua Katalog
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {featuredApps.slice(0, 3).map((app) => (
            <AppCard key={app.id} app={app} onOpenDetail={onOpenDetail} />
          ))}
        </div>
      </section>
    </div>
  );
}
