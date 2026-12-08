import type { Metadata } from 'next';
import LoginForm from './LoginForm';

export const metadata: Metadata = {
  title: 'Sign in — CRUX Invoice',
  description: 'Sign in to your CRUX Invoice account.',
};

export default function LoginPage() {
  return <LoginForm />;
}
