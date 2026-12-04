import { createContext, useContext } from 'react';

export const AuthContext = createContext(null);

// { token, user, login(email, password), logout(), notice, clearNotice() }
export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth debe usarse dentro de <AuthProvider>.');
  return value;
}
