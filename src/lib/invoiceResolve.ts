import { DEMO_DASHBOARD, num } from './cruxDemoData';
import type { DraftInvoiceItem } from './invoiceMath';
import { lineAmount } from './invoiceMath';

export type ResolvedInvoice = {
  id: number | string;
  invoiceNumber: string;
  invoiceDate: Date;
  customerId: string;
  notes: string;
  status: string;
  items: DraftInvoiceItem[];
};

function findCustomerForInvoice(inv: Record<string, unknown>) {
  const customers = DEMO_DASHBOARD.customers;
  if (inv.customer_id != null) {
    const byId = customers.find((c) => String(c.id) === String(inv.customer_id));
    if (byId) return byId;
  }
  const name = String(inv.customerName ?? inv.customer_name ?? '');
  return customers.find((c) => String(c.name) === name) ?? customers[0];
}

function parseItems(inv: Record<string, unknown>, fallbackSubtotal: number): DraftInvoiceItem[] {
  const raw = inv.items;
  if (Array.isArray(raw) && raw.length > 0) {
    return raw.map((row, index) => {
      const r = row as Record<string, unknown>;
      const price = num(r.price);
      const quantity = num(r.quantity) || 1;
      const amount = num(r.amount) || lineAmount(price, quantity);
      return {
        key: `item-${index}-${r.product_id ?? r.productId ?? index}`,
        productId: Number(r.product_id ?? r.productId ?? index),
        productName: String(r.product_name ?? r.productName ?? 'Item'),
        description: String(r.description ?? ''),
        quantity,
        unit: String(r.unit ?? 'pcs'),
        price,
        gstRate: num(r.gst_rate ?? r.gstRate ?? 18),
        amount,
      };
    });
  }

  const subtotal = Math.max(1, Math.round(fallbackSubtotal / 1.18));
  return [
    {
      key: 'fallback-0',
      productId: 1,
      productName: 'Professional services',
      description: 'As per agreement',
      quantity: 1,
      unit: 'job',
      price: subtotal,
      gstRate: 18,
      amount: subtotal,
    },
  ];
}

export function resolveInvoiceDetail(inv: Record<string, unknown>): ResolvedInvoice {
  const customer = findCustomerForInvoice(inv);
  const id: string | number = (inv.id as string | number | undefined) ?? '';
  const invoiceNumber = String(inv.invoiceNumber ?? inv.invoice_number ?? '—');
  const dateStr = String(inv.invoiceDate ?? inv.invoice_date ?? '');
  const invoiceDate = dateStr ? new Date(dateStr.slice(0, 10)) : new Date();
  const notes = String(inv.notes ?? 'Thank you for your business.');
  const status = String(inv.status ?? 'pending');
  const items = parseItems(inv, num(inv.total));

  return {
    id,
    invoiceNumber,
    invoiceDate,
    customerId: String(customer?.id ?? ''),
    notes,
    status,
    items,
  };
}

export function invoiceRowFromDraft(
  resolved: ResolvedInvoice,
  customerName: string,
  total: number,
): Record<string, unknown> {
  return {
    id: resolved.id,
    invoice_number: resolved.invoiceNumber,
    customer_id: Number(resolved.customerId) || resolved.customerId,
    customer_name: customerName,
    invoice_date: resolved.invoiceDate.toISOString().slice(0, 10),
    total: Math.round(total),
    status: resolved.status,
    notes: resolved.notes,
    items: resolved.items.map((item) => ({
      product_id: item.productId,
      product_name: item.productName,
      description: item.description,
      quantity: item.quantity,
      unit: item.unit,
      price: item.price,
      gst_rate: item.gstRate,
      amount: item.amount,
    })),
  };
}