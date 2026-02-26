import { useCallback, useEffect, useState } from 'react';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'DIY' | 'Planner' | 'Corporate';
  tier: 'Bronze' | 'Silver' | 'Gold';
  profileComplete: boolean;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
  updateRole: (role: string) => Promise<void>;
  updateTier: (tier: string) => Promise<void>;
}

export interface SignupData {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  role: string;
  tier?: string;
}

import { ReactNode, createContext, useContext } from 'react';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }

    setLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    // API call implementation in next section
  }, []);

  const signup = useCallback(async (data: SignupData) => {
    // API call implementation in next section
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  }, []);

  const updateRole = useCallback(async (role: string) => {
    // API call implementation
  }, []);

  const updateTier = useCallback(async (tier: string) => {
    // API call implementation
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateRole, updateTier }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
