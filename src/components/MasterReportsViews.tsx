import React, { useCallback, useEffect, useState } from 'react';
import {
  Search,
  RefreshCw,
  ShieldAlert,
  ChevronLeft,
  ChevronRight,
  Calendar,
} from 'lucide-react';
import { masterApiFetch } from '../lib/api';
import {
  formatGameMode,
  formatMasterDate,
  formatMasterMoney,
  formatStatusLabel,
  mt,
  type MasterLang,
} from '../lib/i18n';

interface PaginationInfo {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

function PaginationBar({
  lang,
  pagination,
  onPageChange,
}: {
  lang: MasterLang;
  pagination: PaginationInfo;
  onPageChange: (p: number) => void;
}) {
  return (
    <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50/50 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
      <div>
        {mt(lang, 'showingPage')} <strong className="text-slate-900">{pagination.page}</strong>{' '}
        {mt(lang, 'of')} <strong className="text-slate-900">{pagination.totalPages}</strong> ·{' '}
        <span className="font-mono-num">{pagination.total}</span> {mt(lang, 'totalRecords')}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={pagination.page <= 1}
          onClick={() => onPageChange(pagination.page - 1)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 font-semibold cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          {mt(lang, 'previous')}
        </button>
        <button
          type="button"
          disabled={pagination.page >= pagination.totalPages}
          onClick={() => onPageChange(pagination.page + 1)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 font-semibold cursor-pointer"
        >
          {mt(lang, 'next')}
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

function StatusPill({ lang, status }: { lang: MasterLang; status: string }) {
  const cls =
    status === 'active' || status === 'won' || status === 'settled'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : status === 'pending' || status === 'disabled'
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : status === 'lost' || status === 'suspended'
      ? 'bg-rose-50 text-rose-700 border-rose-200'
      : 'bg-slate-100 text-slate-600 border-slate-200';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase border ${cls}`}>
      {formatStatusLabel(lang, status)}
    </span>
  );
}

function WinningBadge({
  winningNumber,
  winningColors,
  winningSize,
}: {
  winningNumber: number | null;
  winningColors: unknown;
  winningSize: string | null;
}) {
  if (winningNumber === null || winningNumber === undefined) {
    return <span className="text-slate-400">-</span>;
  }
  const colors = Array.isArray(winningColors) ? (winningColors as string[]) : [];
  const primaryColor = colors[0] || '';
  const dotCls =
    primaryColor === 'green'
      ? 'bg-emerald-500 text-white'
      : primaryColor === 'red'
      ? 'bg-rose-500 text-white'
      : 'bg-violet-500 text-white';

  return (
    <div className="inline-flex items-center gap-2">
      <span className={`w-6 h-6 rounded-full inline-flex items-center justify-center text-xs font-extrabold font-mono-num ${dotCls}`}>
        {winningNumber}
      </span>
      <span className="text-xs font-semibold text-slate-700 capitalize">
        {colors.join(' + ')} {winningSize ? `· ${winningSize}` : ''}
      </span>
    </div>
  );
}

/* =========================================================================
   1. CUSTOMER FINANCIAL REPORTS (READ ONLY)
   ========================================================================= */
export function FinancialReportsSection({ lang }: { lang: MasterLang }) {
  const [preset, setPreset] = useState<'today' | 'yesterday' | '7d' | '30d' | 'custom' | 'all'>('30d');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<{
    currency: string;
    summary: {
      totalDepositsCompleted: number;
      completedDepositCount: number;
      totalWithdrawalsCompleted: number;
      completedWithdrawalCount: number;
      totalWithdrawalsPending: number;
      pendingWithdrawalCount: number;
      totalBettingAmount: number;
      totalBettingPayouts: number;
      netGamingResult: number;
      totalBetsCount: number;
      pendingBetsCount: number;
      wonBetsCount: number;
      lostBetsCount: number;
      refundedBetsCount: number;
    };
    customers: {
      username: string;
      status: string;
      registeredAt: string;
      attributedAt: string;
      totalDeposits: number;
      totalWithdrawalsCompleted: number;
      totalWithdrawalsPending: number;
      totalBettingAmount: number;
      totalBettingPayouts: number;
    }[];
    pagination: PaginationInfo;
  } | null>(null);

  const loadReport = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        preset,
        page: String(page),
        pageSize: '20',
      });
      if (preset === 'custom') {
        if (from) params.set('from', from);
        if (to) params.set('to', to);
      }
      if (search.trim()) params.set('search', search.trim());
      const res = await masterApiFetch<NonNullable<typeof report>>(
        `/api/master/reports/financial?${params.toString()}`
      );
      setReport(res);
    } catch (err: any) {
      setError(err?.message || mt(lang, 'loadError'));
    } finally {
      setLoading(false);
    }
  }, [preset, from, to, search, page, lang]);

  useEffect(() => {
    loadReport();
  }, [loadReport]);

  const currency = report?.currency || 'USD';
  const s = report?.summary;
  const presets: { key: typeof preset; label: string }[] = [
    { key: 'today', label: mt(lang, 'presetToday') },
    { key: 'yesterday', label: mt(lang, 'presetYesterday') },
    { key: '7d', label: mt(lang, 'preset7d') },
    { key: '30d', label: mt(lang, 'preset30d') },
    { key: 'all', label: mt(lang, 'presetAll') },
    { key: 'custom', label: mt(lang, 'presetCustom') },
  ];

  return (
    <div className="space-y-5">
      <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex items-start gap-2.5 text-xs text-amber-900">
        <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <span className="font-medium">{mt(lang, 'readOnlyPolicyNotice')}</span>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{mt(lang, 'financialReportsTitle')}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{mt(lang, 'financialReportsSubtitle')}</p>
          </div>
          <button
            type="button"
            onClick={loadReport}
            className="h-9 px-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            {mt(lang, 'refresh')}
          </button>
        </div>

        {/* Presets & Search */}
        <div className="flex flex-wrap items-center gap-2">
          {presets.map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => {
                setPreset(p.key);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                preset === p.key
                  ? 'wingo-gradient text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {preset === 'custom' && (
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>{mt(lang, 'fromDate')}</span>
                <input
                  type="date"
                  value={from}
                  onChange={(e) => {
                    setFrom(e.target.value);
                    setPage(1);
                  }}
                  className="h-9 px-2.5 rounded-xl border border-slate-200 text-xs bg-white"
                />
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <span>{mt(lang, 'toDate')}</span>
                <input
                  type="date"
                  value={to}
                  onChange={(e) => {
                    setTo(e.target.value);
                    setPage(1);
                  }}
                  className="h-9 px-2.5 rounded-xl border border-slate-200 text-xs bg-white"
                />
              </div>
            </div>
          )}

          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={mt(lang, 'searchUsernamePlaceholder')}
              className="w-full h-9 pl-9 pr-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-[#F25C2A]"
            />
          </div>
        </div>

        {/* Summary Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5 pt-1">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="text-[11px] font-semibold text-slate-500">{mt(lang, 'customerDeposits')}</div>
            <div className="text-lg font-extrabold text-emerald-600 font-mono-num mt-1">
              {formatMasterMoney(lang, s?.totalDepositsCompleted ?? 0, currency)}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              {s?.completedDepositCount ?? 0} {mt(lang, 'completedCountLabel')}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="text-[11px] font-semibold text-slate-500">{mt(lang, 'customerWithdrawals')}</div>
            <div className="text-lg font-extrabold text-slate-900 font-mono-num mt-1">
              {formatMasterMoney(lang, s?.totalWithdrawalsCompleted ?? 0, currency)}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              {s?.completedWithdrawalCount ?? 0} {mt(lang, 'completedCountLabel')}
            </div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
            <div className="text-[11px] font-semibold text-amber-700">{mt(lang, 'pendingWithdrawals')}</div>
            <div className="text-lg font-extrabold text-amber-700 font-mono-num mt-1">
              {formatMasterMoney(lang, s?.totalWithdrawalsPending ?? 0, currency)}
            </div>
            <div className="text-[11px] text-amber-600 mt-0.5">
              {s?.pendingWithdrawalCount ?? 0} {mt(lang, 'pendingCountLabel')}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="text-[11px] font-semibold text-slate-500">{mt(lang, 'bettingAmount')}</div>
            <div className="text-lg font-extrabold text-[#F25C2A] font-mono-num mt-1">
              {formatMasterMoney(lang, s?.totalBettingAmount ?? 0, currency)}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              {s?.totalBetsCount ?? 0} {mt(lang, 'betsCountLabel')}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="text-[11px] font-semibold text-slate-500">{mt(lang, 'bettingPayouts')}</div>
            <div className="text-lg font-extrabold text-indigo-600 font-mono-num mt-1">
              {formatMasterMoney(lang, s?.totalBettingPayouts ?? 0, currency)}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              {s?.wonBetsCount ?? 0} {mt(lang, 'wonCountLabel')}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="text-[11px] font-semibold text-slate-500">{mt(lang, 'netGamingResult')}</div>
            <div className="text-lg font-extrabold text-slate-900 font-mono-num mt-1">
              {formatMasterMoney(lang, s?.netGamingResult ?? 0, currency)}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              {s?.pendingBetsCount ?? 0} {mt(lang, 'pendingCountLabel')}
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs text-rose-700 font-medium">
          {error}
        </div>
      )}

      {/* Per-Customer Aggregated Financial Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-5">{mt(lang, 'colUsername')}</th>
                <th className="py-3.5 px-5">{mt(lang, 'colStatus')}</th>
                <th className="py-3.5 px-5 text-right">{mt(lang, 'colTotalDeposits')}</th>
                <th className="py-3.5 px-5 text-right">{mt(lang, 'colTotalWithdrawals')}</th>
                <th className="py-3.5 px-5 text-right">{mt(lang, 'colPendingWithdrawals')}</th>
                <th className="py-3.5 px-5 text-right">{mt(lang, 'colTotalBetting')}</th>
                <th className="py-3.5 px-5 text-right">{mt(lang, 'colTotalPayouts')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loading && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-xs text-slate-400">
                    {mt(lang, 'loading')}
                  </td>
                </tr>
              )}
              {!loading && (!report?.customers || report.customers.length === 0) && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-xs text-slate-400">
                    {mt(lang, 'noCustomersMatch')}
                  </td>
                </tr>
              )}
              {!loading &&
                report?.customers.map((c, i) => (
                  <tr key={`${c.username}-${i}`} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-5 font-semibold text-slate-900">{c.username}</td>
                    <td className="py-3.5 px-5">
                      <StatusPill lang={lang} status={c.status} />
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono-num font-semibold text-emerald-600">
                      {formatMasterMoney(lang, c.totalDeposits, currency)}
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono-num font-semibold text-slate-900">
                      {formatMasterMoney(lang, c.totalWithdrawalsCompleted, currency)}
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono-num font-semibold text-amber-600">
                      {formatMasterMoney(lang, c.totalWithdrawalsPending, currency)}
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono-num font-semibold text-[#F25C2A]">
                      {formatMasterMoney(lang, c.totalBettingAmount, currency)}
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono-num font-semibold text-indigo-600">
                      {formatMasterMoney(lang, c.totalBettingPayouts, currency)}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        {report?.pagination && <PaginationBar lang={lang} pagination={report.pagination} onPageChange={setPage} />}
      </div>
    </div>
  );
}

/* =========================================================================
   2. REGISTERED CUSTOMERS SECTION
   ========================================================================= */
export function CustomersSection({ lang }: { lang: MasterLang }) {
  const [search, setSearch] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [sortKey, setSortKey] = useState<'attributedAt:desc' | 'registeredAt:desc' | 'username:asc' | 'totalDeposits:desc' | 'totalWithdrawals:desc' | 'totalBetting:desc'>('attributedAt:desc');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<{
    currency: string;
    items: {
      username: string;
      status: string;
      registeredAt: string;
      attributedAt: string;
      totalDeposits: number;
      totalWithdrawals: number;
      totalBetting: number;
    }[];
    pagination: PaginationInfo;
  } | null>(null);

  const loadCustomers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [sortBy, sortDir] = sortKey.split(':');
      const params = new URLSearchParams({
        sortBy,
        sortDir,
        page: String(page),
        pageSize: '20',
      });
      if (search.trim()) params.set('search', search.trim());
      if (from) params.set('from', from);
      if (to) params.set('to', to);
      const res = await masterApiFetch<NonNullable<typeof data>>(
        `/api/master/customers?${params.toString()}`
      );
      setData(res);
    } catch (err: any) {
      setError(err?.message || mt(lang, 'loadError'));
    } finally {
      setLoading(false);
    }
  }, [search, from, to, sortKey, page, lang]);

  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]);

  const currency = data?.currency || 'USD';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-100 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900">{mt(lang, 'registeredCustomersTitle')}</h2>
          <button
            type="button"
            onClick={loadCustomers}
            className="h-9 px-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            {mt(lang, 'refresh')}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={mt(lang, 'searchUsernamePlaceholder')}
              className="w-full h-9 pl-9 pr-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-[#F25C2A]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span>{mt(lang, 'fromDate')}</span>
            <input
              type="date"
              value={from}
              onChange={(e) => {
                setFrom(e.target.value);
                setPage(1);
              }}
              className="h-9 px-2.5 rounded-xl border border-slate-200 bg-white"
            />
            <span>{mt(lang, 'toDate')}</span>
            <input
              type="date"
              value={to}
              onChange={(e) => {
                setTo(e.target.value);
                setPage(1);
              }}
              className="h-9 px-2.5 rounded-xl border border-slate-200 bg-white"
            />
          </div>

          <select
            value={sortKey}
            onChange={(e) => {
              setSortKey(e.target.value as typeof sortKey);
              setPage(1);
            }}
            className="h-9 px-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700"
          >
            <option value="attributedAt:desc">{mt(lang, 'sortAttributedDesc')}</option>
            <option value="registeredAt:desc">{mt(lang, 'sortRegisteredDesc')}</option>
            <option value="username:asc">{mt(lang, 'sortUsernameAsc')}</option>
            <option value="totalDeposits:desc">{mt(lang, 'sortDepositsDesc')}</option>
            <option value="totalWithdrawals:desc">{mt(lang, 'sortWithdrawalsDesc')}</option>
            <option value="totalBetting:desc">{mt(lang, 'sortBettingDesc')}</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="m-4 rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs text-rose-700">
          {error}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[820px]">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3.5 px-5">{mt(lang, 'colUsername')}</th>
              <th className="py-3.5 px-5">{mt(lang, 'colRegisteredAt')}</th>
              <th className="py-3.5 px-5">{mt(lang, 'colAttributedAt')}</th>
              <th className="py-3.5 px-5">{mt(lang, 'colStatus')}</th>
              <th className="py-3.5 px-5 text-right">{mt(lang, 'colTotalDeposits')}</th>
              <th className="py-3.5 px-5 text-right">{mt(lang, 'colTotalWithdrawals')}</th>
              <th className="py-3.5 px-5 text-right">{mt(lang, 'colTotalBetting')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {loading && (
              <tr>
                <td colSpan={7} className="py-10 text-center text-xs text-slate-400">
                  {mt(lang, 'loading')}
                </td>
              </tr>
            )}
            {!loading && (!data?.items || data.items.length === 0) && (
              <tr>
                <td colSpan={7} className="py-10 text-center text-xs text-slate-400">
                  {search || from || to ? mt(lang, 'noCustomersMatch') : mt(lang, 'noCustomersYet')}
                </td>
              </tr>
            )}
            {!loading &&
              data?.items.map((c, i) => (
                <tr key={`${c.username}-${i}`} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-5 font-semibold text-slate-900">{c.username}</td>
                  <td className="py-3.5 px-5 text-xs text-slate-600">
                    {formatMasterDate(lang, c.registeredAt)}
                  </td>
                  <td className="py-3.5 px-5 text-xs text-slate-600">
                    {formatMasterDate(lang, c.attributedAt)}
                  </td>
                  <td className="py-3.5 px-5">
                    <StatusPill lang={lang} status={c.status} />
                  </td>
                  <td className="py-3.5 px-5 text-right font-mono-num font-semibold text-emerald-600">
                    {formatMasterMoney(lang, c.totalDeposits, currency)}
                  </td>
                  <td className="py-3.5 px-5 text-right font-mono-num font-semibold text-slate-900">
                    {formatMasterMoney(lang, c.totalWithdrawals, currency)}
                  </td>
                  <td className="py-3.5 px-5 text-right font-mono-num font-semibold text-[#F25C2A]">
                    {formatMasterMoney(lang, c.totalBetting, currency)}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {data?.pagination && <PaginationBar lang={lang} pagination={data.pagination} onPageChange={setPage} />}
    </div>
  );
}

/* =========================================================================
   3. CUSTOMER BETTING HISTORY SECTION
   ========================================================================= */
export function BettingHistorySection({ lang }: { lang: MasterLang }) {
  const [username, setUsername] = useState('');
  const [periodId, setPeriodId] = useState('');
  const [mode, setMode] = useState<'all' | '30s' | '1m' | '3m' | '5m'>('all');
  const [status, setStatus] = useState<'all' | 'pending' | 'won' | 'lost' | 'refunded' | 'cancelled'>('all');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<{
    currency: string;
    items: {
      id: number;
      username: string;
      mode: string;
      periodId: string;
      createdAt: string;
      category: string;
      selection: string;
      totalStake: number;
      status: string;
      actualPayout: number;
      roundResult: {
        winningNumber: number | null;
        winningColors: unknown;
        winningSize: string | null;
        status: string;
      };
    }[];
    pagination: PaginationInfo;
  } | null>(null);

  const loadBets = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        mode,
        status,
        page: String(page),
        pageSize: '20',
      });
      if (username.trim()) params.set('username', username.trim());
      if (periodId.trim()) params.set('periodId', periodId.trim());
      if (from) params.set('from', from);
      if (to) params.set('to', to);
      const res = await masterApiFetch<NonNullable<typeof data>>(
        `/api/master/betting-history?${params.toString()}`
      );
      setData(res);
    } catch (err: any) {
      setError(err?.message || mt(lang, 'loadError'));
    } finally {
      setLoading(false);
    }
  }, [username, periodId, mode, status, from, to, page, lang]);

  useEffect(() => {
    loadBets();
  }, [loadBets]);

  const currency = data?.currency || 'USD';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-100 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{mt(lang, 'bettingHistoryTitle')}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{mt(lang, 'bettingHistorySubtitle')}</p>
          </div>
          <button
            type="button"
            onClick={loadBets}
            className="h-9 px-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            {mt(lang, 'refresh')}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[180px] flex-1 max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setPage(1);
              }}
              placeholder={mt(lang, 'searchUsernamePlaceholder')}
              className="w-full h-9 pl-9 pr-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-[#F25C2A]"
            />
          </div>

          <input
            type="text"
            value={periodId}
            onChange={(e) => {
              setPeriodId(e.target.value);
              setPage(1);
            }}
            placeholder={mt(lang, 'searchRoundPlaceholder')}
            className="h-9 px-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 w-44 focus:outline-none focus:border-[#F25C2A]"
          />

          <select
            value={mode}
            onChange={(e) => {
              setMode(e.target.value as typeof mode);
              setPage(1);
            }}
            className="h-9 px-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700"
          >
            <option value="all">{mt(lang, 'allGames')}</option>
            <option value="30s">{mt(lang, 'game30s')}</option>
            <option value="1m">{mt(lang, 'game1m')}</option>
            <option value="3m">{mt(lang, 'game3m')}</option>
            <option value="5m">{mt(lang, 'game5m')}</option>
          </select>

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as typeof status);
              setPage(1);
            }}
            className="h-9 px-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700"
          >
            <option value="all">{mt(lang, 'allStatuses')}</option>
            <option value="pending">{mt(lang, 'statusPending')}</option>
            <option value="won">{mt(lang, 'statusWon')}</option>
            <option value="lost">{mt(lang, 'statusLost')}</option>
            <option value="refunded">{mt(lang, 'statusRefunded')}</option>
          </select>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <input
              type="date"
              value={from}
              onChange={(e) => {
                setFrom(e.target.value);
                setPage(1);
              }}
              className="h-9 px-2.5 rounded-xl border border-slate-200 bg-white"
            />
            <span>–</span>
            <input
              type="date"
              value={to}
              onChange={(e) => {
                setTo(e.target.value);
                setPage(1);
              }}
              className="h-9 px-2.5 rounded-xl border border-slate-200 bg-white"
            />
          </div>
        </div>
      </div>

      {error && (
        <div className="m-4 rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs text-rose-700">
          {error}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[960px]">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3.5 px-4">{mt(lang, 'colUsername')}</th>
              <th className="py-3.5 px-4">{mt(lang, 'colGameType')}</th>
              <th className="py-3.5 px-4">{mt(lang, 'colPeriodId')}</th>
              <th className="py-3.5 px-4">{mt(lang, 'colBetDateTime')}</th>
              <th className="py-3.5 px-4">{mt(lang, 'colSelection')}</th>
              <th className="py-3.5 px-4 text-right">{mt(lang, 'colBetAmount')}</th>
              <th className="py-3.5 px-4">{mt(lang, 'colResult')}</th>
              <th className="py-3.5 px-4">{mt(lang, 'colBetStatus')}</th>
              <th className="py-3.5 px-4 text-right">{mt(lang, 'colPayout')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {loading && (
              <tr>
                <td colSpan={9} className="py-10 text-center text-xs text-slate-400">
                  {mt(lang, 'loading')}
                </td>
              </tr>
            )}
            {!loading && (!data?.items || data.items.length === 0) && (
              <tr>
                <td colSpan={9} className="py-10 text-center text-xs text-slate-400">
                  {mt(lang, 'noBetsFound')}
                </td>
              </tr>
            )}
            {!loading &&
              data?.items.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-semibold text-slate-900">{b.username}</td>
                  <td className="py-3 px-4 text-xs font-medium text-slate-700">
                    {formatGameMode(lang, b.mode)}
                  </td>
                  <td className="py-3 px-4 font-mono-num text-xs text-slate-700">{b.periodId}</td>
                  <td className="py-3 px-4 text-xs text-slate-500">
                    {formatMasterDate(lang, b.createdAt)}
                  </td>
                  <td className="py-3 px-4 text-xs font-bold uppercase text-slate-800">
                    {b.selection}
                  </td>
                  <td className="py-3 px-4 text-right font-mono-num font-semibold text-slate-900">
                    {formatMasterMoney(lang, b.totalStake, currency)}
                  </td>
                  <td className="py-3 px-4">
                    <WinningBadge
                      winningNumber={b.roundResult.winningNumber}
                      winningColors={b.roundResult.winningColors}
                      winningSize={b.roundResult.winningSize}
                    />
                  </td>
                  <td className="py-3 px-4">
                    <StatusPill lang={lang} status={b.status} />
                  </td>
                  <td className="py-3 px-4 text-right font-mono-num font-semibold text-emerald-600">
                    {formatMasterMoney(lang, b.actualPayout, currency)}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {data?.pagination && <PaginationBar lang={lang} pagination={data.pagination} onPageChange={setPage} />}
    </div>
  );
}

/* =========================================================================
   4. GAME RESULTS HISTORY SECTION
   ========================================================================= */
export function GameResultsSection({ lang }: { lang: MasterLang }) {
  const [mode, setMode] = useState<'all' | '30s' | '1m' | '3m' | '5m'>('all');
  const [periodId, setPeriodId] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<{
    items: {
      id: number;
      mode: string;
      periodId: string;
      resultAt: string;
      winningNumber: number | null;
      winningColors: unknown;
      winningSize: string | null;
      status: string;
    }[];
    pagination: PaginationInfo;
  } | null>(null);

  const loadResults = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        mode,
        page: String(page),
        pageSize: '20',
      });
      if (periodId.trim()) params.set('periodId', periodId.trim());
      if (from) params.set('from', from);
      if (to) params.set('to', to);
      const res = await masterApiFetch<NonNullable<typeof data>>(
        `/api/master/game-results?${params.toString()}`
      );
      setData(res);
    } catch (err: any) {
      setError(err?.message || mt(lang, 'loadError'));
    } finally {
      setLoading(false);
    }
  }, [mode, periodId, from, to, page, lang]);

  useEffect(() => {
    loadResults();
  }, [loadResults]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-100 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{mt(lang, 'gameResultsTitle')}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{mt(lang, 'gameResultsSubtitle')}</p>
          </div>
          <button
            type="button"
            onClick={loadResults}
            className="h-9 px-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            {mt(lang, 'refresh')}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={mode}
            onChange={(e) => {
              setMode(e.target.value as typeof mode);
              setPage(1);
            }}
            className="h-9 px-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700"
          >
            <option value="all">{mt(lang, 'allGames')}</option>
            <option value="30s">{mt(lang, 'game30s')}</option>
            <option value="1m">{mt(lang, 'game1m')}</option>
            <option value="3m">{mt(lang, 'game3m')}</option>
            <option value="5m">{mt(lang, 'game5m')}</option>
          </select>

          <input
            type="text"
            value={periodId}
            onChange={(e) => {
              setPeriodId(e.target.value);
              setPage(1);
            }}
            placeholder={mt(lang, 'searchRoundPlaceholder')}
            className="h-9 px-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 w-52 focus:outline-none focus:border-[#F25C2A]"
          />

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <input
              type="date"
              value={from}
              onChange={(e) => {
                setFrom(e.target.value);
                setPage(1);
              }}
              className="h-9 px-2.5 rounded-xl border border-slate-200 bg-white"
            />
            <span>–</span>
            <input
              type="date"
              value={to}
              onChange={(e) => {
                setTo(e.target.value);
                setPage(1);
              }}
              className="h-9 px-2.5 rounded-xl border border-slate-200 bg-white"
            />
          </div>
        </div>
      </div>

      {error && (
        <div className="m-4 rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs text-rose-700">
          {error}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[720px]">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3.5 px-5">{mt(lang, 'colGameType')}</th>
              <th className="py-3.5 px-5">{mt(lang, 'colPeriodId')}</th>
              <th className="py-3.5 px-5">{mt(lang, 'colResultDateTime')}</th>
              <th className="py-3.5 px-5">{mt(lang, 'colWinningOutcome')}</th>
              <th className="py-3.5 px-5">{mt(lang, 'colRoundStatus')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {loading && (
              <tr>
                <td colSpan={5} className="py-10 text-center text-xs text-slate-400">
                  {mt(lang, 'loading')}
                </td>
              </tr>
            )}
            {!loading && (!data?.items || data.items.length === 0) && (
              <tr>
                <td colSpan={5} className="py-10 text-center text-xs text-slate-400">
                  {mt(lang, 'noResultsFound')}
                </td>
              </tr>
            )}
            {!loading &&
              data?.items.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-5 font-semibold text-slate-800">
                    {formatGameMode(lang, r.mode)}
                  </td>
                  <td className="py-3.5 px-5 font-mono-num text-xs text-slate-700">{r.periodId}</td>
                  <td className="py-3.5 px-5 text-xs text-slate-500">
                    {formatMasterDate(lang, r.resultAt)}
                  </td>
                  <td className="py-3.5 px-5">
                    <WinningBadge
                      winningNumber={r.winningNumber}
                      winningColors={r.winningColors}
                      winningSize={r.winningSize}
                    />
                  </td>
                  <td className="py-3.5 px-5">
                    <StatusPill lang={lang} status={r.status} />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {data?.pagination && <PaginationBar lang={lang} pagination={data.pagination} onPageChange={setPage} />}
    </div>
  );
}
