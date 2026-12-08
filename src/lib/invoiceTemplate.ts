export const INVOICE_TEMPLATE_IDS = ['classic', 'white', 'sky', 'mint', 'blush'] as const;

export type InvoiceTemplateId = (typeof INVOICE_TEMPLATE_IDS)[number];

export const INVOICE_TEMPLATE_OPTIONS: {
  id: InvoiceTemplateId;
  title: string;
  description: string;
  badge?: string;
}[] = [
  {
    id: 'classic',
    title: 'CRUX',
    description: 'Orange artwork — default.',
    badge: 'Default',
  },
  {
    id: 'white',
    title: 'White',
    description: 'Plain white paper.',
  },
  {
    id: 'sky',
    title: 'Sky',
    description: 'Soft blue tint.',
  },
  {
    id: 'mint',
    title: 'Mint',
    description: 'Light green tint.',
  },
  {
    id: 'blush',
    title: 'Blush',
    description: 'Warm rose tint.',
  },
];

export function resolveInvoiceTemplate(profile: Record<string, unknown> | null | undefined): InvoiceTemplateId {
  const raw = String(profile?.invoiceTemplate ?? profile?.invoice_template ?? 'classic');
  if ((INVOICE_TEMPLATE_IDS as readonly string[]).includes(raw)) {
    return raw as InvoiceTemplateId;
  }
  return 'classic';
}

export function invoiceTemplateClass(template: InvoiceTemplateId): string {
  return `inv-doc-tpl-${template}`;
}

export function usesClassicInvoiceArtwork(template: InvoiceTemplateId): boolean {
  return template === 'classic';
}