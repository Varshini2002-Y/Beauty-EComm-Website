import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { findProduct } from '../data/products.js';
import { useToast } from './ToastContext.jsx';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useLocalStorage('gd_wishlist', []);
  const { showToast } = useToast();

  const isWishlisted = (id) => wishlist.includes(id);

  const toggleWishlist = (id) => {
    const product = findProduct(id);
    setWishlist((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      if (product) showToast(next.includes(id) ? `${product.name} added to wishlist` : `${product.name} removed from wishlist`);
      return next;
    });
  };

  const removeFromWishlist = (id) => setWishlist((prev) => prev.filter((x) => x !== id));

  const value = { wishlist, isWishlisted, toggleWishlist, removeFromWishlist };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  return useContext(WishlistContext);
}
