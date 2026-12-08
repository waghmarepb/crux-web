import type { Metadata } from 'next';
import DashboardApp from '../../components/dashboard/DashboardApp';

export const metadata: Metadata = {
  title: 'Dashboard — CRUX Invoice',
  description: 'Manage customers, products, invoices, and reports on the web.',
};

export default function DashboardPage() {
  return <DashboardApp />;
}