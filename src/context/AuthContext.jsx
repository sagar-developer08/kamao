import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

const MOCK_USERS = {
  entrepreneur: {
    username: 'entrepreneur',
    password: 'demo123',
    role: 'entrepreneur',
    name: 'Priya Sharma',
    avatar: 'PS',
    business: 'GreenHarvest Organics Pvt. Ltd.',
  },
  admin: {
    username: 'admin',
    password: 'demo123',
    role: 'admin',
    name: 'Programme Administrator',
    avatar: 'AD',
    business: null,
  },
};

function loadSession() {
  try {
    const raw = localStorage.getItem('msme_auth');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadSession);

  const login = useCallback((username, password, role) => {
    const mock = MOCK_USERS[role];
    if (mock && mock.username === username && mock.password === password) {
      const session = { role: mock.role, name: mock.name, avatar: mock.avatar, business: mock.business };
      localStorage.setItem('msme_auth', JSON.stringify(session));
      setUser(session);
      return { ok: true, role: mock.role };
    }
    return { ok: false, error: 'Invalid username or password' };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('msme_auth');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
