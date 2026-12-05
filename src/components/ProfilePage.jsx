import React, { useState } from 'react';
import { User, Github, Clock, CheckCircle2, AlertCircle, LogOut } from 'lucide-react';
import VerifiedBadge from './VerifiedBadge';
import AppCard from './AppCard';

export default function ProfilePage({
  currentUser,
  onNavigate,
  onSubmitDevActivation,
  bookmarkedApps,
  downloadedApps,
  onOpenDetail,
  onLogout,
}) {
  const [studioName, setStudioName] = useState(currentUser?.studioName || '');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [githubUsername, setGithubUsername] = useState(currentUser?.githubUsername || '');
  const [formError, setFormError] = useState('');

  if (!currentUser) {
    return (
      <div className="page-enter depth-elevated rounded-[30px] p-8 text-center">
        <h2 className="text-xl font-bold text-white">Masuk untuk Melihat Profil</h2>
        <p className="mt-2 text-sm text-[#ABAFB5]">
          Kelola aplikasi tersimpan, riwayat unduhan, dan aktivasi akun developer setelah masuk.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('login')}
          className="mt-5 rounded-full bg-[#677E8A] px-6 py-2.5 text-sm font-semibold text-[#0E1D21]"
        >
          Masuk Sekarang
        </button>
      </div>
    );
  }

  const handleApplyDev = (e) => {
    e.preventDefault();
    setFormError('');
    if (!studioName.trim() || !bio.trim() || !githubUsername.trim()) {
      setFormError('Nama Studio, Bio, dan Nama GitHub wajib diisi lengkap.');
      return;
    }
    onSubmitDevActivation({
      studioName: studioName.trim(),
      bio: bio.trim(),
      githubUsername: githubUsername.trim().replace(/^@/, ''),
    });
  };

  return (
    <div className="page-enter space-y-6">
      {/* Kartu Identitas User */}
      <div className="depth-elevated flex flex-wrap items-center justify-between gap-4 rounded-[30px] p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-[22px] border border-[#E0B4B2]/25 bg-[#122E34] text-white">
            <User className="h-7 w-7" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-white">{currentUser.name}</h1>
              {currentUser.developerStatus === 'approved' && <VerifiedBadge />}
            </div>
            <p className="text-xs text-[#ABAFB5]">{currentUser.email}</p>
            {currentUser.studioName && (
              <p className="mt-1 text-xs text-[#E0B4B2]">
                Studio: {currentUser.studioName} · GitHub: @{currentUser.githubUsername}
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E0B4B2]/20 bg-[#0E1D21] px-4 py-2 text-xs font-medium text-[#E0B4B2] hover:bg-[#622347]/50"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Keluar</span>
        </button>
      </div>

      {/* Status & Form Aktivasi Akun Developer */}
      <section className="depth-surface rounded-[30px] p-6">
        <h2 className="text-lg font-bold text-white">Aktivasi Akun Developer</h2>
        <p className="mt-1 text-xs text-[#ABAFB5]">
          Aktifkan status developer untuk mengunggah aplikasi .apk dan WebAPK (maks. 70 MB) secara gratis.
        </p>

        {currentUser.developerStatus === 'approved' && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-400/30 bg-[#14532D]/45 p-4">
            <div className="flex items-center gap-2.5 text-sm text-emerald-100">
              <CheckCircle2 className="h-5 w-5 text-emerald-300" />
              <span>Akun developer aktif dan terverifikasi centang hijau tua.</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('developer')}
              className="rounded-full bg-[#677E8A] px-4 py-2 text-xs font-semibold text-[#0E1D21]"
            >
              Buka Dashboard Developer
            </button>
          </div>
        )}

        {currentUser.developerStatus === 'pending' && (
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#E0B4B2]/25 bg-[#622347]/35 p-4 text-sm text-[#E0B4B2]">
            <Clock className="h-5 w-5 shrink-0" />
            <span>
              Pengajuan studio <strong>{currentUser.studioName}</strong> sedang menunggu persetujuan Owner.
            </span>
          </div>
        )}

        {(currentUser.developerStatus === 'none' || currentUser.developerStatus === 'rejected') && (
          <form onSubmit={handleApplyDev} className="mt-4 space-y-4">
            {currentUser.developerStatus === 'rejected' && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-[#E0B4B2]/35 bg-[#622347]/45 p-3.5 text-xs text-white">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E0B4B2]" />
                <div>
                  <p className="font-semibold">Pengajuan sebelumnya ditolak Owner:</p>
                  <p className="mt-0.5 text-[#E0B4B2]">
                    {currentUser.rejectionReason || 'Lengkapi profil GitHub dan bio studio dengan jelas.'}
                  </p>
                </div>
              </div>
            )}

            {formError && (
              <p className="rounded-xl bg-[#622347]/50 px-3.5 py-2 text-xs text-white">{formError}</p>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#E0B4B2]">Nama Studio *</label>
                <input
                  type="text"
                  value={studioName}
                  onChange={(e) => setStudioName(e.target.value)}
                  placeholder="Contoh: HowKeJaa Studio"
                  className="w-full rounded-2xl border border-[#E0B4B2]/20 bg-[#0E1D21]/90 px-4 py-2.5 text-sm text-white focus:border-[#677E8A] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#E0B4B2]">Nama GitHub *</label>
                <div className="flex items-center gap-2 rounded-2xl border border-[#E0B4B2]/20 bg-[#0E1D21]/90 px-4 py-2.5 focus-within:border-[#677E8A]">
                  <Github className="h-4 w-4 text-[#677E8A]" />
                  <input
                    type="text"
                    value={githubUsername}
                    onChange={(e) => setGithubUsername(e.target.value)}
                    placeholder="username-github"
                    className="w-full bg-transparent text-sm text-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#E0B4B2]">Bio Developer / Studio *</label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Ceritakan singkat fokus aplikasi yang kamu bangun..."
                className="w-full rounded-2xl border border-[#E0B4B2]/20 bg-[#0E1D21]/90 px-4 py-2.5 text-sm text-white focus:border-[#677E8A] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="rounded-full bg-[#677E8A] px-6 py-2.5 text-sm font-semibold text-[#0E1D21] shadow-lg transition hover:brightness-110"
            >
              Ajukan Aktivasi Developer
            </button>
          </form>
        )}
      </section>

      {/* Aplikasi Tersimpan & Riwayat Unduhan */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-3">
          <h3 className="text-base font-bold text-white">Aplikasi Tersimpan ({bookmarkedApps.length})</h3>
          {bookmarkedApps.length === 0 ? (
            <div className="depth-surface rounded-2xl p-5 text-xs text-[#ABAFB5]">
              Belum ada aplikasi yang disimpan.
            </div>
          ) : (
            <div className="grid gap-3">
              {bookmarkedApps.map((app) => (
                <AppCard key={app.id} app={app} onOpenDetail={onOpenDetail} />
              ))}
            </div>
          )}
        </section>

        <section className="space-y-3">
          <h3 className="text-base font-bold text-white">Riwayat Unduhan ({downloadedApps.length})</h3>
          {downloadedApps.length === 0 ? (
            <div className="depth-surface rounded-2xl p-5 text-xs text-[#ABAFB5]">
              Belum ada riwayat unduhan pada akun ini.
            </div>
          ) : (
            <div className="grid gap-3">
              {downloadedApps.map((app) => (
                <AppCard key={app.id} app={app} onOpenDetail={onOpenDetail} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
