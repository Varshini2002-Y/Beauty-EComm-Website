import { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { findProduct } from '../data/products.js';
import { useToast } from './ToastContext.jsx';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('gd_cart', []);
  const { showToast } = useToast();

  const addToCart = (productId, qty = 1, shade = null) => {
    const product = findProduct(productId);
    setCart((prev) => {
      const existing = prev.find((c) => c.id === productId && c.shade === shade);
      if (existing) {
        return prev.map((c) => (c === existing ? { ...c, qty: c.qty + qty } : c));
      }
      return [...prev, { id: productId, qty, shade }];
    });
    if (product) showToast(`${product.name} added to bag`);
  };

  const updateQty = (productId, shade, qty) => {
    const product = findProduct(productId);
    setCart((prev) =>
      prev
        .map((c) => (c.id === productId && c.shade === shade ? { ...c, qty } : c))
        .filter((c) => c.qty > 0)
    );
    if (product) showToast(qty <= 0 ? `${product.name} removed from bag` : `${product.name} updated`);
  };

  const removeFromCart = (productId, shade) => {
    const product = findProduct(productId);
    setCart((prev) => prev.filter((c) => !(c.id === productId && c.shade === shade)));
    if (product) showToast(`${product.name} removed from bag`);
  };

  const clearCart = () => setCart([]);

  const detailedItems = useMemo(
    () =>
      cart
        .map((c) => {
          const p = findProduct(c.id);
          if (!p) return null;
          return { ...c, product: p };
        })
        .filter(Boolean),
    [cart]
  );

  const cartCount = cart.reduce((sum, c) => sum + c.qty, 0);
  const subtotal = detailedItems.reduce((sum, c) => sum + c.product.price * c.qty, 0);

  const value = { cart, detailedItems, addToCart, updateQty, removeFromCart, clearCart, cartCount, subtotal };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
