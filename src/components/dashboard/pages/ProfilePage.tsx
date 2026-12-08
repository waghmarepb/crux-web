'use client';

import { FiLogOut } from 'react-icons/fi';
import type { CruxUser } from '../../../lib/cruxAuth';
import { MiniStat, inr, int, num } from '../ui';

export function ProfilePage({
  user,
  profile,
  onSignOut,
}: {
  user: CruxUser | null;
  profile: Record<string, unknown> | null;
  onSignOut: () => void;
}) {
  const stats = (profile?.statistics ?? {}) as Record<string, unknown>;
  const initial = (user?.name || user?.email || '?').charAt(0).toUpperCase();

  return (
    <div className="dash-page dash-profile-page">
      <div className="dash-profile-grid">
        <div className="dash-profile-card dash-profile-hero">
          <div className="dash-avatar lg">{initial}</div>
          <div className="dash-profile-copy">
            <h2>{String(profile?.businessName || user?.name || 'Your business')}</h2>
            <p>{user?.email}</p>
            {profile?.ownerName ? <p className="dash-muted">{String(profile.ownerName)}</p> : null}
          </div>
        </div>

        <div className="dash-page-card">
          <h3 className="dash-card-title">Business details</h3>
          <div className="dash-dl">
            {(
              [
                ['Phone', profile?.phone],
                ['GSTIN', profile?.gstNumber ?? profile?.gst_number],
                ['PAN', profile?.panNumber ?? profile?.pan_number],
                ['Address', profile?.address],
                ['Bank', profile?.bankName ?? profile?.bank_name],
                ['Account', profile?.accountNumber ?? profile?.account_number],
                ['IFSC', profile?.ifscCode ?? profile?.ifsc_code],
              ] as [string, unknown][]
            ).map(([label, val]) =>
              val ? (
                <div key={label} className="dash-dl-row">
                  <span className="dash-dl-dt">{label}</span>
                  <span className="dash-dl-dd">{String(val)}</span>
                </div>
              ) : null,
            )}
          </div>
        </div>

        <div className="dash-page-card">
          <h3 className="dash-card-title">At a glance</h3>
          <div className="dash-grid-3 profile-stats">
            <MiniStat label="Customers" value={int(stats.totalCustomers)} tone="pending" amount={0} hideAmount />
            <MiniStat label="Products" value={int(stats.totalProducts)} tone="pending" amount={0} hideAmount />
            <MiniStat label="Invoices" value={int(stats.totalInvoices)} tone="paid" amount={num(stats.totalRevenue)} />
          </div>
          <p className="dash-muted dash-profile-rev">Lifetime revenue {inr(num(stats.totalRevenue))}</p>
        </div>
      </div>

      <button type="button" className="dash-btn-outline" onClick={onSignOut}>
        <FiLogOut aria-hidden="true" /> Sign out
      </button>
    </div>
  );
}