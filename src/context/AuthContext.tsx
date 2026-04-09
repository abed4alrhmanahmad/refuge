import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { AuthUser, LoginCredentials, SignupCredentials } from '../types';

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (creds: LoginCredentials) => Promise<{ success: boolean; error?: string }>;
  signup: (creds: SignupCredentials) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

type StoredUser = AuthUser & { password: string };

const AUTH_USERS_KEY = 'refuge.auth.users';
const AUTH_SESSION_KEY = 'refuge.auth.session';

const isBrowser = typeof window !== 'undefined';

const toAuthUser = ({ password: _pw, ...authUser }: StoredUser): AuthUser => authUser;

const loadStoredUsers = (): StoredUser[] => {
  if (!isBrowser) return [];
  try {
    const raw = window.localStorage.getItem(AUTH_USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredUser[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveStoredUsers = (users: StoredUser[]) => {
  if (!isBrowser) return;
  window.localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
};

const saveSession = (email: string) => {
  if (!isBrowser) return;
  window.localStorage.setItem(AUTH_SESSION_KEY, email);
};

const clearSession = () => {
  if (!isBrowser) return;
  window.localStorage.removeItem(AUTH_SESSION_KEY);
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useState<StoredUser[]>(() => loadStoredUsers());
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    saveStoredUsers(users);
  }, [users]);

  useEffect(() => {
    if (!isBrowser) return;
    const activeEmail = window.localStorage.getItem(AUTH_SESSION_KEY);
    if (!activeEmail) return;
    const found = users.find(u => u.email.toLowerCase() === activeEmail.toLowerCase());
    if (found) {
      setUser(toAuthUser(found));
    } else {
      clearSession();
    }
  }, [users]);

  const login = async (creds: LoginCredentials): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    // Simulate API call delay
    await new Promise(r => setTimeout(r, 900));
    const normalizedEmail = creds.email.trim().toLowerCase();
    const found = users.find(u => u.email.toLowerCase() === normalizedEmail && u.password === creds.password);
    setIsLoading(false);
    if (!found) {
      return { success: false, error: 'Invalid email or password. Please check your details or create an account.' };
    }
    const authUser = toAuthUser(found);
    setUser(authUser);
    saveSession(authUser.email);
    return { success: true };
  };

  const signup = async (creds: SignupCredentials): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    const normalizedEmail = creds.email.trim().toLowerCase();
    const exists = users.find(u => u.email.toLowerCase() === normalizedEmail);
    setIsLoading(false);
    if (exists) {
      return { success: false, error: 'An account with this email already exists.' };
    }
    const newStoredUser: StoredUser = {
      id: `user-${Date.now()}`,
      firstName: creds.firstName.trim(),
      lastName: creds.lastName.trim(),
      email: normalizedEmail,
      phone: creds.phone?.trim() || undefined,
      password: creds.password,
      role: creds.role,
      joinedAt: new Date().toISOString().split('T')[0],
    };
    setUsers(prev => [...prev, newStoredUser]);
    const newUser = toAuthUser(newStoredUser);
    setUser(newUser);
    saveSession(newUser.email);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    clearSession();
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
