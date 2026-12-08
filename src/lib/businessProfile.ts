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
    signature: typeof p.signature === 'string' && p.signature.length > 0 ? p.signature : null,
  };
}

const PROFILE_SETTINGS_KEY = 'crux_profile_settings';

export function loadProfileSettingsOverrides(): Record<string, unknown> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(PROFILE_SETTINGS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function persistProfileSettings(patch: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  const prev = loadProfileSettingsOverrides();
  const next = { ...prev, ...patch };
  localStorage.setItem(PROFILE_SETTINGS_KEY, JSON.stringify(next));
}