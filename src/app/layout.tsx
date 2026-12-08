
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CRUX Invoice — GST invoicing for your business',
  description:
    'Create GST invoices, manage customers and products, export PDF bills, run reports, and sync with your CRUX account. Built for Indian businesses.',
  icons: {
    icon: [{ url: '/assets/crux-invoice-icon.png', type: 'image/png' }],
    apple: [{ url: '/assets/crux-invoice-icon.png' }],
  },
  openGraph: {
    title: 'CRUX Invoice — GST invoicing for your business',
    description:
      'Professional invoices, customer & product management, PDF export, reports, sync, and secure sign-in.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@300;400;600;800&family=JetBrains+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
