import type { IconType } from 'react-icons';
import {
  FiBarChart2,
  FiCloud,
  FiPenTool,
  FiBox,
  FiClock,
  FiFileText,
  FiLock,
  FiPercent,
  FiPrinter,
  FiUsers,
} from 'react-icons/fi';

/** Set this to the Play Store / App Store link once the app is published. */
export const APP_DOWNLOAD_URL = '';

/** Sign-in page of the CRUX web app. */
export const WEB_APP_URL = '/login';

export const APP_TAGLINE = 'The Invoice for everyone';

export const NAV_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#invoice', label: 'Invoices' },
  { href: '#reports', label: 'Reports' },
  { href: '#security', label: 'Security' },
  { href: '#faq', label: 'FAQ' },
] as const;

/** Footer columns (scoped classes — avoid globals `.footer-links`). */
export const FOOTER_NAV = {
  product: [
    { href: '#features', label: 'Features' },
    { href: '#invoice', label: 'Invoices' },
    { href: '#reports', label: 'Reports' },
  ],
  learn: [
    { href: '#how', label: 'How it works' },
    { href: '#security', label: 'Security' },
    { href: '#faq', label: 'FAQ' },
    { href: '#download', label: 'Get the app' },
  ],
} as const;

export const STATEMENT_TEXT =
  'Set up your business once. Pick a customer, add products, and CRUX works out the GST, then hands you a PDF with your bank details, terms and signature already on it.';

export const TRUST_POINTS = [
  'CGST & SGST calculated for you',
  'PDF with your signature',
  'Paid, pending & overdue at a glance',
  'PIN & fingerprint lock',
  'Backup, restore & cloud sync',
] as const;

export const HERO_HIGHLIGHTS: { icon: IconType; title: string; text: string }[] = [
  { icon: FiPercent, title: 'Auto GST', text: 'CGST + SGST split' },
  { icon: FiPenTool, title: 'Signed PDFs', text: 'With your signature' },
  { icon: FiClock, title: 'Payment status', text: 'Track who has paid' },
  { icon: FiLock, title: 'App lock', text: 'PIN & fingerprint' },
  { icon: FiCloud, title: 'Backup & sync', text: 'Restore anytime' },
];

export type Feature = { icon: IconType; title: string; text: string };

export const FEATURES: Feature[] = [
  {
    icon: FiPercent,
    title: 'GST worked out for you',
    text: 'Give each product its GST rate (18% by default) and CRUX splits CGST and SGST on every invoice.',
  },
  {
    icon: FiFileText,
    title: 'Invoices in a few taps',
    text: 'Pick a customer, add items, set quantities. The subtotal, tax and total update as you go.',
  },
  {
    icon: FiUsers,
    title: 'Customer book',
    text: 'Name, phone, email, address and GST number for every customer, ready to drop into any invoice.',
  },
  {
    icon: FiBox,
    title: 'Products & stock',
    text: 'Price, stock quantity, GST rate and unit, from Piece, Box and Kg to Dozen, Pair and Bundle.',
  },
  {
    icon: FiPrinter,
    title: 'PDFs ready to send',
    text: 'Generate a clean PDF with your business, bank details, terms and signature. Print it or share it.',
  },
  {
    icon: FiBarChart2,
    title: 'Business reports',
    text: 'Total revenue, monthly trends, top customers and top products, all in one overview.',
  },
  {
    icon: FiClock,
    title: 'Outstanding & aging',
    text: 'See who owes you, customer by customer, with an aging view of overdue amounts.',
  },
  {
    icon: FiLock,
    title: 'Locked & backed up',
    text: 'PIN and fingerprint lock, backup to a file, restore anytime, and cloud sync when signed in.',
  },
];

export const INVOICE_POINTS = [
  { title: 'From & Bill to', text: 'Your business details and the customer’s, including GST numbers.' },
  { title: 'Items with rate & quantity', text: 'Every product line with its unit, rate and amount.' },
  { title: 'Subtotal, CGST, SGST & total', text: 'Tax split and totalled automatically.' },
  { title: 'Bank details & terms', text: 'Account number, IFSC and your terms on every invoice.' },
  { title: 'Your signature', text: 'Drawn once in the app, printed above “Authorized Signatory”.' },
] as const;

export const STEPS = [
  {
    title: 'Set up your company',
    text: 'Business info, GST and PAN, bank details, and your signature. One time only.',
  },
  {
    title: 'Add customers & products',
    text: 'Save customers with their GST number, and products with price, unit and GST rate.',
  },
  {
    title: 'Create the invoice',
    text: 'Select a customer, add items, add a note. Tax and totals are calculated for you.',
  },
  {
    title: 'Preview, PDF & share',
    text: 'Check the preview, generate the PDF, then print or share it with your customer.',
  },
] as const;

export const SECURITY = {
  lock: {
    title: 'App lock',
    text: 'Keep your business data private on a shared or lost phone.',
    points: ['PIN lock for the whole app', 'Fingerprint unlock on supported phones', 'Change your PIN anytime'],
  },
  backup: {
    title: 'Backup & sync',
    text: 'Your data is never stuck on one phone.',
    points: [
      'Share a backup or save it to your device',
      'Restore everything from a backup file',
      'Upload to and download from the cloud when signed in',
    ],
  },
  included: ['Customers', 'Products', 'Invoices with items', 'Business profile', 'Bank details', 'Signature'],
} as const;

export const FAQS = [
  {
    q: 'Does CRUX calculate GST automatically?',
    a: 'Yes. You set a GST rate on each product (18% by default), and CRUX calculates CGST and SGST for every item and adds them to the invoice total.',
  },
  {
    q: 'Can I add my bank details, terms and signature to invoices?',
    a: 'Yes. Add your bank name, account number and IFSC, write your own terms & conditions, and draw your signature in the app. They appear on every invoice and PDF.',
  },
  {
    q: 'How do I send an invoice to my customer?',
    a: 'Open the invoice preview and tap Generate PDF to print or save it, or use Share from the invoices list.',
  },
  {
    q: 'What reports does CRUX give me?',
    a: 'An overview (revenue, paid, pending, overdue, monthly revenue, top customers and products), a GST report by month or year with CGST, SGST, IGST, B2B vs B2C and a rate breakdown, and an outstanding report with aging analysis.',
  },
  {
    q: 'What happens to my data if I change phones?',
    a: 'Back up to a file and restore it on the new phone, or sign in and use cloud sync to upload from one phone and download on the other.',
  },
  {
    q: 'Is my data protected?',
    a: 'You can turn on a PIN lock for the app and unlock with your fingerprint on supported phones.',
  },
] as const;
