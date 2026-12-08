'use client';

import { inr, int, num } from '../ui';

export function ProductsPage({ rows }: { rows: Record<string, unknown>[] }) {
  return (
    <div className="dash-page">
      <p className="dash-page-meta">
        <span className="dash-count">{rows.length} products</span>
      </p>
      <div className="dash-page-card">
        {rows.length === 0 ? (
          <div className="dash-empty-card">
            <p>No products yet.</p>
          </div>
        ) : (
          <div className="dash-table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>GST %</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={String(r.id ?? i)}>
                    <td>
                      <strong>{String(r.name ?? '—')}</strong>
                      {r.description ? <span className="dash-sub">{String(r.description)}</span> : null}
                    </td>
                    <td>{inr(num(r.price))}</td>
                    <td>
                      {int(r.quantity)} {String(r.unit ?? '')}
                    </td>
                    <td>{num(r.gstRate ?? r.gst_rate)}%</td>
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