import { useCallback, useEffect, useState } from 'react';
import type { SessionUser } from './types';

const STORAGE_KEY = 'mercado-angola-session';

function parse(raw: string | null): SessionUser | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    if (typeof data?.name === 'string' && typeof data?.email === 'string' && typeof data?.accountType === 'string') {
      return data as SessionUser;
    }
    return null;
  } catch {
    return null;
  }
}

export function useSession() {
  const [user, setUser] = useState<SessionUser | null>(() => parse(localStorage.getItem(STORAGE_KEY)));

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  const signIn = useCallback((u: SessionUser) => setUser(u), []);
  const signOut = useCallback(() => setUser(null), []);

  return { user, signIn, signOut };
}
