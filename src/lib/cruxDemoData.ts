/** Static demo data for UI-only crux-web (no backend). */

export const inr = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(
    n,
  );

export function num(v: unknown): number {
  if (v == null) return 0;
  if (typeof v === 'number') return v;
  if (typeof v === 'string') return parseFloat(v) || 0;
  return 0;
}

export function int(v: unknown): number {
  if (v == null) return 0;
  if (typeof v === 'number') return Math.trunc(v);
  if (typeof v === 'string') return parseInt(v, 10) || 0;
  return 0;
}

export type DemoDashboard = {
  summary: {
    overview: Record<string, unknown>;
    financials: Record<string, unknown>;
    currentMonth: Record<string, unknown>;
    topCustomers: Record<string, unknown>[];
  };
  customers: Record<string, unknown>[];
  products: Record<string, unknown>[];
  invoices: Record<string, unknown>[];
  profile: Record<string, unknown>;
  reports: {
    gst: Record<string, unknown>;
    outstanding: Record<string, unknown>;
  };
};

export const DEMO_DASHBOARD: DemoDashboard = {
  summary: {
    overview: {
      totalCustomers: 24,
      totalProducts: 18,
      totalInvoices: 156,
      paidInvoices: 112,
      pendingInvoices: 32,
      overdueInvoices: 12,
    },
    financials: {
      totalRevenue: 2847500,
      paidAmount: 2103400,
      pendingAmount: 521800,
      overdueAmount: 222300,
    },
    currentMonth: {
      month: 'December 2025',
      invoiceCount: 18,
      totalAmount: 342600,
      totalGST: 52140,
      growthPercentage: 12.4,
    },
    topCustomers: [
      { id: 1, name: 'Shree Ganesh Traders', totalAmount: 485200 },
      { id: 2, name: 'Pune Tech Solutions', totalAmount: 312400 },
      { id: 3, name: 'Mahalaxmi Stores', totalAmount: 198750 },
      { id: 4, name: 'Kulkarni & Sons', totalAmount: 156000 },
      { id: 5, name: 'Western Spices Co.', totalAmount: 124500 },
    ],
  },
  customers: [
    {
      id: 1,
      name: 'Shree Ganesh Traders',
      email: 'accounts@ganeshtraders.in',
      phone: '+91 98230 44120',
      gst_number: '27AABCG1234F1Z5',
      address: 'Shop 12, Market Yard, Pune 411037',
    },
    {
      id: 2,
      name: 'Pune Tech Solutions',
      email: 'billing@punetech.io',
      phone: '+91 90112 88776',
      gst_number: '27AAECP9876K1Z2',
      address: '3rd Floor, IT Park, Hinjawadi, Pune 411057',
    },
    {
      id: 3,
      name: 'Mahalaxmi Stores',
      email: 'mahalaxmi@example.com',
      phone: '+91 97655 22110',
      gst_number: '27ABCPM4455H1Z8',
      address: 'FC Road, Shivajinagar, Pune 411004',
    },
    {
      id: 4,
      name: 'Kulkarni & Sons',
      email: 'info@kulkarnisons.com',
      phone: '+91 98901 33445',
      gst_number: '',
      address: 'Kothrud, Pune 411038',
    },
    {
      id: 5,
      name: 'Western Spices Co.',
      email: 'orders@westernspices.in',
      phone: '+91 91234 55667',
      gst_number: '27AAFCS7788M1Z1',
      address: 'MIDC Chakan, Pune 410501',
    },
  ],
  products: [
    { id: 1, name: 'Consulting — hourly', description: 'Professional services', price: 2500, quantity: 0, unit: 'hr', gst_rate: 18 },
    { id: 2, name: 'Thermal paper rolls', description: '80mm × 50m', price: 185, quantity: 240, unit: 'pcs', gst_rate: 12 },
    { id: 3, name: 'GST filing package', description: 'Monthly retainer', price: 4999, quantity: 0, unit: 'mo', gst_rate: 18 },
    { id: 4, name: 'Barcode scanner', description: 'USB handheld', price: 3200, quantity: 12, unit: 'pcs', gst_rate: 18 },
  ],
  invoices: [
    {
      id: 101,
      invoice_number: 'INV-2025-156',
      customer_id: 1,
      customer_name: 'Shree Ganesh Traders',
      invoice_date: '2025-12-06',
      total: 45820,
      status: 'paid',
      notes: 'Payment received. Thank you.',
      items: [
        { product_id: 3, product_name: 'GST filing package', quantity: 2, unit: 'mo', price: 4999, gst_rate: 18, amount: 9998 },
        { product_id: 2, product_name: 'Thermal paper rolls', quantity: 120, unit: 'pcs', price: 185, gst_rate: 12, amount: 22200 },
      ],
    },
    {
      id: 102,
      invoice_number: 'INV-2025-155',
      customer_id: 2,
      customer_name: 'Pune Tech Solutions',
      invoice_date: '2025-12-05',
      total: 89200,
      status: 'pending',
      notes: 'Net 15 days.',
      items: [
        { product_id: 1, product_name: 'Consulting — hourly', quantity: 30, unit: 'hr', price: 2500, gst_rate: 18, amount: 75000 },
      ],
    },
    { id: 103, invoice_number: 'INV-2025-154', customer_id: 5, customer_name: 'Western Spices Co.', invoice_date: '2025-12-03', total: 23450, status: 'paid' },
    { id: 104, invoice_number: 'INV-2025-153', customer_id: 4, customer_name: 'Kulkarni & Sons', invoice_date: '2025-11-28', total: 15600, status: 'overdue' },
    { id: 105, invoice_number: 'INV-2025-152', customer_id: 3, customer_name: 'Mahalaxmi Stores', invoice_date: '2025-11-25', total: 32100, status: 'pending' },
    { id: 106, invoice_number: 'INV-2025-151', customer_id: 2, customer_name: 'Pune Tech Solutions', invoice_date: '2025-11-22', total: 67500, status: 'paid' },
  ],
  profile: {
    businessName: 'Prakrut Systems',
    ownerName: 'Demo User',
    email: 'demo@crux.invoice',
    phone: '+91 98765 43210',
    gstNumber: '27AAECP1234A1Z9',
    panNumber: 'AAECP1234A',
    address: 'Baner, Pune, Maharashtra 411045',
    bankName: 'HDFC Bank',
    accountNumber: '50200012345678',
    ifscCode: 'HDFC0001234',
    termsAndConditions: [
      'Payment is due within 15 days of invoice date.',
      'Late payments may attract interest at 1.5% per month.',
      'Subject to Pune jurisdiction only.',
    ],
    statistics: {
      totalCustomers: 24,
      totalProducts: 18,
      totalInvoices: 156,
      totalRevenue: 2847500,
    },
  },
  reports: {
    gst: {
      period: { monthName: 'December 2025' },
      summary: {
        totalInvoices: 18,
        taxableAmount: 290460,
        totalCGST: 26070,
        totalSGST: 26070,
        totalGST: 52140,
      },
    },
    outstanding: {
      summary: {
        totalOutstanding: 744100,
        pendingCount: 32,
        pendingAmount: 521800,
        overdueCount: 12,
        overdueAmount: 222300,
      },
    },
  },
};

export function delay(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms));
}