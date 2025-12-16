import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from '@/types/kaizen';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsers: Record<UserRole, User> = {
  operator: { id: '1', name: 'John Operator', email: 'operator@kaizen.com', role: 'operator', plant: 'Plant A' },
  supervisor: { id: '2', name: 'Sarah Supervisor', email: 'supervisor@kaizen.com', role: 'supervisor', plant: 'Plant A' },
  ci_lead: { id: '3', name: 'Mike CI Lead', email: 'cilead@kaizen.com', role: 'ci_lead', plant: 'Plant A' },
  plant_head: { id: '4', name: 'Diana Plant Head', email: 'planthead@kaizen.com', role: 'plant_head', plant: 'Plant A' },
  admin: { id: '5', name: 'Admin User', email: 'admin@kaizen.com', role: 'admin' },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string, role: UserRole) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    setUser(mockUsers[role]);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
