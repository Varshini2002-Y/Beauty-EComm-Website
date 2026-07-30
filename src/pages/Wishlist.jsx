import { Link } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useCurrency } from '../context/CurrencyContext.jsx';
import { findProduct } from '../data/products.js';

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { format } = useCurrency();

  const items = wishlist.map(findProduct).filter(Boolean);

  return (
    <div className="bg-cream dark:bg-darkBg text-ink dark:text-white min-h-screen">
      <Header />
      <div className="max-w-[1200px] mx-auto px-6 pt-8 pb-16">
        <h1 className="font-display font-extrabold text-[30px] mb-6">Your Wishlist</h1>

        {items.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-darkCard rounded-3xl">
            <div className="text-5xl mb-4">♡</div>
            <div className="text-xl font-bold mb-2">Your wishlist is empty</div>
            <p className="text-subtle mb-[22px]">Save products you love and find them here anytime.</p>
            <Link to="/shop" className="bg-accent text-white px-[30px] py-3.5 rounded-full font-bold">Discover Products</Link>
          </div>
        ) : (
          <div className="grid gap-[22px]" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))' }}>
            {items.map((p) => (
              <div key={p.id} className="bg-white dark:bg-darkCard rounded-2xl overflow-hidden shadow-md flex flex-col">
                <Link to={`/product/${p.id}`} className="relative block">
                  <img src={p.images[0]} alt={p.name} className="w-full aspect-square object-cover" />
                  <button onClick={(e) => { e.preventDefault(); toggleWishlist(p.id); }} className="absolute top-2.5 right-2.5 bg-white rounded-full w-8 h-8 text-sm">✕</button>
                </Link>
                <div className="p-4 flex flex-col gap-1.5 flex-1">
                  <div className="text-[11px] text-subtle uppercase font-semibold">{p.brand}</div>
                  <Link to={`/product/${p.id}`} className="text-[15px] font-semibold">{p.name}</Link>
                  <div className="font-extrabold text-base">{format(p.price)}</div>
                  <button
                    onClick={() => { addToCart(p.id, 1, p.shades[0]?.name || null); toggleWishlist(p.id); }}
                    className="mt-2 bg-ink hover:bg-accent text-white rounded-full py-2.5 text-[13px] font-bold"
                  >
                    Move to Bag
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
