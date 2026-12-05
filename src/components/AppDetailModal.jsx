import React, { useState } from 'react';
import {
  X,
  Download,
  Bookmark,
  Flag,
  CheckCircle2,
  History,
  Image as ImageIcon,
} from 'lucide-react';
import VerifiedBadge from './VerifiedBadge';

export default function AppDetailModal({
  app,
  onClose,
  onDownloadApp,
  isBookmarked,
  onToggleBookmark,
  onReportApp,
}) {
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportSent, setReportSent] = useState(false);

  if (!app) return null;

  const handleSendReport = (e) => {
    e.preventDefault();
    if (!reportReason.trim()) return;
    onReportApp(app, reportReason.trim());
    setReportSent(true);
    setReportReason('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <div
        className="fixed inset-0 bg-[#040B0D]/85 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="depth-elevated page-enter relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[32px] p-5 sm:p-7">
        {/* Header Detail: Logo APK, Nama APK, Nama Studio, Versi, Tag */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E0B4B2]/15 pb-5">
          <div className="flex items-center gap-4">
            <div
              style={{ backgroundColor: app.iconBg || '#122E34' }}
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[24px] border border-[#E0B4B2]/30 text-2xl font-bold text-white shadow-xl"
            >
              {app.iconLabel || app.name.slice(0, 2).toUpperCase()}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold text-white sm:text-2xl">{app.name}</h2>
                <span className="rounded-full border border-[#E0B4B2]/20 bg-[#0E1D21] px-3 py-0.5 text-xs font-medium text-[#E0B4B2]">
                  v{app.version}
                </span>
                <span className="rounded-full bg-[#122E34] px-3 py-0.5 text-xs font-semibold text-white">
                  {app.format}
                </span>
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-[#ABAFB5]">{app.studioName}</span>
                {app.developerVerified && <VerifiedBadge />}
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-[#0E1D21] px-2.5 py-0.5 text-xs text-[#E0B4B2]">
                  {app.category}
                </span>
                {(app.tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#E0B4B2]/15 px-2.5 py-0.5 text-xs text-[#ABAFB5]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E0B4B2]/20 bg-[#0E1D21] text-[#ABAFB5] transition hover:text-white"
            aria-label="Tutup detail aplikasi"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Bar Aksi Utama: Button Download, Bookmark, Report */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onDownloadApp(app)}
              className="inline-flex items-center gap-2 rounded-full bg-[#677E8A] px-6 py-3 text-sm font-semibold text-[#0E1D21] shadow-lg transition hover:brightness-110"
            >
              <Download className="h-4 w-4" />
              <span>Download {app.format} ({app.sizeMb} MB)</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark(app.id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-3 text-xs font-medium transition ${
                isBookmarked
                  ? 'border-[#677E8A] bg-[#122E34] text-white'
                  : 'border-[#E0B4B2]/20 bg-[#0E1D21]/85 text-[#ABAFB5] hover:text-white'
              }`}
            >
              <Bookmark className="h-4 w-4" />
              <span>{isBookmarked ? 'Tersimpan' : 'Simpan'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setReportOpen(!reportOpen);
              setReportSent(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E0B4B2]/20 bg-[#0E1D21]/80 px-3.5 py-2 text-xs text-[#E0B4B2] transition hover:bg-[#622347]/50"
          >
            <Flag className="h-3.5 w-3.5" />
            <span>Report</span>
          </button>
        </div>

        {/* Form Report Jika Dibuka */}
        {reportOpen && (
          <form
            onSubmit={handleSendReport}
            className="mt-4 rounded-2xl border border-[#E0B4B2]/25 bg-[#0E1D21]/90 p-4"
          >
            {reportSent ? (
              <p className="flex items-center gap-2 text-xs text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>Laporan terkirim ke Dashboard Owner untuk ditinjau.</span>
              </p>
            ) : (
              <div className="space-y-2.5">
                <label className="block text-xs font-medium text-[#E0B4B2]">
                  Alasan Pelaporan Aplikasi
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value)}
                    placeholder="Contoh: File rusak, duplikat, atau melanggar ketentuan"
                    className="flex-1 rounded-full border border-[#E0B4B2]/20 bg-[#122E34]/80 px-4 py-2 text-xs text-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#622347] px-4 py-2 text-xs font-semibold text-white"
                  >
                    Kirim
                  </button>
                </div>
              </div>
            )}
          </form>
        )}

        {/* Pratinjau Foto Dalam APK (Minimal 2) */}
        <div className="mt-6 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <ImageIcon className="h-4 w-4 text-[#677E8A]" />
            <span>Pratinjau Tampilan Aplikasi</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {(app.screenshots || []).map((shot, idx) => (
              <div
                key={idx}
                style={{ backgroundColor: shot.tone || '#122E34' }}
                className="flex h-40 flex-col justify-between rounded-2xl border border-[#E0B4B2]/20 p-4 shadow-inner"
              >
                <span className="w-fit rounded-full bg-[#0E1D21]/80 px-2.5 py-0.5 text-[11px] text-[#E0B4B2]">
                  Layar {idx + 1}
                </span>
                <p className="text-xs font-medium leading-snug text-white">{shot.title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Deskripsi APK & Riwayat Versi */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[#E0B4B2]/15 bg-[#0E1D21]/80 p-4 md:col-span-2">
            <h3 className="text-sm font-semibold text-white">Deskripsi Aplikasi</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#ABAFB5]">{app.description}</p>
          </div>

          <div className="rounded-2xl border border-[#E0B4B2]/15 bg-[#0E1D21]/80 p-4">
            <div className="flex items-center gap-1.5 text-sm font-semibold text-white">
              <History className="h-4 w-4 text-[#677E8A]" />
              <span>Catatan Versi v{app.version}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#ABAFB5]">
              {app.changelog || 'Rilis stabil terbaru siap diunduh.'}
            </p>
            <p className="mt-3 text-xs text-[#E0B4B2]">
              Total Unduhan: {app.downloads.toLocaleString('id-ID')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
