/**
 * Client-only session for the web app (demo data until API is connected).
 */

const TOKEN_KEY = 'crux_token';
const USER_KEY = 'crux_user';

export type CruxUser = { id: number | string; name?: string; email: string };

type AuthResult = { success: boolean; message: string; data?: { token: string; user: CruxUser } };

function persist(user: CruxUser, remember: boolean) {
  const store = remember ? localStorage : sessionStorage;
  try {
    store.setItem(TOKEN_KEY, 'demo');
    store.setItem(USER_KEY, JSON.stringify(user));
  } catch {
    /* ignore */
  }
}

export async function login(email: string, _password: string, remember: boolean): Promise<AuthResult> {
  const user: CruxUser = {
    id: 'demo',
    email,
    name: email.split('@')[0]?.replace(/\./g, ' ') || 'Demo User',
  };
  persist(user, remember);
  return { success: true, message: 'Signed in successfully.', data: { token: 'demo', user } };
}

export async function register(name: string, email: string, _password: string, remember: boolean): Promise<AuthResult> {
  const user: CruxUser = { id: 'demo', email, name: name.trim() || 'Demo User' };
  persist(user, remember);
  return { success: true, message: 'Account created successfully.', data: { token: 'demo', user } };
}

export async function forgotPassword(_email: string): Promise<AuthResult> {
  return {
    success: true,
    message: 'If that email has an account, a reset link is on its way.',
  };
}

export function getToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function currentUser(): CruxUser | null {
  try {
    const raw = localStorage.getItem(USER_KEY) ?? sessionStorage.getItem(USER_KEY);
    const token = getToken();
    return raw && token ? (JSON.parse(raw) as CruxUser) : null;
  } catch {
    return null;
  }
}

export function logout() {
  try {
    [localStorage, sessionStorage].forEach((s) => {
      s.removeItem(TOKEN_KEY);
      s.removeItem(USER_KEY);
    });
  } catch {
    /* ignore */
  }
}