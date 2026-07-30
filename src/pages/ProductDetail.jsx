import { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { findProduct, relatedProducts, REVIEWS } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useCurrency } from '../context/CurrencyContext.jsx';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { useNavigate } from 'react-router-dom';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = findProduct(id);
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { format } = useCurrency();
  const [recent, setRecent] = useLocalStorage('gd_recent', []);
  const [activeImage, setActiveImage] = useState(0);
  const [shade, setShade] = useState(product?.shades[0]?.name || null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!product) return;
    setRecent((prev) => [product.id, ...prev.filter((x) => x !== product.id)].slice(0, 8));
    setActiveImage(0);
    setShade(product.shades[0]?.name || null);
    setQty(1);
  }, [id]);

  if (!product) {
    return (
      <div className="bg-cream dark:bg-darkBg min-h-screen text-ink dark:text-white">
        <Header />
        <div className="max-w-[1280px] mx-auto px-6 py-24 text-center">Product not found.</div>
      </div>
    );
  }

  const filled = Math.round(product.rating);
  const discountPct = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : null;
  const related = relatedProducts(product, 4);
  const fbtSource = [product, ...relatedProducts(product, 2)];
  const fbtTotal = fbtSource.reduce((s, p) => s + p.price, 0);
  const productReviews = REVIEWS.filter((r) => r.product === product.id);
  const recentProducts = recent.filter((rid) => rid !== product.id).map(findProduct).filter(Boolean);
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="bg-cream dark:bg-darkBg text-ink dark:text-white min-h-screen">
      <Header />
      <div className="max-w-[1280px] mx-auto px-6 pt-7 pb-16">
        <div className="text-[13px] text-subtle mb-5">
          <Link to="/" className="text-subtle">Home</Link> / <Link to="/shop" className="text-subtle">Shop</Link> / {product.name}
        </div>

        <div className="grid gap-11 md:grid-cols-2">
          <div>
            <div className="rounded-3xl overflow-hidden bg-white dark:bg-darkCard shadow-lg mb-3.5 cursor-zoom-in">
              <img src={product.images[activeImage]} alt={product.name} className="w-full aspect-square object-cover transition-transform duration-500 hover:scale-[1.15]" />
            </div>
            <div className="flex gap-2.5">
              {product.images.map((src, i) => (
                <button key={i} onClick={() => setActiveImage(i)} className={`w-[72px] h-[72px] rounded-xl overflow-hidden border-2 ${i === activeImage ? 'border-accent' : 'border-transparent'}`}>
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs text-subtle font-semibold uppercase tracking-wide mb-1.5">{product.brand}</div>
            <h1 className="font-display font-extrabold text-[30px] mb-2.5">{product.name}</h1>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="text-accent2 text-base">{'★'.repeat(filled) + '☆'.repeat(5 - filled)}</span>
              <span className="text-[13px] text-subtle">{product.rating} · {product.reviews} reviews</span>
            </div>
            <div className="flex items-baseline gap-3 mb-[22px]">
              <span className="font-display font-extrabold text-[28px]">{format(product.price)}</span>
              {product.oldPrice && <span className="text-base text-subtle line-through">{format(product.oldPrice)}</span>}
              {discountPct && <span className="bg-[#FFE3EC] text-accent text-xs font-bold px-2.5 py-1 rounded-full">{discountPct}% OFF</span>}
            </div>

            <p className="text-[15px] leading-relaxed mb-[22px]">{product.description}</p>

            {product.shades.length > 0 && (
              <div className="mb-[22px]">
                <div className="font-bold text-sm mb-2.5">Shade: <span className="font-normal text-subtle">{shade}</span></div>
                <div className="flex gap-2.5 flex-wrap">
                  {product.shades.map((s) => (
                    <button
                      key={s.name}
                      title={s.name}
                      onClick={() => setShade(s.name)}
                      className="w-[38px] h-[38px] rounded-full border-[3px]"
                      style={{ backgroundColor: s.hex, borderColor: shade === s.name ? '#FF3D6E' : '#fff' }}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-[18px] mb-[22px]">
              <div className="font-bold text-sm">Quantity</div>
              <div className="flex items-center border border-border rounded-full overflow-hidden">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-9 h-9 text-base">−</button>
                <span className="w-9 text-center font-bold">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="w-9 h-9 text-base">+</button>
              </div>
            </div>

            <div className="flex gap-3 flex-wrap mb-3.5">
              <button
                onClick={() => addToCart(product.id, qty, shade)}
                className="flex-1 min-w-40 bg-ink hover:bg-accent text-white py-4 rounded-full font-bold"
              >
                Add to Bag — {format(product.price)}
              </button>
              <button
                onClick={() => { addToCart(product.id, qty, shade); navigate('/checkout'); }}
                className="flex-1 min-w-40 bg-accent text-white py-4 rounded-full font-bold"
              >
                Buy Now
              </button>
            </div>
            <button onClick={() => toggleWishlist(product.id)} className="w-full border border-ink dark:border-white py-3.5 rounded-full font-bold text-sm mb-[26px]">
              {wishlisted ? '♥ In Your Wishlist' : '♡ Add to Wishlist'}
            </button>

            <div className="flex gap-[22px] text-[13px] text-subtle border-t border-border pt-[18px] flex-wrap">
              <span className="flex items-center gap-1.5"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="1" y="7" width="13" height="9" /><path d="M14 10h4l3 3v3h-7z" /><circle cx="6" cy="18" r="1.6" /><circle cx="17.5" cy="18" r="1.6" /></svg>Free shipping $50+</span>
              <span className="flex items-center gap-1.5"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 12a9 9 0 1 1 3 6.7" /><path d="M3 17v-4h4" /></svg>30-day returns</span>
              <span className="flex items-center gap-1.5"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 21c0-9 5-14 14-15-1 9-6 14-14 15z" /><path d="M5 21c2-4 5-7 9-9" /></svg>Cruelty-free</span>
            </div>
          </div>
        </div>

        <div className="grid gap-6 mt-[52px] md:grid-cols-2">
          <div className="bg-white dark:bg-darkCard rounded-2xl p-[26px]">
            <h3 className="font-display font-bold text-lg mb-3">Ingredients & Details</h3>
            <p className="text-sm text-subtle leading-relaxed">{product.ingredients || 'Full ingredient list available on packaging.'}</p>
          </div>
          <div className="bg-white dark:bg-darkCard rounded-2xl p-[26px]">
            <h3 className="font-display font-bold text-lg mb-4">Customer Reviews</h3>
            {productReviews.length ? productReviews.map((rv) => (
              <div key={rv.id} className="mb-4 pb-4 border-b border-border last:border-0">
                <div className="text-accent2 text-[13px] mb-1">★★★★★</div>
                <p className="text-[13px] mb-1.5">"{rv.text}"</p>
                <div className="text-xs text-subtle font-semibold">— {rv.name}</div>
              </div>
            )) : <p className="text-[13px] text-subtle">No written reviews yet — be the first!</p>}
          </div>
        </div>

        <div className="mt-[52px]">
          <h3 className="font-display font-bold text-xl mb-[18px]">Frequently Bought Together</h3>
          <div className="flex items-center gap-3.5 flex-wrap bg-white dark:bg-darkCard rounded-2xl p-[22px]">
            {fbtSource.map((f, i) => (
              <div key={f.id} className="flex items-center gap-2.5">
                <img src={f.images[0]} alt="" className="w-16 h-16 rounded-xl object-cover" />
                <div>
                  <div className="text-[13px] font-semibold max-w-[144px]">{f.name}</div>
                  <div className="text-[13px] font-extrabold text-accent">{format(f.price)}</div>
                </div>
                {i < fbtSource.length - 1 && <span className="text-xl text-subtle">+</span>}
              </div>
            ))}
            <div className="ml-auto text-right">
              <div className="text-[13px] text-subtle">Bundle total</div>
              <div className="font-extrabold text-xl mb-2">{format(fbtTotal)}</div>
              <button
                onClick={() => fbtSource.forEach((p) => addToCart(p.id, 1, p.shades[0]?.name || null))}
                className="bg-ink text-white px-[22px] py-2.5 rounded-full font-bold text-[13px]"
              >
                Add All to Bag
              </button>
            </div>
          </div>
        </div>

        <div className="mt-[52px]">
          <h3 className="font-display font-bold text-xl mb-[18px]">You Might Also Like</h3>
          <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))' }}>
            {related.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="bg-white dark:bg-darkCard rounded-[18px] overflow-hidden shadow block">
                <img src={p.images[0]} alt={p.name} className="w-full aspect-square object-cover" />
                <div className="p-3.5">
                  <div className="text-[11px] text-subtle uppercase font-semibold">{p.brand}</div>
                  <div className="text-sm font-semibold mb-1">{p.name}</div>
                  <div className="font-extrabold text-accent">{format(p.price)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {recentProducts.length > 0 && (
          <div className="mt-[52px]">
            <h3 className="font-display font-bold text-xl mb-[18px]">Recently Viewed</h3>
            <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))' }}>
              {recentProducts.map((p) => (
                <Link key={p.id} to={`/product/${p.id}`} className="bg-white dark:bg-darkCard rounded-2xl overflow-hidden shadow-sm block">
                  <img src={p.images[0]} alt={p.name} className="w-full aspect-square object-cover" />
                  <div className="p-3 text-sm font-semibold">{p.name}</div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
