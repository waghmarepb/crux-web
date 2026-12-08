import {
  FiFileText,
  FiHome,
  FiLogOut,
  FiPackage,
  FiSettings,
  FiUsers,
} from 'react-icons/fi';
import type { CruxUser } from '../../lib/cruxAuth';

export type DashTab = 'home' | 'customers' | 'products' | 'invoices' | 'settings';

const NAV: { id: DashTab; label: string; icon: typeof FiHome }[] = [
  { id: 'home', label: 'Home', icon: FiHome },
  { id: 'customers', label: 'Customers', icon: FiUsers },
  { id: 'products', label: 'Products', icon: FiPackage },
  { id: 'invoices', label: 'Invoices', icon: FiFileText },
  { id: 'settings', label: 'Settings', icon: FiSettings },
];

export function DashboardSidebar({
  tab,
  setTab,
  user,
  onSignOut,
}: {
  tab: DashTab;
  setTab: (t: DashTab) => void;
  user: CruxUser | null;
  onSignOut: () => void;
}) {
  const initial = (user?.name || user?.email || '?').charAt(0).toUpperCase();
  const shortEmail =
    user?.email && user.email.length > 26 ? `${user.email.slice(0, 24)}…` : user?.email;

  return (
    <aside className="dash-side">
      <a className="dash-brand lockup" href="/" aria-label="CRUX Invoice home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/logo-icon.png" alt="" width={32} height={32} className="lockup-icon" />
        <span className="lockup-crux">Crux</span>
        <span className="lockup-pill">Invoice</span>
      </a>
      <nav className="dash-nav" aria-label="Dashboard">
        {NAV.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={tab === id ? 'active' : ''}
            onClick={() => setTab(id)}
            aria-current={tab === id ? 'page' : undefined}
          >
            <Icon aria-hidden="true" />
            {label}
          </button>
        ))}
      </nav>

      <div className="dash-side-foot">
        <div className="dash-side-user">
          <span className="dash-side-avatar" aria-hidden="true">
            {initial}
          </span>
          <div>
            <p className="dash-user-name">{user?.name || 'Your account'}</p>
            <p className="dash-user-email" title={user?.email}>
              {shortEmail}
            </p>
          </div>
        </div>
        <button type="button" className="dash-ghost" onClick={onSignOut}>
          <FiLogOut aria-hidden="true" /> Sign out
        </button>
      </div>
    </aside>
  );
}

/** Desktop sidebar — full list including Settings */
export { NAV as DASH_NAV };

/** Mobile bottom bar — same destinations as the sidebar */
export const MOB_NAV = NAV;