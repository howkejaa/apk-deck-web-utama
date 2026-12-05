import React, { useState } from 'react';
import {
  ShieldCheck,
  Check,
  XCircle,
  Trash2,
  Ban,
  Plus,
  Flag,
  Layers,
} from 'lucide-react';

export default function OwnerDashboard({
  currentUser,
  banners,
  onAddBanner,
  onDeleteBanner,
  devRequests,
  onReviewDevRequest,
  apps,
  onReviewApp,
  onModerateApp,
  reports,
}) {
  const [tab, setTab] = useState('apps');
  const [rejectNotes, setRejectNotes] = useState({});
  const [bannerTitle, setBannerTitle] = useState('');
  const [bannerSubtitle, setBannerSubtitle] = useState('');
  const [bannerFormat, setBannerFormat] = useState('APK');

  if (!currentUser || currentUser.role !== 'owner') {
    return (
      <div className="page-enter depth-elevated rounded-[30px] p-8 text-center">
        <h2 className="text-xl font-bold text-white">Akses Khusus Owner APKDECK</h2>
        <p className="mt-2 text-sm text-[#ABAFB5]">
          Halaman ini hanya dapat diakses oleh akun Owner untuk mengelola banner, persetujuan developer, dan moderasi aplikasi.
        </p>
      </div>
    );
  }

  const pendingApps = apps.filter((a) => a.status === 'pending');
  const pendingDevs = devRequests.filter((d) => d.status === 'pending');

  const handleCreateBanner = (e) => {
    e.preventDefault();
    if (!bannerTitle.trim() || !bannerSubtitle.trim()) return;
    onAddBanner({
      badge: 'Sorotan Owner',
      title: bannerTitle.trim(),
      subtitle: bannerSubtitle.trim(),
      format: bannerFormat,
      targetAppId: apps[0]?.id || '',
      accentFrom: '#122E34',
      accentTo: '#622347',
    });
    setBannerTitle('');
    setBannerSubtitle('');
  };

  return (
    <div className="page-enter space-y-6">
      <div className="depth-elevated rounded-[30px] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#622347] text-white">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white sm:text-2xl">
                Dashboard Owner APKDECK
              </h1>
              <p className="text-xs text-[#ABAFB5]">
                Kendali penuh persetujuan upload aplikasi, verifikasi developer centang hijau tua, banner slide, dan moderasi.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'apps', label: `Persetujuan APK (${pendingApps.length})` },
              { id: 'devs', label: `Aktivasi Developer (${pendingDevs.length})` },
              { id: 'all', label: `Semua APK (${apps.length})` },
              { id: 'banners', label: `Banner (${banners.length})` },
              { id: 'reports', label: `Laporan (${reports.length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                  tab === t.id
                    ? 'bg-[#677E8A] text-[#0E1D21]'
                    : 'border border-[#E0B4B2]/20 bg-[#0E1D21]/85 text-[#ABAFB5] hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab 1: Persetujuan Upload APK */}
      {tab === 'apps' && (
        <div className="space-y-4">
          {pendingApps.length === 0 ? (
            <div className="depth-surface rounded-[26px] p-6 text-sm text-[#ABAFB5]">
              Tidak ada pengajuan upload APK yang menunggu persetujuan saat ini.
            </div>
          ) : (
            pendingApps.map((app) => (
              <div key={app.id} className="depth-surface space-y-3 rounded-[26px] p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-white">{app.name}</h3>
                      <span className="rounded-full bg-[#0E1D21] px-2.5 py-0.5 text-xs text-[#E0B4B2]">
                        v{app.version} · {app.format} · {app.sizeMb} MB
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#ABAFB5]">
                      Studio: {app.studioName} · Kategori: {app.category} · Pratinjau: {(app.screenshots || []).length} gambar
                    </p>
                    <p className="mt-2 text-sm text-[#ABAFB5]">{app.description}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onReviewApp(app.id, 'approved', '')}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#14532D] px-4 py-2 text-xs font-semibold text-emerald-100 hover:brightness-110"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Setujui & Publikasikan</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onReviewApp(
                          app.id,
                          'rejected',
                          rejectNotes[app.id] || 'Data atau foto pratinjau belum memenuhi standar kurasi.'
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#622347] px-4 py-2 text-xs font-semibold text-white hover:brightness-110"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      <span>Tolak</span>
                    </button>
                  </div>
                </div>

                <input
                  type="text"
                  value={rejectNotes[app.id] || ''}
                  onChange={(e) =>
                    setRejectNotes((prev) => ({ ...prev, [app.id]: e.target.value }))
                  }
                  placeholder="Catatan alasan penolakan (opsional jika disetujui)..."
                  className="w-full rounded-full border border-[#E0B4B2]/20 bg-[#0E1D21]/85 px-4 py-2 text-xs text-white focus:outline-none"
                />
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Persetujuan Aktivasi Akun Developer */}
      {tab === 'devs' && (
        <div className="space-y-4">
          {pendingDevs.length === 0 ? (
            <div className="depth-surface rounded-[26px] p-6 text-sm text-[#ABAFB5]">
              Tidak ada pengajuan aktivasi akun developer baru.
            </div>
          ) : (
            pendingDevs.map((req) => (
              <div key={req.id} className="depth-surface space-y-3 rounded-[26px] p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">{req.studioName}</h3>
                    <p className="text-xs text-[#E0B4B2]">
                      Pemohon: {req.userName} ({req.email}) · GitHub: @{req.githubUsername}
                    </p>
                    <p className="mt-2 text-sm text-[#ABAFB5]">{req.bio}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onReviewDevRequest(req.id, 'approved', '')}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#14532D] px-4 py-2 text-xs font-semibold text-emerald-100 hover:brightness-110"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Aktifkan & Beri Centang Hijau Tua</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onReviewDevRequest(
                          req.id,
                          'rejected',
                          rejectNotes[req.id] || 'Akun GitHub atau deskripsi studio belum valid.'
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#622347] px-4 py-2 text-xs font-semibold text-white"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      <span>Tolak</span>
                    </button>
                  </div>
                </div>

                <input
                  type="text"
                  value={rejectNotes[req.id] || ''}
                  onChange={(e) =>
                    setRejectNotes((prev) => ({ ...prev, [req.id]: e.target.value }))
                  }
                  placeholder="Tulis alasan penolakan jika ditolak..."
                  className="w-full rounded-full border border-[#E0B4B2]/20 bg-[#0E1D21]/85 px-4 py-2 text-xs text-white focus:outline-none"
                />
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 3: Semua APK (Hapus / Blokir) */}
      {tab === 'all' && (
        <div className="space-y-3">
          {apps.map((app) => (
            <div
              key={app.id}
              className="depth-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-semibold text-white">{app.name}</h3>
                  <span className="rounded-full bg-[#0E1D21] px-2.5 py-0.5 text-[11px] text-[#E0B4B2]">
                    {app.status} · {app.format}
                  </span>
                </div>
                <p className="text-xs text-[#ABAFB5]">
                  {app.studioName} · {app.downloads.toLocaleString('id-ID')} unduhan
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onModerateApp(app.id, 'block')}
                  className="inline-flex items-center gap-1 rounded-full border border-[#E0B4B2]/25 bg-[#622347]/60 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#622347]"
                >
                  <Ban className="h-3.5 w-3.5" />
                  <span>Blokir</span>
                </button>
                <button
                  type="button"
                  onClick={() => onModerateApp(app.id, 'delete')}
                  className="inline-flex items-center gap-1 rounded-full border border-[#E0B4B2]/25 bg-[#0E1D21] px-3.5 py-1.5 text-xs font-medium text-[#E0B4B2] hover:bg-[#622347]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Hapus</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: Kelola Banner Balok Auto-Slide */}
      {tab === 'banners' && (
        <div className="space-y-4">
          <form onSubmit={handleCreateBanner} className="depth-surface space-y-3 rounded-[26px] p-5">
            <h3 className="flex items-center gap-2 text-base font-bold text-white">
              <Layers className="h-4 w-4 text-[#677E8A]" />
              <span>Tambah Banner Balok Auto-Slide</span>
            </h3>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={bannerTitle}
                onChange={(e) => setBannerTitle(e.target.value)}
                placeholder="Judul banner..."
                className="rounded-2xl border border-[#E0B4B2]/20 bg-[#0E1D21]/90 px-4 py-2 text-xs text-white focus:outline-none sm:col-span-2"
              />
              <select
                value={bannerFormat}
                onChange={(e) => setBannerFormat(e.target.value)}
                className="rounded-2xl border border-[#E0B4B2]/20 bg-[#0E1D21]/90 px-4 py-2 text-xs text-white focus:outline-none"
              >
                <option value="APK">APK</option>
                <option value="WebAPK">WebAPK</option>
              </select>
            </div>
            <input
              type="text"
              value={bannerSubtitle}
              onChange={(e) => setBannerSubtitle(e.target.value)}
              placeholder="Deskripsi singkat banner..."
              className="w-full rounded-2xl border border-[#E0B4B2]/20 bg-[#0E1D21]/90 px-4 py-2 text-xs text-white focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#677E8A] px-4 py-2 text-xs font-semibold text-[#0E1D21]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Tambah ke Slide</span>
            </button>
          </form>

          <div className="space-y-2.5">
            {banners.map((b) => (
              <div
                key={b.id}
                className="depth-surface flex items-center justify-between gap-3 rounded-2xl p-4"
              >
                <div>
                  <p className="text-sm font-semibold text-white">{b.title}</p>
                  <p className="text-xs text-[#ABAFB5]">{b.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteBanner(b.id)}
                  className="rounded-full bg-[#622347] p-2 text-white"
                  aria-label="Hapus banner"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Laporan Pengguna */}
      {tab === 'reports' && (
        <div className="space-y-3">
          {reports.length === 0 ? (
            <div className="depth-surface rounded-[26px] p-6 text-sm text-[#ABAFB5]">
              Belum ada laporan aplikasi dari pengguna.
            </div>
          ) : (
            reports.map((rep) => (
              <div
                key={rep.id}
                className="depth-surface flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4"
              >
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-white">
                    <Flag className="h-3.5 w-3.5 text-[#E0B4B2]" />
                    <span>{rep.appName}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-[#ABAFB5]">{rep.reason}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onModerateApp(rep.appId, 'block')}
                  className="rounded-full bg-[#622347] px-3.5 py-1.5 text-xs font-medium text-white"
                >
                  Blokir Aplikasi
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
