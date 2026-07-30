import { createContext, useContext, useMemo } from 'react';
import { useAuth } from './AuthContext.jsx';
import { formatPrice, currencyForCountry } from '../data/currency.js';

const CurrencyContext = createContext(null);

// Currency is derived purely from the country given at login/signup — no manual picker.
export function CurrencyProvider({ children }) {
  const { user } = useAuth();
  const currency = user ? currencyForCountry(user.country) : 'USD';

  const value = useMemo(
    () => ({
      currency,
      format: (usd) => formatPrice(usd, currency)
    }),
    [currency]
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
