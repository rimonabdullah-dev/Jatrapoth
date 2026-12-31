import { createContext, useState } from 'react';
import * as authService from '../services/auth.js';

const AuthContext = createContext(null);

const STORAGE_KEY = 'jatrapoth_user';

function readStoredUser() {
  try {
    const user = JSON.parse(localStorage.getItem(STORAGE_KEY));
    // Drop sessions saved by the old mock login, which could contain a password.
    if (user?.id && !user.password) return user;
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage unavailable or invalid: start logged out.
  }
  return null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  const saveSession = (session) => {
    setUser(session);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch {
      // ignore
    }
    return session;
  };

  const login = async (credentials) => saveSession(await authService.login(credentials));

  const updateProfile = async (details) =>
    saveSession(await authService.updateProfile(user.id, details));

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  // Registering does not log the user in.
  const register = (details) => authService.register(details);

  return (
    <AuthContext.Provider value={{ user, login, logout, register, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
