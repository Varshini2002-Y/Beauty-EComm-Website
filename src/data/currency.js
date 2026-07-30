export const CURRENCIES = {
  USD: { symbol: '$', rate: 1, decimals: 2 },
  EUR: { symbol: '€', rate: 0.92, decimals: 2 },
  GBP: { symbol: '£', rate: 0.79, decimals: 2 },
  INR: { symbol: '₹', rate: 83.1, decimals: 0 },
  CAD: { symbol: 'C$', rate: 1.36, decimals: 2 },
  AUD: { symbol: 'A$', rate: 1.52, decimals: 2 },
  JPY: { symbol: '¥', rate: 149, decimals: 0 },
  KGS: { symbol: 'с', rate: 87, decimals: 0 }
};

export const COUNTRIES = [
  { code: 'US', name: 'United States', currency: 'USD' },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP' },
  { code: 'IE', name: 'Ireland', currency: 'EUR' },
  { code: 'DE', name: 'Germany', currency: 'EUR' },
  { code: 'FR', name: 'France', currency: 'EUR' },
  { code: 'ES', name: 'Spain', currency: 'EUR' },
  { code: 'IT', name: 'Italy', currency: 'EUR' },
  { code: 'NL', name: 'Netherlands', currency: 'EUR' },
  { code: 'IN', name: 'India', currency: 'INR' },
  { code: 'CA', name: 'Canada', currency: 'CAD' },
  { code: 'AU', name: 'Australia', currency: 'AUD' },
  { code: 'NZ', name: 'New Zealand', currency: 'AUD' },
  { code: 'JP', name: 'Japan', currency: 'JPY' },
  { code: 'KG', name: 'Kyrgyzstan', currency: 'KGS' }
];

export function currencyForCountry(countryCode) {
  const c = COUNTRIES.find((c) => c.code === countryCode);
  return c ? c.currency : 'USD';
}

export function formatPrice(usdAmount, code) {
  const c = CURRENCIES[code] || CURRENCIES.USD;
  const converted = usdAmount * c.rate;
  const num = c.decimals === 0 ? Math.round(converted).toLocaleString() : converted.toFixed(c.decimals);
  return `${c.symbol}${num}`;
}
