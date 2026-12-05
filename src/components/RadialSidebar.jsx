import React from 'react';
import {
  Compass,
  Trophy,
  Search,
  User,
  UploadCloud,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import VerifiedBadge from './VerifiedBadge';

export default function RadialSidebar({
  activePage,
  onNavigate,
  currentUser,
  mobileOpen,
  onCloseMobile,
  pendingBadgeCount = 0,
}) {
  const navItems = [
    { id: 'landing', label: 'Pembuka', icon: Sparkles },
    { id: 'dashboard', label: 'Katalog Utama', icon: Compass },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'search', label: 'Cari APK', icon: Search },
    { id: 'profile', label: 'Profil User', icon: User },
    { id: 'developer', label: 'Dashboard Developer', icon: UploadCloud },
  ];

  if (currentUser?.role === 'owner') {
    navItems.push({
      id: 'owner',
      label: 'Dashboard Owner',
      icon: ShieldCheck,
      badge: pendingBadgeCount,
    });
  }

  const handleSelect = (id) => {
    onNavigate(id);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <>
      {/* Desktop / Laptop Radial Docked Sidebar */}
      <aside
        aria-label="Navigasi Radial Samping"
        className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between lg:self-start lg:sticky lg:top-24 rounded-r-[44px] rounded-l-[24px] border border-[#E0B4B2]/20 bg-gradient-to-b from-[#122E34]/95 via-[#0E1D21]/95 to-[#622347]/35 p-4 shadow-radial backdrop-blur-xl"
      >
        <div className="space-y-1.5">
          <div className="px-3 pb-2 pt-1">
            <p className="text-xs font-medium text-[#E0B4B2]/80">Navigasi Ruang</p>
          </div>

          {navItems.map((item, idx) => {
            const Icon = item.icon;
            const active = activePage === item.id;
            // Lengkungan halus radial pada item tengah
            const arcOffset =
              idx === 2 || idx === 3 ? 'translate-x-1.5' : idx === 1 || idx === 4 ? 'translate-x-0.5' : '';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`group flex w-full items-center justify-between rounded-full px-4 py-3 text-left text-sm font-medium transition-all duration-300 ${arcOffset} ${
                  active
                    ? 'border border-[#E0B4B2]/35 bg-[#677E8A] text-[#0E1D21] shadow-lg'
                    : 'border border-transparent text-[#ABAFB5] hover:border-[#E0B4B2]/15 hover:bg-[#122E34]/80 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 transition-transform duration-300 group-hover:scale-110 ${
                      active ? 'text-[#0E1D21]' : 'text-[#677E8A]'
                    }`}
                  />
                  <span>{item.label}</span>
                </span>

                {item.badge > 0 && (
                  <span className="rounded-full bg-[#622347] px-2 py-0.5 text-[11px] font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-[24px] border border-[#E0B4B2]/15 bg-[#0E1D21]/85 p-3.5">
          {currentUser ? (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm font-semibold text-white">{currentUser.name}</p>
                {currentUser.developerStatus === 'approved' && <VerifiedBadge compact />}
              </div>
              <p className="truncate text-xs text-[#ABAFB5]/80">
                {currentUser.studioName || 'Pengguna Katalog'}
              </p>
            </div>
          ) : (
            <p className="text-xs leading-relaxed text-[#ABAFB5]/80">
              Masuk untuk mengunduh riwayat, menyimpan favorit, atau mengajukan akun developer gratis.
            </p>
          )}
        </div>
      </aside>

      {/* Mobile Radial Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#050C0E]/80 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 flex w-72 flex-col justify-between rounded-r-[48px] border-r border-[#E0B4B2]/25 bg-gradient-to-b from-[#122E34] via-[#0E1D21] to-[#622347]/45 p-5 shadow-radial">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-semibold text-white">Menu APKDECK</span>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E0B4B2]/20 bg-[#0E1D21] text-[#ABAFB5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      className={`flex w-full items-center justify-between rounded-full px-4 py-3 text-sm font-medium transition ${
                        active
                          ? 'bg-[#677E8A] text-[#0E1D21]'
                          : 'bg-[#0E1D21]/60 text-[#ABAFB5] hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </span>
                      {item.badge > 0 && (
                        <span className="rounded-full bg-[#622347] px-2 py-0.5 text-[11px] text-white">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-xs text-[#E0B4B2]/75">
              APKDECK · Distribusi APK & WebAPK Gratis (@howkejaa)
            </p>
          </div>
        </div>
      )}
    </>
  );
}
