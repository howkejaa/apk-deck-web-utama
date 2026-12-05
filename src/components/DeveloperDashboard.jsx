import React, { useState } from 'react';
import {
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Clock,
  Plus,
  Trash2,
  FileCheck2,
} from 'lucide-react';
import { CATEGORIES, MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_MB } from '../data/mockCatalog';
import VerifiedBadge from './VerifiedBadge';

export default function DeveloperDashboard({
  currentUser,
  apps,
  onNavigate,
  onSubmitNewApp,
}) {
  const [name, setName] = useState('');
  const [version, setVersion] = useState('1.0.0');
  const [format, setFormat] = useState('APK');
  const [category, setCategory] = useState('Tools');
  const [tagsText, setTagsText] = useState('');
  const [description, setDescription] = useState('');
  const [changelog, setChangelog] = useState('');
  const [logoFile, setLogoFile] = useState(null);
  const [appFile, setAppFile] = useState(null);
  const [screenshots, setScreenshots] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!currentUser) {
    return (
      <div className="page-enter depth-elevated rounded-[30px] p-8 text-center">
        <h2 className="text-xl font-bold text-white">Masuk ke Akun Developer</h2>
        <button
          type="button"
          onClick={() => onNavigate('login')}
          className="mt-4 rounded-full bg-[#677E8A] px-6 py-2.5 text-sm font-semibold text-[#0E1D21]"
        >
          Masuk Sekarang
        </button>
      </div>
    );
  }

  const canPublish =
    currentUser.developerStatus === 'approved' || currentUser.role === 'owner';

  if (!canPublish) {
    return (
      <div className="page-enter depth-elevated rounded-[30px] p-8 text-center">
        <h2 className="text-xl font-bold text-white">Akun Developer Belum Aktif</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#ABAFB5]">
          Ajukan aktivasi akun developer di halaman Profil (isi Nama Studio, Bio, dan GitHub) lalu tunggu persetujuan Owner.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className="mt-5 rounded-full bg-[#677E8A] px-6 py-2.5 text-sm font-semibold text-[#0E1D21]"
        >
          Ke Halaman Profil
        </button>
      </div>
    );
  }

  const myApps = apps.filter(
    (a) =>
      a.studioName === (currentUser.studioName || 'HowKeJaa Studio') ||
      a.developerHandle === currentUser.handle
  );

  const handleFileChange = (e) => {
    setErrorMsg('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrorMsg(`Ukuran file ${(file.size / (1024 * 1024)).toFixed(1)} MB melebihi batas maksimal ${MAX_FILE_SIZE_MB} MB.`);
      e.target.value = '';
      setAppFile(null);
      return;
    }
    setAppFile(file);
  };

  const handleScreenshotsChange = (e) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;
    setScreenshots((prev) => [...prev, ...selected].slice(0, 5));
  };

  const checklist = [
    { label: 'Nama APK & Versi', ok: Boolean(name.trim() && version.trim()) },
    { label: 'Logo APK', ok: Boolean(logoFile) },
    { label: 'Min. 2 Foto Pratinjau Dalam APK', ok: screenshots.length >= 2 },
    { label: 'File APK / WebAPK (≤ 70 MB)', ok: Boolean(appFile) },
    { label: 'Deskripsi, Kategori & Tag', ok: Boolean(description.trim() && tagsText.trim()) },
  ];

  const allReady = checklist.every((c) => c.ok);

  const handlePublish = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    if (!allReady) {
      setErrorMsg('Lengkapi seluruh syarat wajib (termasuk minimal 2 foto pratinjau dan file ≤ 70 MB) sebelum klik Publikasikan.');
      return;
    }

    const parsedTags = tagsText
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    onSubmitNewApp({
      name: name.trim(),
      version: version.trim(),
      studioName: currentUser.studioName || 'HowKeJaa Studio',
      developerVerified: true,
      developerHandle: currentUser.handle || '@howkejaa',
      format,
      sizeMb: Number((appFile.size / (1024 * 1024)).toFixed(1)) || 12.4,
      category,
      tags: parsedTags.length > 0 ? parsedTags : ['apkdeck'],
      description: description.trim(),
      changelog: changelog.trim() || 'Rilis perdana di APKDECK.',
      screenshots: screenshots.map((f, idx) => ({
        title: f.name || `Pratinjau ${idx + 1}`,
        tone: idx % 2 === 0 ? '#122E34' : '#622347',
      })),
    });

    setName('');
    setVersion('1.0.0');
    setTagsText('');
    setDescription('');
    setChangelog('');
    setLogoFile(null);
    setAppFile(null);
    setScreenshots([]);
    setSuccessMsg('Aplikasi berhasil dikirim ke antrean persetujuan Owner. Setelah disetujui, aplikasi otomatis tampil publik.');
  };

  return (
    <div className="page-enter space-y-6">
      <div className="depth-elevated flex flex-wrap items-center justify-between gap-4 rounded-[30px] p-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-white sm:text-2xl">
              {currentUser.studioName || 'HowKeJaa Studio'}
            </h1>
            <VerifiedBadge />
          </div>
          <p className="mt-1 text-xs text-[#ABAFB5]">
            Unggah paket .apk atau WebAPK (maksimal {MAX_FILE_SIZE_MB} MB) untuk ditinjau Owner sebelum rilis publik.
          </p>
        </div>

        <div className="flex gap-3">
          <div className="rounded-2xl border border-[#E0B4B2]/15 bg-[#0E1D21]/85 px-4 py-2.5 text-center">
            <p className="text-lg font-bold text-white">{myApps.length}</p>
            <p className="text-[11px] text-[#ABAFB5]">Total Aplikasi</p>
          </div>
          <div className="rounded-2xl border border-[#E0B4B2]/15 bg-[#0E1D21]/85 px-4 py-2.5 text-center">
            <p className="text-lg font-bold text-white">
              {myApps.reduce((acc, a) => acc + a.downloads, 0).toLocaleString('id-ID')}
            </p>
            <p className="text-[11px] text-[#ABAFB5]">Total Unduhan</p>
          </div>
        </div>
      </div>

      {/* Form Upload Aplikasi Baru */}
      <form onSubmit={handlePublish} className="depth-surface space-y-5 rounded-[30px] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-white">Unggah Aplikasi Baru</h2>
          <span className="rounded-full border border-[#E0B4B2]/20 bg-[#0E1D21] px-3 py-1 text-xs text-[#E0B4B2]">
            Format: APK & WebAPK · Maks. 70 MB
          </span>
        </div>

        {/* Indikator Kelengkapan Form */}
        <div className="flex flex-wrap gap-2">
          {checklist.map((item) => (
            <span
              key={item.label}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${
                item.ok
                  ? 'border-emerald-400/35 bg-[#14532D]/50 text-emerald-100'
                  : 'border-[#E0B4B2]/15 bg-[#0E1D21]/80 text-[#ABAFB5]/80'
              }`}
            >
              <FileCheck2 className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </span>
          ))}
        </div>

        {errorMsg && (
          <div className="rounded-2xl border border-[#E0B4B2]/35 bg-[#622347]/50 p-3.5 text-xs text-white">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="rounded-2xl border border-emerald-400/35 bg-[#14532D]/50 p-3.5 text-xs text-emerald-100">
            {successMsg}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-medium text-[#E0B4B2]">Nama APK *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: KJCAMERA Pro"
              className="w-full rounded-2xl border border-[#E0B4B2]/20 bg-[#0E1D21]/90 px-4 py-2.5 text-sm text-white focus:border-[#677E8A] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#E0B4B2]">Versi APK *</label>
            <input
              type="text"
              value={version}
              onChange={(e) => setVersion(e.target.value)}
              placeholder="1.0.0"
              className="w-full rounded-2xl border border-[#E0B4B2]/20 bg-[#0E1D21]/90 px-4 py-2.5 text-sm text-white focus:border-[#677E8A] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#E0B4B2]">Jenis Paket *</label>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="w-full rounded-2xl border border-[#E0B4B2]/20 bg-[#0E1D21]/90 px-4 py-2.5 text-sm text-white focus:border-[#677E8A] focus:outline-none"
            >
              <option value="APK">APK (.apk)</option>
              <option value="WebAPK">WebAPK</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#E0B4B2]">Kategori *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-2xl border border-[#E0B4B2]/20 bg-[#0E1D21]/90 px-4 py-2.5 text-sm text-white focus:border-[#677E8A] focus:outline-none"
            >
              {CATEGORIES.filter((c) => c !== 'Semua').map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#E0B4B2]">Tag APK (pisah koma) *</label>
            <input
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="kamera, ringan, offline"
              className="w-full rounded-2xl border border-[#E0B4B2]/20 bg-[#0E1D21]/90 px-4 py-2.5 text-sm text-white focus:border-[#677E8A] focus:outline-none"
            />
          </div>
        </div>

        {/* Upload Logo & File APK/WebAPK */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-dashed border-[#E0B4B2]/25 bg-[#0E1D21]/75 p-4">
            <label className="block text-xs font-medium text-[#E0B4B2]">Logo APK (PNG/JPG/WEBP) *</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
              className="mt-2 block w-full text-xs text-[#ABAFB5]"
            />
            {logoFile && (
              <p className="mt-1.5 text-xs text-emerald-300">Terpilih: {logoFile.name}</p>
            )}
          </div>

          <div className="rounded-2xl border border-dashed border-[#E0B4B2]/25 bg-[#0E1D21]/75 p-4">
            <label className="block text-xs font-medium text-[#E0B4B2]">
              File Aplikasi (.apk atau paket WebAPK, maks. 70 MB) *
            </label>
            <input
              type="file"
              accept=".apk,.zip,.webapk,application/vnd.android.package-archive"
              onChange={handleFileChange}
              className="mt-2 block w-full text-xs text-[#ABAFB5]"
            />
            {appFile && (
              <p className="mt-1.5 text-xs text-emerald-300">
                {appFile.name} ({(appFile.size / (1024 * 1024)).toFixed(1)} MB)
              </p>
            )}
          </div>
        </div>

        {/* Upload Minimal 2 Foto Pratinjau Dalam APK */}
        <div className="rounded-2xl border border-dashed border-[#E0B4B2]/25 bg-[#0E1D21]/75 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-medium text-[#E0B4B2]">
              Foto Pratinjau Dalam APK (Minimal 2 Gambar, Maksimal 5) *
            </label>
            <span className="text-xs text-[#ABAFB5]">{screenshots.length} / 2 minimal terpenuhi</span>
          </div>

          <label className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#122E34] px-4 py-2 text-xs font-medium text-white hover:brightness-110">
            <Plus className="h-3.5 w-3.5" />
            <span>Tambah Foto Pratinjau</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleScreenshotsChange}
              className="hidden"
            />
          </label>

          {screenshots.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {screenshots.map((f, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E0B4B2]/20 bg-[#122E34] px-3 py-1 text-xs text-white"
                >
                  <span className="max-w-[160px] truncate">{f.name}</span>
                  <button
                    type="button"
                    onClick={() => setScreenshots((prev) => prev.filter((_, i) => i !== idx))}
                    className="text-[#E0B4B2] hover:text-white"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#E0B4B2]">Deskripsi APK *</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan fungsi utama, keunggulan, dan kebutuhan perangkat..."
              className="w-full rounded-2xl border border-[#E0B4B2]/20 bg-[#0E1D21]/90 px-4 py-2.5 text-sm text-white focus:border-[#677E8A] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#E0B4B2]">Catatan Pembaruan / Versi</label>
            <textarea
              rows={3}
              value={changelog}
              onChange={(e) => setChangelog(e.target.value)}
              placeholder="Apa yang baru pada versi ini..."
              className="w-full rounded-2xl border border-[#E0B4B2]/20 bg-[#0E1D21]/90 px-4 py-2.5 text-sm text-white focus:border-[#677E8A] focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition ${
            allReady
              ? 'bg-[#677E8A] text-[#0E1D21] hover:brightness-110'
              : 'bg-[#122E34] text-[#ABAFB5]/60'
          }`}
        >
          <UploadCloud className="h-4 w-4" />
          <span>Publikasikan (Menunggu Persetujuan Owner)</span>
        </button>
      </form>

      {/* Daftar Status Aplikasi Milik Developer */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-white">Daftar Aplikasi Studio</h2>
        <div className="space-y-3">
          {myApps.map((app) => (
            <div
              key={app.id}
              className="depth-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-semibold text-white">{app.name}</h3>
                  <span className="text-xs text-[#ABAFB5]">v{app.version} · {app.format}</span>
                </div>
                {app.status === 'rejected' && (
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#E0B4B2]">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>Ditolak Owner: {app.rejectionReason}</span>
                  </p>
                )}
              </div>

              <div>
                {app.status === 'approved' && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#14532D] px-3 py-1 text-xs font-medium text-emerald-100">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Tayang Publik</span>
                  </span>
                )}
                {app.status === 'pending' && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#622347]/60 px-3 py-1 text-xs font-medium text-[#E0B4B2]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Menunggu Owner</span>
                  </span>
                )}
                {app.status === 'rejected' && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#622347] px-3 py-1 text-xs font-medium text-white">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>Perlu Revisi</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
