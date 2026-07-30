import { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { currencyForCountry } from '../data/currency.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('gd_user', null);

  const signup = ({ name, email, country }) => {
    const newUser = { name, email, country };
    setUser(newUser);
    return currencyForCountry(country);
  };

  const login = () => {
    // Demo auth: reuses the already-stored account, since there's no real backend.
    if (user) return currencyForCountry(user.country);
    return null;
  };

  const logout = () => setUser(null);

  const value = useMemo(() => ({ user, signup, login, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
