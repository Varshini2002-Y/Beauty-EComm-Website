import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useCurrency } from '../context/CurrencyContext.jsx';
import { PRODUCTS, COUPONS } from '../data/products.js';

export default function Cart() {
  const { detailedItems, updateQty, removeFromCart, subtotal } = useCart();
  const { format } = useCurrency();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMsg, setCouponMsg] = useState(null);

  const discountRate = appliedCoupon ? COUPONS[appliedCoupon] : 0;
  const discount = subtotal * discountRate;
  const shipping = subtotal === 0 || subtotal >= 50 ? 0 : 5.95;
  const total = subtotal - discount + shipping;

  const cartCategories = new Set(detailedItems.map((i) => i.product.category));
  const recommended = useMemo(() => {
    const inCart = new Set(detailedItems.map((i) => i.id));
    const same = PRODUCTS.filter((p) => !inCart.has(p.id) && cartCategories.has(p.category));
    const rest = PRODUCTS.filter((p) => !inCart.has(p.id));
    return [...same, ...rest].filter((p, i, arr) => arr.findIndex((x) => x.id === p.id) === i).slice(0, 4);
  }, [detailedItems]);

  const applyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (COUPONS[code]) {
      setAppliedCoupon(code);
      setCouponMsg(`Coupon applied — ${COUPONS[code] * 100}% off!`);
    } else {
      setAppliedCoupon(null);
      setCouponMsg('Invalid coupon code');
    }
  };

  return (
    <div className="bg-cream dark:bg-darkBg text-ink dark:text-white min-h-screen">
      <Header />
      <div className="max-w-[1200px] mx-auto px-6 pt-8 pb-16">
        <h1 className="font-display font-extrabold text-[30px] mb-6">Your Bag</h1>

        {detailedItems.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-darkCard rounded-3xl">
            <div className="text-5xl mb-4">🛍</div>
            <div className="text-xl font-bold mb-2">Your bag is empty</div>
            <p className="text-subtle mb-[22px]">Looks like you haven't added anything yet.</p>
            <Link to="/shop" className="bg-accent text-white px-[30px] py-3.5 rounded-full font-bold">Start Shopping</Link>
          </div>
        ) : (
          <div className="grid gap-8 items-start md:grid-cols-[1fr_340px]">
            <div className="flex flex-col gap-4">
              {detailedItems.map((item) => (
                <div key={item.id + (item.shade || '')} className="bg-white dark:bg-darkCard rounded-2xl p-[18px] flex gap-4 items-center flex-wrap">
                  <img src={item.product.images[0]} alt="" className="w-[88px] h-[88px] rounded-2xl object-cover" />
                  <div className="flex-1 min-w-40">
                    <Link to={`/product/${item.id}`} className="text-[15px] font-bold">{item.product.name}</Link>
                    <div className="text-[13px] text-subtle mt-0.5">{item.shade || item.product.brand}</div>
                    <div className="font-extrabold text-[15px] text-accent mt-1.5">{format(item.product.price)}</div>
                  </div>
                  <div className="flex items-center border border-border rounded-full overflow-hidden">
                    <button onClick={() => updateQty(item.id, item.shade, item.qty - 1)} className="w-8 h-8 text-[15px]">−</button>
                    <span className="w-8 text-center font-bold text-sm">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.shade, item.qty + 1)} className="w-8 h-8 text-[15px]">+</button>
                  </div>
                  <div className="font-extrabold text-[15px] min-w-[72px] text-right">{format(item.product.price * item.qty)}</div>
                  <button onClick={() => removeFromCart(item.id, item.shade)} className="text-subtle text-lg">🗑</button>
                </div>
              ))}
            </div>

            <div className="bg-white dark:bg-darkCard rounded-2xl p-[26px] md:sticky md:top-24">
              <h3 className="font-display font-bold text-lg mb-[18px]">Order Summary</h3>
              <div className="flex gap-2 mb-4">
                <input value={couponCode} onChange={(e) => setCouponCode(e.target.value)} placeholder="Coupon code" className="flex-1 px-3.5 py-2.5 rounded-full border border-border text-[13px]" />
                <button onClick={applyCoupon} className="bg-ink text-white px-[18px] rounded-full font-bold text-[13px]">Apply</button>
              </div>
              {couponMsg && <div className={`text-xs mb-3.5 ${appliedCoupon ? 'text-green-600' : 'text-accent'}`}>{couponMsg}</div>}
              <div className="flex justify-between text-sm mb-2.5 text-subtle"><span>Subtotal</span><span>{format(subtotal)}</span></div>
              {discount > 0 && <div className="flex justify-between text-sm mb-2.5 text-accent"><span>Discount</span><span>−{format(discount)}</span></div>}
              <div className="flex justify-between text-sm mb-2.5 text-subtle"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : format(shipping)}</span></div>
              <div className="border-t border-border mt-2.5 pt-3.5 flex justify-between font-extrabold text-lg"><span>Total</span><span>{format(total)}</span></div>
              <Link to="/checkout" className="block text-center bg-accent text-white py-3.5 rounded-full font-bold mt-5">Proceed to Checkout</Link>
            </div>
          </div>
        )}

        <div className="mt-[52px]">
          <h3 className="font-display font-bold text-xl mb-[18px]">You Might Also Like</h3>
          <div className="grid gap-[18px]" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))' }}>
            {recommended.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="bg-white dark:bg-darkCard rounded-2xl overflow-hidden shadow-sm block">
                <img src={p.images[0]} alt={p.name} className="w-full aspect-square object-cover" />
                <div className="p-3">
                  <div className="text-[13px] font-semibold">{p.name}</div>
                  <div className="font-extrabold text-sm text-accent">{format(p.price)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
