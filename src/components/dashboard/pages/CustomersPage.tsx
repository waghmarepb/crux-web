'use client';

export function CustomersPage({ rows }: { rows: Record<string, unknown>[] }) {
  return (
    <div className="dash-page">
      <p className="dash-page-meta">
        <span className="dash-count">{rows.length} customers</span>
      </p>
      <div className="dash-page-card">
        {rows.length === 0 ? (
          <div className="dash-empty-card">
            <p>No customers yet.</p>
          </div>
        ) : (
          <div className="dash-table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>GSTIN</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={String(r.id ?? i)}>
                    <td>
                      <strong>{String(r.name ?? '—')}</strong>
                    </td>
                    <td>{String(r.email ?? '—')}</td>
                    <td>{String(r.phone ?? '—')}</td>
                    <td>{String(r.gstNumber ?? r.gst_number ?? '—') || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}