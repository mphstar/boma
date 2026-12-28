import { useEffect, useState } from 'react';
import { AdminSidebar } from '../../components/admin/layout/AdminSidebar';
import { AdminTopBar } from '../../components/admin/layout/AdminTopBar';
import { LogoutDialog } from '../../components/admin/layout/LogoutDialog';
import { resetScrollToTop } from '../../helpers/scroll';
import { StatsRow } from '../../components/admin/ui/StatsRow';
import { AdminProvider } from '../../context/AdminProvider';
import { useAdmin } from '../../context/AdminContext';
import type { AdminTheme } from '../../types/admin';
import { ADMIN_LOGIN_PATH, adminLoginHref, adminReturnHref } from '../../utils/adminRouter';
import { CatalogPage } from './CatalogPage';
import { ChatPage } from './ChatPage';
import { DashboardPage } from './DashboardPage';
import { GuidesPage } from './GuidesPage';
import { HelpPage } from './HelpPage';
import { LoginPage } from './LoginPage';
import { OrdersPage } from './OrdersPage';
import { QrDebugPage } from './QrDebugPage';
import { ReportsPage } from './ReportsPage';
import { SchedulePage } from './SchedulePage';
import { SettingsPage } from './SettingsPage';

const DEMO_SESSION_KEY = 'sai-agro-admin-demo';

export function AdminApp() {
  return (
    <AdminProvider>
      <AdminShell />
    </AdminProvider>
  );
}

function AdminShell() {
  const { page } = useAdmin();
  const [theme, setTheme] = useState<AdminTheme>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const signedIn = window.sessionStorage.getItem(DEMO_SESSION_KEY) === '1' ||
    window.localStorage.getItem(DEMO_SESSION_KEY) === '1';
  const onLoginPage = window.location.pathname === ADMIN_LOGIN_PATH;

  useEffect(() => {
    if (!signedIn && !onLoginPage) {
      window.location.replace(adminLoginHref(window.location.hash));
    } else if (signedIn && onLoginPage) {
      window.location.replace(adminReturnHref(window.location.search));
    }
  }, [signedIn, onLoginPage]);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = signedIn ? 'SAI-Agro | Dashboard Admin' : 'SAI-Agro | Masuk Admin';
    // `data-page` milik dashboard; halaman situs akan memasang nilainya sendiri.
    document.body.dataset.page = 'admin';
    return () => {
      document.title = previousTitle;
    };
  }, [signedIn]);

  useEffect(() => {
    setMenuOpen(false);
    resetScrollToTop();
  }, [page, signedIn]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 761px)');
    const handleChange = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener('change', handleChange);
    return () => desktop.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  const toggleTheme = () => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const current = theme ?? (prefersDark ? 'dark' : 'light');
    setTheme(current === 'dark' ? 'light' : 'dark');
  };

  if (onLoginPage && !signedIn) {
    return (
      <LoginPage
        onLogin={(remember) => {
          const storage = remember ? window.localStorage : window.sessionStorage;
          storage.setItem(DEMO_SESSION_KEY, '1');
          window.location.replace(adminReturnHref(window.location.search));
        }}
      />
    );
  }

  if (!signedIn || onLoginPage) return null;

  return (
    <div className={`admin${menuOpen ? ' menu' : ''}`} data-theme={theme ?? undefined}>
      <div className="app">
        <AdminSidebar onLogout={() => setConfirmLogout(true)} />
        <main>
          <AdminTopBar
            menuOpen={menuOpen}
            onToggleMenu={() => setMenuOpen((current) => !current)}
            onToggleTheme={toggleTheme}
          />
          {(page === 'dash' || page === 'wisata') && <StatsRow />}
          <div className="page">
            {page === 'dash' && <DashboardPage />}
            {page === 'wisata' && <CatalogPage />}
            {page === 'pesanan' && <OrdersPage />}
            {page === 'chat' && <ChatPage />}
            {page === 'jadwal' && <SchedulePage />}
            {page === 'pemandu' && <GuidesPage />}
            {page === 'lap' && <ReportsPage />}
            {page === 'qr' && <QrDebugPage />}
            {page === 'set' && <SettingsPage />}
            {page === 'help' && <HelpPage />}
          </div>
        </main>
      </div>
      <div className="ov" onClick={() => setMenuOpen(false)} aria-hidden="true" />
      {confirmLogout && (
        <LogoutDialog
          onCancel={() => setConfirmLogout(false)}
          onConfirm={() => {
            window.sessionStorage.removeItem(DEMO_SESSION_KEY);
            window.localStorage.removeItem(DEMO_SESSION_KEY);
            window.location.replace(ADMIN_LOGIN_PATH);
          }}
        />
      )}
    </div>
  );
}
