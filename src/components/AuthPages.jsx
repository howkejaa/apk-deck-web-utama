import React, { useState } from 'react';
import { Lock, Mail, User, ShieldCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function AuthPages({ mode, onSwitchMode, onSubmitAuth }) {
  const isRegister = mode === 'register';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password.trim() || (isRegister && !name.trim())) {
      setError('Lengkapi seluruh kolom yang diminta sebelum melanjutkan.');
      return;
    }
    onSubmitAuth({
      isRegister,
      name: name.trim() || email.split('@')[0],
      email: email.trim(),
    });
  };

  return (
    <div className="page-enter mx-auto max-w-md py-6">
      <div className="depth-elevated rounded-[32px] p-6 sm:p-8">
        <div className="mb-6 flex flex-col items-center text-center">
          <BrandLogo size="lg" />
          <h1 className="mt-4 text-2xl font-bold text-white">
            {isRegister ? 'Buat Akun APKDECK' : 'Masuk ke APKDECK'}
          </h1>
          <p className="mt-1.5 text-sm text-[#ABAFB5]">
            {isRegister
              ? 'Daftar gratis untuk menyimpan aplikasi, mengunduh rilis, atau mengajukan akun developer.'
              : 'Masuk untuk mengakses katalog, profil, dashboard developer, atau panel owner.'}
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-2xl border border-[#E0B4B2]/35 bg-[#622347]/45 px-4 py-3 text-xs text-white">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#E0B4B2]">Nama Pengguna</label>
              <div className="flex items-center gap-2.5 rounded-2xl border border-[#E0B4B2]/20 bg-[#0E1D21]/90 px-3.5 py-2.5 focus-within:border-[#677E8A]">
                <User className="h-4 w-4 text-[#677E8A]" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Keja"
                  className="w-full bg-transparent text-sm text-white placeholder-[#ABAFB5]/45 focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#E0B4B2]">Alamat Email</label>
            <div className="flex items-center gap-2.5 rounded-2xl border border-[#E0B4B2]/20 bg-[#0E1D21]/90 px-3.5 py-2.5 focus-within:border-[#677E8A]">
              <Mail className="h-4 w-4 text-[#677E8A]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full bg-transparent text-sm text-white placeholder-[#ABAFB5]/45 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#E0B4B2]">Kata Sandi</label>
            <div className="flex items-center gap-2.5 rounded-2xl border border-[#E0B4B2]/20 bg-[#0E1D21]/90 px-3.5 py-2.5 focus-within:border-[#677E8A]">
              <Lock className="h-4 w-4 text-[#677E8A]" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full bg-transparent text-sm text-white placeholder-[#ABAFB5]/45 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#677E8A] py-3 text-sm font-semibold text-[#0E1D21] shadow-lg transition hover:brightness-110"
          >
            {isRegister ? 'Daftar Sekarang' : 'Masuk Sekarang'}
          </button>
        </form>

        {/* Pintasan Uji Cepat Role Owner / User */}
        <div className="mt-5 rounded-2xl border border-[#E0B4B2]/15 bg-[#0E1D21]/75 p-3.5 text-xs text-[#ABAFB5]">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-[#E0B4B2]">
              <ShieldCheck className="h-4 w-4" />
              <span>Akses Cepat Pratinjau Owner:</span>
            </span>
            <button
              type="button"
              onClick={() =>
                onSubmitAuth({
                  isRegister: false,
                  name: 'HowKeJaa (Owner)',
                  email: 'owner@apkdeck.id',
                  forceOwner: true,
                })
              }
              className="rounded-full bg-[#622347] px-3 py-1 font-medium text-white transition hover:brightness-110"
            >
              Masuk Owner
            </button>
          </div>
        </div>

        <div className="mt-5 text-center text-xs text-[#ABAFB5]">
          {isRegister ? 'Sudah punya akun?' : 'Belum punya akun?'}{' '}
          <button
            type="button"
            onClick={() => onSwitchMode(isRegister ? 'login' : 'register')}
            className="font-semibold text-[#E0B4B2] underline-offset-4 hover:underline"
          >
            {isRegister ? 'Masuk di sini' : 'Daftar gratis'}
          </button>
        </div>
      </div>
    </div>
  );
}
