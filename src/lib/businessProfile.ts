import { DEMO_DASHBOARD } from './cruxDemoData';
import type { InvoiceDocProfile } from '../components/dashboard/InvoiceDocument';

export function profileToInvoiceDoc(profile: Record<string, unknown> | null | undefined): InvoiceDocProfile {
  const p = profile ?? DEMO_DASHBOARD.profile;
  const terms = p.termsAndConditions;
  return {
    businessName: String(p.businessName ?? ''),
    address: String(p.address ?? ''),
    email: String(p.email ?? ''),
    phone: String(p.phone ?? ''),
    gstNumber: String(p.gstNumber ?? p.gst_number ?? ''),
    bankName: String(p.bankName ?? p.bank_name ?? ''),
    accountNumber: String(p.accountNumber ?? p.account_number ?? ''),
    ifscCode: String(p.ifscCode ?? p.ifsc_code ?? ''),
    termsAndConditions: Array.isArray(terms) ? terms.map(String) : [],
  };
}