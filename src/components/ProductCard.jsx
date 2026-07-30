import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useCurrency } from '../context/CurrencyContext.jsx';
import QuantityStepper from './QuantityStepper.jsx';

export default function ProductCard({ product }) {
  const { detailedItems, addToCart, updateQty } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { format } = useCurrency();

  const line = detailedItems.find((c) => c.id === product.id);
  const cartQty = line ? line.qty : 0;
  const filled = Math.round(product.rating);
  const badge = product.tags.includes('bestseller')
    ? 'Bestseller'
    : product.tags.includes('new')
    ? 'New'
    : product.tags.includes('trending')
    ? 'Trending'
    : null;
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="bg-white dark:bg-darkCard rounded-2xl overflow-hidden shadow-md flex flex-col">
      <Link to={`/product/${product.id}`} className="relative block">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full aspect-square object-cover transition-transform duration-300 hover:scale-105"
        />
        {badge && (
          <span className="absolute top-2.5 left-2.5 bg-accent text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
            {badge}
          </span>
        )}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          aria-label="Toggle wishlist"
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white flex items-center justify-center text-[15px] transition-transform hover:scale-115"
          style={{ color: wishlisted ? '#FF3D6E' : '#1A1420' }}
        >
          {wishlisted ? '♥' : '♡'}
        </button>
      </Link>
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-subtle dark:text-darkSubtle">{product.brand}</div>
        <Link to={`/product/${product.id}`} className="text-[15px] font-semibold leading-snug text-ink dark:text-white">
          {product.name}
        </Link>
        <div className="text-[13px] text-accent2">
          {'★'.repeat(filled) + '☆'.repeat(5 - filled)}{' '}
          <span className="text-subtle dark:text-darkSubtle text-xs">({product.reviews})</span>
        </div>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="font-extrabold text-[17px] text-ink dark:text-white">{format(product.price)}</span>
          {product.oldPrice && <span className="text-[13px] text-subtle line-through">{format(product.oldPrice)}</span>}
        </div>
        {cartQty > 0 ? (
          <div className="mt-2">
            <QuantityStepper
              qty={cartQty}
              onInc={() => updateQty(product.id, line.shade, cartQty + 1)}
              onDec={() => updateQty(product.id, line.shade, cartQty - 1)}
            />
          </div>
        ) : (
          <button
            onClick={() => addToCart(product.id, 1, product.shades[0] ? product.shades[0].name : null)}
            className="mt-2 bg-ink hover:bg-accent text-white rounded-full py-2.5 text-[13px] font-bold transition"
          >
            Add to Bag
          </button>
        )}
      </div>
    </div>
  );
}
