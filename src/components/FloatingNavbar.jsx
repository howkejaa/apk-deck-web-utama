import React from 'react';
import { Search, ShieldCheck, UploadCloud, User, LogIn, UserPlus, Menu } from 'lucide-react';
import BrandLogo from './BrandLogo';
import VerifiedBadge from './VerifiedBadge';

export default function FloatingNavbar({
  activePage,
  onNavigate,
  currentUser,
  onOpenMobileRadial,
}) {
  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-7xl px-3 sm:px-6">
      <nav
        aria-label="Navigasi Utama"
        className="flex items-center justify-between gap-3 rounded-full border border-[#E0B4B2]/20 bg-[#122E34]/88 px-3.5 py-2.5 backdrop-blur-xl shadow-pill transition-all duration-300"
      >
        {/* Kiri: Trigger Radial Sidebar Mobile + Slot Logo Tunggal */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenMobileRadial}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E0B4B2]/15 bg-[#0E1D21]/80 text-[#ABAFB5] transition hover:border-[#677E8A] hover:text-white lg:hidden"
            aria-label="Buka menu navigasi radial"
          >
            <Menu className="h-4 w-4" />
          </button>

          <BrandLogo onClick={() => onNavigate(currentUser ? 'dashboard' : 'landing')} />
        </div>

        {/* Tengah: Quick Search Trigger */}
        <button
          type="button"
          onClick={() => onNavigate('search')}
          className={`hidden md:flex w-full max-w-md items-center justify-between rounded-full border px-4 py-2 text-left text-sm transition duration-300 ${
            activePage === 'search'
              ? 'border-[#677E8A] bg-[#0E1D21] text-white'
              : 'border-[#E0B4B2]/15 bg-[#0E1D21]/75 text-[#ABAFB5]/80 hover:border-[#677E8A]/60 hover:text-white'
          }`}
        >
          <span className="flex items-center gap-2.5 truncate">
            <Search className="h-4 w-4 text-[#677E8A]" />
            <span>Cari nama APK, WebAPK, atau studio...</span>
          </span>
          <span className="rounded-full bg-[#122E34] px-2.5 py-0.5 text-[11px] text-[#E0B4B2]">
            Gratis
          </span>
        </button>

        {/* Kanan: Aksi Kontekstual */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('search')}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E0B4B2]/15 bg-[#0E1D21]/80 text-[#ABAFB5] transition hover:border-[#677E8A] hover:text-white md:hidden"
            aria-label="Cari APK"
          >
            <Search className="h-4 w-4" />
          </button>

          {!currentUser ? (
            <>
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E0B4B2]/20 bg-[#0E1D21]/80 px-4 py-2 text-xs sm:text-sm font-medium text-[#ABAFB5] transition hover:border-[#677E8A] hover:text-white"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Masuk</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#677E8A] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0E1D21] shadow-md transition hover:brightness-110"
              >
                <UserPlus className="h-3.5 w-3.5" />
                <span>Daftar</span>
              </button>
            </>
          ) : (
            <>
              {currentUser.role === 'owner' && (
                <button
                  type="button"
                  onClick={() => onNavigate('owner')}
                  className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                    activePage === 'owner'
                      ? 'border-[#E0B4B2]/50 bg-[#622347] text-white'
                      : 'border-[#E0B4B2]/20 bg-[#622347]/45 text-[#E0B4B2] hover:bg-[#622347]/70'
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Owner</span>
                </button>
              )}

              {(currentUser.developerStatus === 'approved' || currentUser.role === 'owner') && (
                <button
                  type="button"
                  onClick={() => onNavigate('developer')}
                  className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                    activePage === 'developer'
                      ? 'border-[#677E8A] bg-[#677E8A] text-[#0E1D21]'
                      : 'border-[#E0B4B2]/20 bg-[#0E1D21]/80 text-[#ABAFB5] hover:border-[#677E8A] hover:text-white'
                  }`}
                >
                  <UploadCloud className="h-3.5 w-3.5" />
                  <span>Studio</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onNavigate('profile')}
                className="inline-flex items-center gap-2 rounded-full border border-[#E0B4B2]/20 bg-[#0E1D21]/90 py-1.5 pl-3 pr-2 text-xs font-medium text-white transition hover:border-[#677E8A]"
              >
                <span className="max-w-[96px] truncate">{currentUser.name}</span>
                {currentUser.developerStatus === 'approved' && <VerifiedBadge compact />}
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#122E34] text-[#E0B4B2]">
                  <User className="h-3.5 w-3.5" />
                </span>
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
