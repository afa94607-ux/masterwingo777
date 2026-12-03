import React, { useCallback, useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { getMasterToken, masterApiFetch, setMasterToken } from './lib/api';
import { getSavedMasterLang, mt, saveMasterLang, type MasterLang } from './lib/i18n';
import { MasterLogin, type MasterProfile } from './pages/MasterLogin';
import { MasterDashboard } from './pages/MasterDashboard';

type MasterRoute = '/login' | '/dashboard';

function normalizeMasterRoute(pathname: string): MasterRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return clean === '/dashboard' ? '/dashboard' : '/login';
}

export default function App() {
  const [route, setRoute] = useState<MasterRoute>(() =>
    normalizeMasterRoute(window.location.pathname)
  );
  const [lang, setLang] = useState<MasterLang>(() => getSavedMasterLang());
  const [master, setMaster] = useState<MasterProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const handleChangeLang = useCallback((next: MasterLang) => {
    setLang(next);
    saveMasterLang(next);
  }, []);

  const navigate = useCallback((next: MasterRoute) => {
    if (window.location.pathname !== next) {
      window.history.replaceState({}, '', next);
    }
    setRoute(next);
  }, []);

  useEffect(() => {
    const onPop = () => {
      setRoute(normalizeMasterRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const token = getMasterToken();
    if (!token) {
      setLoading(false);
      navigate('/login');
      return;
    }
    masterApiFetch<{ master: MasterProfile }>('/api/master/me')
      .then((res) => {
        setMaster(res.master);
        navigate('/dashboard');
      })
      .catch(() => {
        setMasterToken(null);
        setMaster(null);
        navigate('/login');
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  useEffect(() => {
    if (loading) return;
    if (!master && route !== '/login') {
      navigate('/login');
    } else if (master && route !== '/dashboard') {
      navigate('/dashboard');
    }
  }, [loading, master, route, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4F5F7] flex flex-col items-center justify-center gap-3">
        <div className="w-11 h-11 rounded-2xl wingo-gradient flex items-center justify-center shadow-md">
          <ShieldCheck className="w-6 h-6 text-white" />
        </div>
        <p className="text-xs font-semibold text-slate-500">{mt(lang, 'loadingPortal')}</p>
      </div>
    );
  }

  if (!master) {
    return (
      <MasterLogin
        lang={lang}
        onChangeLang={handleChangeLang}
        onAuthenticated={(m) => {
          setMaster(m);
          navigate('/dashboard');
        }}
      />
    );
  }

  return (
    <MasterDashboard
      initialMaster={master}
      lang={lang}
      onChangeLang={handleChangeLang}
      onLoggedOut={() => {
        setMaster(null);
        navigate('/login');
      }}
    />
  );
}
