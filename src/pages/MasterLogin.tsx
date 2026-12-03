import React, { useState } from 'react';
import { ShieldCheck, Lock, LogIn, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { masterApiFetch, setMasterToken } from '../lib/api';
import { mt, type MasterLang } from '../lib/i18n';
import { LanguageSwitcher } from '../components/LanguageSwitcher';

export interface MasterProfile {
  id: number;
  username: string;
  inviteCode: string;
  status: string;
  lastLoginAt: string | null;
  createdAt: string;
}

export function MasterLogin({
  lang,
  onChangeLang,
  onAuthenticated,
}: {
  lang: MasterLang;
  onChangeLang: (next: MasterLang) => void;
  onAuthenticated: (master: MasterProfile) => void;
}) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!username.trim() || !password) {
      setError(mt(lang, 'enterUsernamePasswordErr'));
      return;
    }
    setSubmitting(true);
    try {
      const res = await masterApiFetch<{ token: string; master: MasterProfile }>(
        '/api/master/login',
        {
          method: 'POST',
          body: JSON.stringify({
            username: username.trim(),
            password,
          }),
        }
      );
      setMasterToken(res.token);
      onAuthenticated(res.master);
    } catch (err: any) {
      setError(err?.message || mt(lang, 'loginFailedErr'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F5F7] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-[420px] flex justify-end mb-3">
        <LanguageSwitcher lang={lang} onChange={onChangeLang} variant="light" />
      </div>

      <div className="w-full max-w-[420px] bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden">
        <div className="wingo-gradient px-6 pt-7 pb-6 text-center text-white">
          <div className="inline-flex items-center justify-center gap-2.5 mb-3">
            <span className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </span>
            <span className="text-2xl font-extrabold tracking-tight font-display">WinGo777</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">{mt(lang, 'loginTitle')}</h1>
          <p className="text-xs text-white/90 mt-1">{mt(lang, 'loginSubtitle')}</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="flex items-start gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-700 font-medium">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {mt(lang, 'masterUsername')}
            </label>
            <input
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={mt(lang, 'enterUsername')}
              className="w-full h-12 px-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#F25C2A] focus:bg-white transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {mt(lang, 'password')}
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mt(lang, 'enterPassword')}
                className="w-full h-12 pl-4 pr-11 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#F25C2A] focus:bg-white transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? mt(lang, 'hidePassword') : mt(lang, 'showPassword')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 pt-0.5">
            <Lock className="w-3.5 h-3.5 text-slate-400" />
            <span>{mt(lang, 'adminIssuedCreds')}</span>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-12 rounded-2xl wingo-gradient text-white font-bold text-sm shadow-md shadow-orange-500/20 hover:opacity-95 active:scale-[0.99] transition flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            {submitting ? mt(lang, 'signingIn') : mt(lang, 'loginButton')}
          </button>

          <p className="text-center text-xs text-slate-500 pt-1">{mt(lang, 'noSelfReg')}</p>
        </form>
      </div>
    </div>
  );
}
