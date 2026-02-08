import React, { useEffect, useState, createContext, useContext } from 'react';
import { User } from '../types';
import { mockUsers } from '../data/mockData';
interface AuthContextType {
  user: User | null;
  login: (email: string, role: 'user' | 'admin') => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  deleteAccount: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export function AuthProvider({ children }: {children: React.ReactNode;}) {
  const [user, setUser] = useState<User | null>(null);
  // Simulate persistence
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);
  const login = (email: string, role: 'user' | 'admin') => {
    // In a real app, we would validate credentials against a backend
    // Here we just find a mock user with the requested role
    const mockUser = mockUsers.find((u) => u.role === role) || mockUsers[0];
    // Create a session user based on the mock user but with the entered email if needed
    const sessionUser = {
      ...mockUser,
      // If we found a generic mock user, we might want to override the email
      // if it was a "new" login, but for this demo we'll stick to the mock data
      // or the email provided if it's not in mock data (simulating new user)
      email: email
    };
    setUser(sessionUser);
    localStorage.setItem('user', JSON.stringify(sessionUser));
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };
  const updateUser = (updates: Partial<User>) => {
    if (!user) return;
    const updatedUser = {
      ...user,
      ...updates
    };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };
  const deleteAccount = () => {
    setUser(null);
    localStorage.removeItem('user');
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        updateUser,
        deleteAccount,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin'
      }}>

      {children}
    </AuthContext.Provider>);

}
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}