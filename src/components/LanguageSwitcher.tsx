import React from 'react';
import { Globe } from 'lucide-react';
import { MASTER_LANGUAGES, type MasterLang } from '../lib/i18n';

export function LanguageSwitcher({
  lang,
  onChange,
  variant = 'light',
}: {
  lang: MasterLang;
  onChange: (next: MasterLang) => void;
  variant?: 'light' | 'header';
}) {
  const isHeader = variant === 'header';

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-xl p-1 ${
        isHeader
          ? 'bg-white/15 border border-white/20 text-white'
          : 'bg-white border border-slate-200 text-slate-700 shadow-sm'
      }`}
    >
      <Globe className={`w-3.5 h-3.5 ml-1.5 mr-0.5 ${isHeader ? 'text-white/80' : 'text-slate-400'}`} />
      {MASTER_LANGUAGES.map((item) => {
        const active = lang === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => onChange(item.code)}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
              active
                ? isHeader
                  ? 'bg-white text-[#e23e1b] shadow-sm'
                  : 'wingo-gradient text-white shadow-sm'
                : isHeader
                ? 'text-white/85 hover:bg-white/15'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {item.short}
          </button>
        );
      })}
    </div>
  );
}
