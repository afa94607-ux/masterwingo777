import React, { useCallback, useEffect, useState } from 'react';
import {
  ShieldCheck,
  Copy,
  Check,
  Users,
  KeyRound,
  LogOut,
  RefreshCw,
  Link2,
  X,
  AlertCircle,
  CheckCircle2,
  LayoutDashboard,
  FileSpreadsheet,
  History,
  Trophy,
  UserCheck,
  ArrowDownLeft,
  ArrowUpRight,
  Coins,
  Award,
} from 'lucide-react';
import { masterApiFetch, setMasterToken } from '../lib/api';
import { formatMasterMoney, formatStatusLabel, mt, type MasterLang } from '../lib/i18n';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import {
  BettingHistorySection,
  CustomersSection,
  FinancialReportsSection,
  GameResultsSection,
} from '../components/MasterReportsViews';
import type { MasterProfile } from './MasterLogin';

type MasterTab = 'overview' | 'financial' | 'customers' | 'betting' | 'results';

interface DashboardResponse {
  master: MasterProfile;
  currency?: string;
  stats?: {
    totalCustomers: number;
    activeCustomers: number;
    totalDepositsCompleted?: number;
    completedDepositCount?: number;
    totalWithdrawalsCompleted?: number;
    completedWithdrawalCount?: number;
    totalWithdrawalsPending?: number;
    pendingWithdrawalCount?: number;
    totalBettingAmount?: number;
    totalBettingPayouts?: number;
    totalBetsCount?: number;
    pendingBetsCount?: number;
    wonBetsCount?: number;
    lostBetsCount?: number;
    refundedBetsCount?: number;
  };
}

export function MasterDashboard({
  initialMaster,
  lang,
  onChangeLang,
  onLoggedOut,
}: {
  initialMaster: MasterProfile;
  lang: MasterLang;
  onChangeLang: (next: MasterLang) => void;
  onLoggedOut: () => void;
}) {
  const [activeTab, setActiveTab] = useState<MasterTab>('overview');
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Change password modal
  const [showPassModal, setShowPassModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passError, setPassError] = useState<string | null>(null);
  const [passSuccess, setPassSuccess] = useState<string | null>(null);
  const [savingPass, setSavingPass] = useState(false);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await masterApiFetch<DashboardResponse>('/api/master/dashboard');
      setData(res);
    } catch (err: any) {
      setError(err?.message || mt(lang, 'loadError'));
    } finally {
      setLoading(false);
    }
  }, [lang]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const master = data?.master || initialMaster;
  const currency = data?.currency || 'USD';
  const s = data?.stats;
  const inviteLink = `https://wingo777.win/?invite=${encodeURIComponent(master.inviteCode)}`;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(master.inviteCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleLogout = async () => {
    try {
      await masterApiFetch('/api/master/logout', { method: 'POST' });
    } catch {
      // always clear local session
    } finally {
      setMasterToken(null);
      onLoggedOut();
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassError(null);
    setPassSuccess(null);
    if (newPassword.length < 8) {
      setPassError(mt(lang, 'passwordMinLenErr'));
      return;
    }
    if (newPassword !== confirmPassword) {
      setPassError(mt(lang, 'passwordMismatchErr'));
      return;
    }
    setSavingPass(true);
    try {
      await masterApiFetch('/api/master/change-password', {
        method: 'POST',
        body: JSON.stringify({
          currentPassword,
          newPassword,
          confirmPassword,
        }),
      });
      setPassSuccess(mt(lang, 'passwordUpdatedMsg'));
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => {
        setShowPassModal(false);
        setPassSuccess(null);
      }, 1200);
    } catch (err: any) {
      setPassError(err?.message || mt(lang, 'passwordUpdateFailedErr'));
    } finally {
      setSavingPass(false);
    }
  };

  const navItems: { id: MasterTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: mt(lang, 'navDashboard'), icon: LayoutDashboard },
    { id: 'financial', label: mt(lang, 'navFinancialReports'), icon: FileSpreadsheet },
    { id: 'customers', label: mt(lang, 'navCustomers'), icon: Users },
    { id: 'betting', label: mt(lang, 'navBettingHistory'), icon: History },
    { id: 'results', label: mt(lang, 'navGameResults'), icon: Trophy },
  ];

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-slate-900 overflow-x-hidden">
      {/* Top Bar */}
      <header className="wingo-gradient text-white shadow-sm sticky top-0 z-30">
        <div className="w-[94%] max-w-[1520px] mx-auto py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-white" />
            </span>
            <div>
              <div className="text-xl font-extrabold leading-tight font-display">WinGo777</div>
              <div className="text-[11px] text-white/90 font-medium">{mt(lang, 'portalTitle')}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <LanguageSwitcher lang={lang} onChange={onChangeLang} variant="header" />
            <span className="hidden md:inline-flex items-center px-3 py-1.5 rounded-xl bg-white/15 text-xs font-semibold">
              {master.username}
            </span>
            <button
              type="button"
              onClick={() => {
                setPassError(null);
                setPassSuccess(null);
                setShowPassModal(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold transition cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{mt(lang, 'changePassword')}</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white text-[#e23e1b] hover:bg-orange-50 text-xs font-bold transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{mt(lang, 'logout')}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Full-Width Container (94% viewport up to 1520px) */}
      <div className="w-[94%] max-w-[1520px] mx-auto py-6 flex flex-col lg:flex-row gap-6">
        {/* Desktop Sidebar Navigation */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-3 space-y-1 sticky top-24">
            <div className="px-3 py-2.5 mb-2 rounded-xl bg-orange-50/80 border border-orange-100">
              <div className="text-[11px] font-semibold text-slate-500">{mt(lang, 'masterAccount')}</div>
              <div className="text-sm font-extrabold text-slate-900 mt-0.5">{master.username}</div>
              <div className="text-[10px] font-bold text-[#F25C2A] mt-1">{mt(lang, 'readOnlyRoleBadge')}</div>
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition text-left cursor-pointer ${
                    active
                      ? 'wingo-gradient text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Mobile / Tablet Navigation Bar */}
        <nav className="lg:hidden flex items-center gap-2 overflow-x-auto pb-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition shrink-0 cursor-pointer ${
                  active
                    ? 'wingo-gradient text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 space-y-6">
          {error && (
            <div className="flex items-center gap-2 rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs text-rose-700 font-medium">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {activeTab === 'overview' && (
            <>
              {/* Master Account & Invitation Card */}
              <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium text-slate-500">{mt(lang, 'masterAccount')}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <h1 className="text-2xl font-extrabold text-slate-900">{master.username}</h1>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {formatStatusLabel(lang, master.status)}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={loadDashboard}
                      className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-500 cursor-pointer"
                      title={mt(lang, 'refresh')}
                    >
                      <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                    </button>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500">{mt(lang, 'readOnlyRoleBadge')}</span>
                  </div>
                </div>

                <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Link2 className="w-4 h-4 text-[#F25C2A]" />
                      <h2 className="text-sm font-bold text-slate-900">{mt(lang, 'invitationTitle')}</h2>
                    </div>
                    <span className="text-[11px] text-slate-400">{mt(lang, 'adminManagedReadOnly')}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    <div className="md:col-span-1">
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        {mt(lang, 'invitationCode')}
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          readOnly
                          value={master.inviteCode}
                          className="w-full h-11 px-3.5 rounded-xl bg-orange-50/70 border border-orange-200 text-sm font-mono-num font-bold text-[#e23e1b] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleCopyCode}
                          title={mt(lang, 'copyCode')}
                          className="h-11 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 cursor-pointer shrink-0"
                        >
                          {copiedCode ? (
                            <Check className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        {mt(lang, 'registrationLink')}
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          readOnly
                          value={inviteLink}
                          className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleCopyLink}
                          className="h-11 px-4 rounded-xl wingo-gradient text-white text-xs font-bold shadow-sm hover:opacity-95 transition inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                        >
                          {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          {copiedLink ? mt(lang, 'copied') : mt(lang, 'copyLink')}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* 6 Summary Cards from Real PostgreSQL Data */}
              <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-slate-500">{mt(lang, 'totalCustomers')}</div>
                    <div className="text-3xl font-extrabold text-slate-900 font-mono-num mt-1">
                      {s?.totalCustomers ?? 0}
                    </div>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 text-[#F25C2A] flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-slate-500">{mt(lang, 'activeCustomers')}</div>
                    <div className="text-3xl font-extrabold text-emerald-600 font-mono-num mt-1">
                      {s?.activeCustomers ?? 0}
                    </div>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <UserCheck className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-slate-500">{mt(lang, 'customerDeposits')}</div>
                    <div className="text-2xl font-extrabold text-emerald-600 font-mono-num mt-1">
                      {formatMasterMoney(lang, s?.totalDepositsCompleted ?? 0, currency)}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {s?.completedDepositCount ?? 0} {mt(lang, 'completedCountLabel')}
                    </div>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <ArrowDownLeft className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-slate-500">{mt(lang, 'customerWithdrawals')}</div>
                    <div className="text-2xl font-extrabold text-slate-900 font-mono-num mt-1">
                      {formatMasterMoney(lang, s?.totalWithdrawalsCompleted ?? 0, currency)}
                    </div>
                    <div className="text-[11px] text-amber-600 mt-0.5 font-medium">
                      {mt(lang, 'pendingWithdrawals')}:{' '}
                      {formatMasterMoney(lang, s?.totalWithdrawalsPending ?? 0, currency)} (
                      {s?.pendingWithdrawalCount ?? 0})
                    </div>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-slate-500">{mt(lang, 'bettingAmount')}</div>
                    <div className="text-2xl font-extrabold text-[#F25C2A] font-mono-num mt-1">
                      {formatMasterMoney(lang, s?.totalBettingAmount ?? 0, currency)}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {s?.totalBetsCount ?? 0} {mt(lang, 'betsCountLabel')} · {s?.pendingBetsCount ?? 0}{' '}
                      {mt(lang, 'pendingCountLabel')}
                    </div>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 text-[#F25C2A] flex items-center justify-center">
                    <Coins className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-slate-500">{mt(lang, 'bettingPayouts')}</div>
                    <div className="text-2xl font-extrabold text-indigo-600 font-mono-num mt-1">
                      {formatMasterMoney(lang, s?.totalBettingPayouts ?? 0, currency)}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {s?.wonBetsCount ?? 0} {mt(lang, 'wonCountLabel')}
                    </div>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </div>
                </div>
              </section>

              {/* Full-Width Registered Customers Section */}
              <CustomersSection lang={lang} />
            </>
          )}

          {activeTab === 'financial' && <FinancialReportsSection lang={lang} />}
          {activeTab === 'customers' && <CustomersSection lang={lang} />}
          {activeTab === 'betting' && <BettingHistorySection lang={lang} />}
          {activeTab === 'results' && <GameResultsSection lang={lang} />}
        </main>
      </div>

      {/* Change Password Modal */}
      {showPassModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-sm p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">{mt(lang, 'changePasswordTitle')}</h3>
              <button
                type="button"
                onClick={() => setShowPassModal(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {passError && (
              <div className="flex items-start gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-700">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{passError}</span>
              </div>
            )}
            {passSuccess && (
              <div className="flex items-start gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-700">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{passSuccess}</span>
              </div>
            )}

            <form onSubmit={handleChangePassword} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {mt(lang, 'currentPassword')}
                </label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#F25C2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {mt(lang, 'newPassword')}
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#F25C2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {mt(lang, 'confirmPassword')}
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#F25C2A]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPassModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
                >
                  {mt(lang, 'cancel')}
                </button>
                <button
                  type="submit"
                  disabled={savingPass}
                  className="px-4 py-2 rounded-xl wingo-gradient text-white text-xs font-bold disabled:opacity-60 cursor-pointer"
                >
                  {savingPass ? mt(lang, 'updating') : mt(lang, 'updatePassword')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
