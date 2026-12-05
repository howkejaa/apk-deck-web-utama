import React, { useState } from 'react';

/**
 * Slot logo tunggal gabungan (logo + teks APKDECK menyatu).
 * Letakkan file gambarmu di /public/logo-apkdeck.png agar otomatis tampil tanpa teks ganda.
 */
export default function BrandLogo({ size = 'md', onClick }) {
  const [imgFailed, setImgFailed] = useState(false);

  const heightClass = size === 'lg' ? 'h-12' : 'h-9';

  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center focus:outline-none"
      aria-label="Beranda APKDECK"
    >
      {!imgFailed ? (
        <img
          src="/logo-apkdeck.png"
          alt="APKDECK"
          onError={() => setImgFailed(true)}
          className={`${heightClass} w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]`}
        />
      ) : (
        <div
          className={`${heightClass} inline-flex items-center gap-2 rounded-full border border-[#E0B4B2]/25 bg-[#0E1D21]/90 px-3.5 text-xs font-medium tracking-wide text-[#ABAFB5] shadow-inner`}
          title="Taruh file logo+teks APKDECK di public/logo-apkdeck.png"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#677E8A]" />
          <span>Slot Logo APKDECK</span>
        </div>
      )}
    </button>
  );
}
