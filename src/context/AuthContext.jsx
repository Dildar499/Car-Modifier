import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService';
import { AUTH_TOKEN_KEY } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => authService.getStoredAdmin());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function bootstrap() {
      const token = localStorage.getItem(AUTH_TOKEN_KEY);
      if (!token) {
        if (mounted) {
          setAdmin(null);
          setLoading(false);
        }
        return;
      }
      try {
        const me = await authService.me();
        if (mounted) setAdmin(me);
      } catch {
        localStorage.removeItem(AUTH_TOKEN_KEY);
        if (mounted) setAdmin(null);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    bootstrap();

    const onForcedLogout = () => {
      setAdmin(null);
    };
    window.addEventListener('apex-auth-logout', onForcedLogout);
    return () => {
      mounted = false;
      window.removeEventListener('apex-auth-logout', onForcedLogout);
    };
  }, []);

  const value = useMemo(
    () => ({
      admin,
      isAuthenticated: !!admin,
      loading,
      async login(credentials) {
        const data = await authService.login(credentials);
        setAdmin(data?.admin || null);
        return data;
      },
      async logout() {
        await authService.logout();
        setAdmin(null);
      },
      setAdmin,
    }),
    [admin, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
