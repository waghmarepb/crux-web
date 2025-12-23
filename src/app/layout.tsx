
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CRUX - Bharat ka Smart Billing App',
  description: 'Voice-Enabled Invoice Creation with Real-Time Thermal Printing. Made for Indian Businesses.',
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
