import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useCurrency } from '../context/CurrencyContext.jsx';
import { COUPONS } from '../data/products.js';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const emptyForm = {
  firstName: '', lastName: '', email: '', phone: '', address: '', city: '', state: '', zip: '',
  cardNumber: '', cardExpiry: '', cardCvc: ''
};

export default function Checkout() {
  const { user } = useAuth();
  const { detailedItems, subtotal, clearCart } = useCart();
  const { format } = useCurrency();
  const [form, setForm] = useState(emptyForm);
  const [delivery, setDelivery] = useState('standard');
  const [payment, setPayment] = useState('card');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [formError, setFormError] = useState(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState(null);
  const [confirmed, setConfirmed] = useState({ items: [], total: 0 });

  const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const discountRate = appliedCoupon ? COUPONS[appliedCoupon] : 0;
  const discount = subtotal * discountRate;
  const deliveryPrices = { standard: 0, express: 9.95, nextday: 19.95 };
  const shipping = subtotal >= 50 && delivery === 'standard' ? 0 : deliveryPrices[delivery] || 4.95;
  const total = subtotal - discount + shipping;

  const deliveryOptions = [
    { id: 'standard', label: 'Standard Shipping', eta: '5–7 business days', priceLabel: subtotal >= 50 ? 'FREE' : format(4.95) },
    { id: 'express', label: 'Express Shipping', eta: '2–3 business days', priceLabel: format(9.95) },
    { id: 'nextday', label: 'Next-Day Delivery', eta: 'Arrives tomorrow', priceLabel: format(19.95) }
  ];

  const placeOrder = () => {
    if (!form.firstName || !form.email || !form.address || !form.city || !form.zip) {
      setFormError('Please fill in all required fields.');
      return;
    }
    if (!form.email.includes('@')) {
      setFormError('Please enter a valid email.');
      return;
    }
    const num = 'GD' + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(num);
    setConfirmed({ items: detailedItems, total });
    setOrderPlaced(true);
    setFormError(null);
    clearCart();
  };

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (orderPlaced) {
    return (
      <div className="bg-cream dark:bg-darkBg text-ink dark:text-white min-h-screen">
        <Header />
        <div className="max-w-[640px] mx-auto px-6 py-20 text-center">
          <div className="mb-[18px] flex justify-center animate-pop">
            <svg width="72" height="72" viewBox="0 0 24 24" fill="none">
              <path d="M4 20l3-9 6 6z" fill="#FF3D6E" />
              <path d="M8 12c1-3 3-5 6-6" stroke="#FF3D6E" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="16" cy="4" r="1.4" fill="#FFB800" />
              <circle cx="20" cy="8" r="1" fill="#FF3D6E" />
            </svg>
          </div>
          <h1 className="font-display font-extrabold text-[30px] mb-3">Order Confirmed!</h1>
          <p className="text-subtle text-[15px] mb-2">
            Thanks {form.firstName || 'friend'} — your order <strong className="text-ink dark:text-white">{orderNumber}</strong> is on its way.
          </p>
          <p className="text-subtle text-sm mb-[30px]">
            A confirmation email has been sent to {form.email}. Estimated delivery:{' '}
            {delivery === 'nextday' ? 'tomorrow' : delivery === 'express' ? '2-3 business days' : '5-7 business days'}.
          </p>
          <div className="bg-white dark:bg-darkCard rounded-2xl p-6 text-left mb-[26px]">
            <div className="font-bold text-sm mb-3.5">Order Summary</div>
            {confirmed.items.map((item) => (
              <div key={item.id + (item.shade || '')} className="flex justify-between text-[13px] mb-2 text-subtle">
                <span>{item.product.name} × {item.qty}</span>
                <span className="text-ink dark:text-white">{format(item.product.price * item.qty)}</span>
              </div>
            ))}
            <div className="border-t border-border mt-2.5 pt-2.5 flex justify-between font-extrabold text-base">
              <span>Total Paid</span><span>{format(confirmed.total)}</span>
            </div>
          </div>
          <Link to="/" className="bg-accent text-white px-[30px] py-3.5 rounded-full font-bold">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  const inputCls = 'px-3.5 py-3 rounded-xl border border-border dark:border-darkBorder bg-white dark:bg-darkBg text-ink dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-accent text-sm';

  return (
    <div className="bg-cream dark:bg-darkBg text-ink dark:text-white min-h-screen">
      <Header />
      <div className="max-w-[1100px] mx-auto px-6 pt-8 pb-16">
        <h1 className="font-display font-extrabold text-[28px] mb-6">Checkout</h1>
        <div className="grid gap-8 items-start md:grid-cols-[1fr_360px]">
          <div className="flex flex-col gap-5">
            <div className="bg-white dark:bg-darkCard rounded-2xl p-6">
              <div className="font-bold text-[15px] mb-4">1. Customer Information</div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <input value={form.firstName} onChange={setField('firstName')} placeholder="First name" className={inputCls} />
                <input value={form.lastName} onChange={setField('lastName')} placeholder="Last name" className={inputCls} />
              </div>
              <input value={form.email} onChange={setField('email')} placeholder="Email address" className={`${inputCls} w-full mb-3 box-border`} />
              <input value={form.phone} onChange={setField('phone')} placeholder="Phone number" className={`${inputCls} w-full box-border`} />
            </div>

            <div className="bg-white dark:bg-darkCard rounded-2xl p-6">
              <div className="font-bold text-[15px] mb-4">2. Shipping Address</div>
              <input value={form.address} onChange={setField('address')} placeholder="Street address" className={`${inputCls} w-full mb-3 box-border`} />
              <div className="grid grid-cols-3 gap-3">
                <input value={form.city} onChange={setField('city')} placeholder="City" className={inputCls} />
                <input value={form.state} onChange={setField('state')} placeholder="State" className={inputCls} />
                <input value={form.zip} onChange={setField('zip')} placeholder="ZIP code" className={inputCls} />
              </div>
              {formError && <div className="text-accent text-xs mt-2.5">{formError}</div>}
            </div>

            <div className="bg-white dark:bg-darkCard rounded-2xl p-6">
              <div className="font-bold text-[15px] mb-4">3. Delivery Option</div>
              <div className="flex flex-col gap-2.5">
                {deliveryOptions.map((d) => (
                  <label key={d.id} className={`flex items-center gap-2.5 px-3.5 py-3 border-2 rounded-2xl cursor-pointer ${delivery === d.id ? 'border-accent' : 'border-border'}`}>
                    <input type="radio" checked={delivery === d.id} onChange={() => setDelivery(d.id)} />
                    <div className="flex-1">
                      <div className="font-semibold text-sm">{d.label}</div>
                      <div className="text-xs text-subtle">{d.eta}</div>
                    </div>
                    <div className="font-bold text-sm">{d.priceLabel}</div>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-darkCard rounded-2xl p-6">
              <div className="font-bold text-[15px] mb-4">4. Payment Method</div>
              <div className="flex gap-2.5 mb-4 flex-wrap">
                {[['card', 'Card', '💳'], ['paypal', 'PayPal', '🅿'], ['applepay', 'Apple Pay', '']].map(([id, label, icon]) => (
                  <button
                    key={id}
                    onClick={() => setPayment(id)}
                    className={`px-4 py-2.5 rounded-xl border-2 text-[13px] font-semibold ${payment === id ? 'border-accent bg-[#FFE3EC]/50' : 'border-border'}`}
                  >
                    {icon} {label}
                  </button>
                ))}
              </div>
              {payment === 'card' && (
                <>
                  <input value={form.cardNumber} onChange={setField('cardNumber')} placeholder="Card number" className={`${inputCls} w-full mb-3 box-border`} />
                  <div className="grid grid-cols-2 gap-3">
                    <input value={form.cardExpiry} onChange={setField('cardExpiry')} placeholder="MM/YY" className={inputCls} />
                    <input value={form.cardCvc} onChange={setField('cardCvc')} placeholder="CVC/CVV" className={inputCls} />
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-darkCard rounded-2xl p-[26px] md:sticky md:top-24">
            <h3 className="font-display font-bold text-lg mb-[18px]">Order Summary</h3>
            <div className="flex flex-col gap-3 mb-4 max-h-64 overflow-auto">
              {detailedItems.map((item) => (
                <div key={item.id + (item.shade || '')} className="flex gap-2.5 items-center">
                  <img src={item.product.images[0]} alt="" className="w-12 h-12 rounded-lg object-cover" />
                  <div className="flex-1">
                    <div className="text-[13px] font-semibold">{item.product.name}</div>
                    <div className="text-xs text-subtle">Qty {item.qty}</div>
                  </div>
                  <div className="font-bold text-[13px]">{format(item.product.price * item.qty)}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-2 mb-4">
              <input
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Coupon code"
                className="flex-1 px-3.5 py-2.5 rounded-full border border-border dark:border-darkBorder bg-white dark:bg-darkBg text-ink dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-accent text-[13px]"
              />              <button
                onClick={() => {
                  const code = couponCode.trim().toUpperCase();
                  setAppliedCoupon(COUPONS[code] ? code : null);
                }}
                className="bg-ink text-white px-4 rounded-full font-bold text-[13px]"
              >
                Apply
              </button>
            </div>
            <div className="flex justify-between text-sm mb-2 text-subtle"><span>Subtotal</span><span>{format(subtotal)}</span></div>
            {discount > 0 && <div className="flex justify-between text-sm mb-2 text-accent"><span>Discount</span><span>−{format(discount)}</span></div>}
            <div className="flex justify-between text-sm mb-2 text-subtle"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : format(shipping)}</span></div>
            <div className="border-t border-border mt-2.5 pt-3.5 flex justify-between font-extrabold text-lg"><span>Total</span><span>{format(total)}</span></div>
            <button onClick={placeOrder} className="w-full bg-accent text-white py-3.5 rounded-full font-bold mt-5">Place Order</button>
          </div>
        </div>
      </div>
    </div>
  );
}
