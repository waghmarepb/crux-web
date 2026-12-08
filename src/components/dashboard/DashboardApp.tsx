'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiRefreshCw } from 'react-icons/fi';
import { CreateInvoiceBtn } from './ui';
import { CreateInvoicePage } from './pages/CreateInvoicePage';
import { InvoicePreviewPage } from './pages/InvoicePreviewPage';
import { currentUser, logout, type CruxUser } from '../../lib/cruxAuth';
import { loadProfileSettingsOverrides, persistProfileSettings } from '../../lib/businessProfile';
import { DEMO_DASHBOARD, delay, num } from '../../lib/cruxDemoData';
import '../../app/dashboard/dashboard.css';
import { MOB_NAV, DashboardSidebar, type DashTab } from './DashboardSidebar';
import { CustomersPage } from './pages/CustomersPage';
import { HomePage } from './pages/HomePage';
import { InvoicesPage } from './pages/InvoicesPage';
import { ProductsPage } from './pages/ProductsPage';
import { SettingsPage } from './pages/SettingsPage';
import { PageHeader } from './ui';

type ReportKind = 'summary' | 'gst' | 'outstanding';

type InvoiceScreen =
  | { kind: 'create' }
  | { kind: 'preview'; invoice: Record<string, unknown> }
  | { kind: 'edit'; invoice: Record<string, unknown> };

type SummaryData = {
  overview?: Record<string, unknown>;
  financials?: Record<string, unknown>;
  currentMonth?: Record<string, unknown>;
  topCustomers?: Record<string, unknown>[];
};

const PAGE_COPY: Record<Exclude<DashTab, 'home'>, { title: string; description: string }> = {
  customers: {
    title: 'Customers',
    description: 'Keep everyone you bill in one place — contacts, GSTIN, and details.',
  },
  products: {
    title: 'Products',
    description: 'Your catalog for invoices — pricing, stock, and GST in one view.',
  },
  invoices: {
    title: 'Invoices',
    description: 'Track every GST bill — amounts, dates, and paid or pending status.',
  },
  settings: {
    title: 'Settings',
    description: 'Your profile, invoice template, bank, terms, signature, and preferences.',
  },
};

export default function DashboardApp() {
  const router = useRouter();
  const [user, setUser] = useState<CruxUser | null>(null);
  const [tab, setTab] = useState<DashTab>('home');
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState<SummaryData | null>(null);
  const [customers, setCustomers] = useState<Record<string, unknown>[]>([]);
  const [products, setProducts] = useState<Record<string, unknown>[]>([]);
  const [invoices, setInvoices] = useState<Record<string, unknown>[]>([]);
  const [profile, setProfile] = useState<Record<string, unknown> | null>(null);
  const [reportKind, setReportKind] = useState<ReportKind>('summary');
  const [refreshing, setRefreshing] = useState(false);
  const [invoiceScreen, setInvoiceScreen] = useState<InvoiceScreen | null>(null);

  const applyDemo = useCallback((u: CruxUser) => {
    const d = DEMO_DASHBOARD;
    setSummary(d.summary);
    setCustomers(d.customers);
    setProducts(d.products);
    setInvoices(d.invoices);
    setProfile({
      ...d.profile,
      ...loadProfileSettingsOverrides(),
      ownerName: u.name ?? d.profile.ownerName,
      email: u.email,
    });
  }, []);

  useEffect(() => {
    const u = currentUser();
    if (!u) {
      router.replace('/login');
      return;
    }
    setUser(u);
    (async () => {
      setLoading(true);
      await delay(400);
      applyDemo(u);
      setLoading(false);
    })();
  }, [router, applyDemo]);

  const reportExtra =
    reportKind === 'gst'
      ? DEMO_DASHBOARD.reports.gst
      : reportKind === 'outstanding'
        ? DEMO_DASHBOARD.reports.outstanding
        : null;

  async function onRefresh() {
    setRefreshing(true);
    await delay(500);
    if (user) applyDemo(user);
    setRefreshing(false);
  }

  function onSignOut() {
    logout();
    router.replace('/login');
  }

  const overview = summary?.overview ?? {};
  const financials = summary?.financials ?? {};
  const month = summary?.currentMonth ?? {};
  const revenue = num(financials.totalRevenue);
  const displayName = user?.name || profile?.businessName || user?.email || 'there';

  const refreshBtn = (
    <button
      type="button"
      className="dash-refresh"
      onClick={onRefresh}
      disabled={refreshing || loading}
      aria-label="Refresh data"
    >
      <FiRefreshCw className={refreshing ? 'spin' : ''} aria-hidden="true" />
      Refresh
    </button>
  );

  const invoicesHeaderActions = (
    <div className="dash-welcome-actions">
      <CreateInvoiceBtn compact onClick={() => setInvoiceScreen({ kind: 'create' })} />
      {refreshBtn}
    </div>
  );

  const refreshOnlyActions = <div className="dash-welcome-actions">{refreshBtn}</div>;

  function openCreateInvoice() {
    setInvoiceScreen({ kind: 'create' });
  }

  function onInvoiceSaved(inv: Record<string, unknown>) {
    setInvoices((prev) => {
      const idx = prev.findIndex((row) => String(row.id) === String(inv.id));
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = inv;
        return next;
      }
      return [inv, ...prev];
    });
    setTab('invoices');
    setInvoiceScreen({ kind: 'preview', invoice: inv });
  }

  function closeInvoiceScreen() {
    setInvoiceScreen(null);
  }

  function navigateToTab(next: DashTab) {
    setInvoiceScreen(null);
    setTab(next);
  }

  function onSaveProfile(patch: Record<string, unknown>) {
    persistProfileSettings(patch);
    setProfile((prev) => (prev ? { ...prev, ...patch } : patch));
  }

  function upsertCustomer(row: Record<string, unknown>) {
    setCustomers((prev) => {
      const idx = prev.findIndex((c) => String(c.id) === String(row.id));
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...prev[idx], ...row };
        return next;
      }
      return [row, ...prev];
    });
  }

  function upsertProduct(row: Record<string, unknown>) {
    setProducts((prev) => {
      const idx = prev.findIndex((p) => String(p.id) === String(row.id));
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...prev[idx], ...row };
        return next;
      }
      return [row, ...prev];
    });
  }

  function deleteCustomer(id: number | string) {
    setCustomers((prev) => prev.filter((c) => String(c.id) !== String(id)));
  }

  function deleteProduct(id: number | string) {
    setProducts((prev) => prev.filter((p) => String(p.id) !== String(id)));
  }

  return (
    <div className="crux-theme dash">
      <DashboardSidebar
        tab={tab}
        setTab={navigateToTab}
        user={user}
        onSignOut={onSignOut}
      />

      <div className="dash-main">
        <div className="dash-main-inner">
        {loading ? (
          <div className="dash-loading">
            <span className="dash-spinner" aria-hidden="true" />
            <p>Loading your dashboard…</p>
          </div>
        ) : invoiceScreen?.kind === 'create' ? (
          <CreateInvoicePage businessProfile={profile} onBack={closeInvoiceScreen} onCreate={onInvoiceSaved} />
        ) : invoiceScreen?.kind === 'edit' ? (
          <CreateInvoicePage
            businessProfile={profile}
            initialInvoice={invoiceScreen.invoice}
            onBack={closeInvoiceScreen}
            onCreate={onInvoiceSaved}
          />
        ) : invoiceScreen?.kind === 'preview' ? (
          <InvoicePreviewPage
            businessProfile={profile}
            invoice={invoiceScreen.invoice}
            onBack={closeInvoiceScreen}
            onEdit={() => setInvoiceScreen({ kind: 'edit', invoice: invoiceScreen.invoice })}
          />
        ) : (
          <>
            {tab === 'home' && (
              <HomePage
                displayName={String(displayName)}
                overview={overview}
                financials={financials}
                month={month}
                revenue={revenue}
                invoices={invoices}
                topCustomers={summary?.topCustomers ?? []}
                reportKind={reportKind}
                setReportKind={setReportKind}
                reportExtra={reportExtra}
                onNav={navigateToTab}
                onRefresh={onRefresh}
                onCreateInvoice={openCreateInvoice}
                refreshing={refreshing}
              />
            )}
            {tab === 'customers' && (
              <div className="dash-home">
                <PageHeader {...PAGE_COPY.customers} actions={refreshOnlyActions} />
                <CustomersPage rows={customers} onSave={upsertCustomer} onDelete={deleteCustomer} />
              </div>
            )}
            {tab === 'products' && (
              <div className="dash-home">
                <PageHeader {...PAGE_COPY.products} actions={refreshOnlyActions} />
                <ProductsPage rows={products} onSave={upsertProduct} onDelete={deleteProduct} />
              </div>
            )}
            {tab === 'invoices' && (
              <div className="dash-home">
                <PageHeader {...PAGE_COPY.invoices} actions={invoicesHeaderActions} />
                <InvoicesPage
                  rows={invoices}
                  onCreateInvoice={openCreateInvoice}
                  onPreviewInvoice={(invoice) => setInvoiceScreen({ kind: 'preview', invoice })}
                  onEditInvoice={(invoice) => setInvoiceScreen({ kind: 'edit', invoice })}
                />
              </div>
            )}
            {tab === 'settings' && (
              <div className="dash-home dash-settings-shell">
                <PageHeader {...PAGE_COPY.settings} actions={refreshBtn} />
                <SettingsPage
                  user={user}
                  profile={profile}
                  onSaveProfile={onSaveProfile}
                  onSignOut={onSignOut}
                />
              </div>
            )}
          </>
        )}
        </div>
      </div>

      <nav className="dash-mob-nav tabs-5" aria-label="Main">
        {MOB_NAV.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={tab === id ? 'active' : ''}
            onClick={() => navigateToTab(id)}
            aria-label={label}
            aria-current={tab === id ? 'page' : undefined}
          >
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}