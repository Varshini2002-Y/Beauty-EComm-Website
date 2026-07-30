import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { PRODUCTS, CATEGORIES, REVIEWS } from '../data/products.js';
import { useToast } from '../context/ToastContext.jsx';

function useCountdown() {
  const [target] = useState(() => {
    const saved = Number(localStorage.getItem('gd_flash_target') || 0);
    if (saved && saved > Date.now()) return saved;
    const t = Date.now() + 1000 * 60 * 60 * 26;
    localStorage.setItem('gd_flash_target', String(t));
    return t;
  });
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  let diff = Math.max(0, target - now);
  const h = Math.floor(diff / 3600000); diff -= h * 3600000;
  const m = Math.floor(diff / 60000); diff -= m * 60000;
  const s = Math.floor(diff / 1000);
  return [h, m, s].map((n) => String(n).padStart(2, '0'));
}

export default function Home() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('gd_dark') === '1');
  const [search, setSearch] = useState('');
  const [quizSkin, setQuizSkin] = useState(null);
  const [quizCategory, setQuizCategory] = useState(null);
  const [quizResult, setQuizResult] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const { showToast } = useToast();
  const [hrs, min, sec] = useCountdown();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('gd_dark', darkMode ? '1' : '0');
  }, [darkMode]);

  const featured = PRODUCTS.slice(0, 4);
  const trending = PRODUCTS.filter((p) => p.tags.includes('trending')).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.tags.includes('new')).slice(0, 4);
  const bestsellers = PRODUCTS.filter((p) => p.tags.includes('bestseller')).slice(0, 4);

  const suggestions = useMemo(
    () =>
      search
        ? PRODUCTS.filter(
            (p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase())
          ).slice(0, 5)
        : [],
    [search]
  );

  const quizMatches = quizResult && quizCategory ? PRODUCTS.filter((p) => p.category === quizCategory).slice(0, 3) : [];

  return (
    <div className="bg-cream dark:bg-darkBg text-ink dark:text-white min-h-screen transition-colors">
      <div className="bg-accentDark text-white overflow-hidden whitespace-nowrap py-2">
        <div className="inline-block text-[13px] font-semibold tracking-wide animate-marquee whitespace-nowrap">
          ✨ FREE SHIPPING ON ORDERS $50+ &nbsp;&nbsp;•&nbsp;&nbsp; FLASH SALE UP TO 30% OFF &nbsp;&nbsp;•&nbsp;&nbsp; NEW ARRIVALS DROPPED WEEKLY &nbsp;&nbsp;•&nbsp;&nbsp; FREE SHIPPING ON ORDERS $50+ &nbsp;&nbsp;•&nbsp;&nbsp; FLASH SALE UP TO 30% OFF &nbsp;&nbsp;•&nbsp;&nbsp; NEW ARRIVALS DROPPED WEEKLY
        </div>
      </div>

      <Header search={search} onSearchChange={setSearch} darkMode={darkMode} onToggleDark={() => setDarkMode((d) => !d)} />

      {search && suggestions.length > 0 && (
        <div className="max-w-[1280px] mx-auto px-6 relative">
          <div className="absolute right-6 left-6 top-0 bg-white dark:bg-darkCard border border-border rounded-2xl shadow-xl z-50 overflow-hidden">
            {suggestions.map((s) => (
              <Link key={s.id} to={`/product/${s.id}`} className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm border-b border-border last:border-0">
                <img src={s.images[0]} alt="" className="w-8 h-8 rounded-lg object-cover" />
                <span>{s.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <section className="max-w-[1280px] mx-auto px-6 pt-12 pb-5 grid gap-10 items-center md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="inline-block bg-[#FFE3EC] dark:bg-[#3A2430] text-accent font-bold text-xs px-3.5 py-1.5 rounded-full mb-4 tracking-wide">
            NEW SEASON DROP
          </div>
          <h1 className="font-display font-extrabold text-[clamp(36px,6vw,64px)] leading-[1.02] mb-4 tracking-tight">
            Glow that's
            <br />
            <span className="text-accent">impossible</span> to ignore.
          </h1>
          <p className="text-lg text-subtle max-w-[440px] mb-7">
            Skincare, makeup, hair & fragrance made for skin that actually lives its life. Clean formulas, bold color, zero compromise.
          </p>
          <div className="flex gap-3.5 flex-wrap">
            <Link to="/shop" className="bg-accent text-white px-8 py-4 rounded-full font-bold shadow-lg">Shop New Arrivals</Link>
            <a href="#quiz" className="border-2 border-ink dark:border-white text-ink dark:text-white px-7 py-3.5 rounded-full font-bold">Take the Beauty Quiz</a>
          </div>
        </div>
        <div className="relative justify-self-center">
          <img
            src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80&auto=format&fit=crop"
            alt="Featured beauty product"
            className="w-[min(380px,78vw)] rounded-3xl shadow-2xl animate-floatY"
          />
          <div className="absolute -bottom-2.5 -left-2.5 bg-white dark:bg-darkCard px-[18px] py-3.5 rounded-2xl shadow-xl flex items-center gap-2.5">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FF3D6E" strokeWidth="1.8"><path d="M9 2h6l2 4-8 15-2-15 2-4z" /><path d="M3 8h18" /></svg>
            <div>
              <div className="font-extrabold text-[15px]">Up to 30% off</div>
              <div className="text-xs text-subtle">Flash sale ends soon</div>
            </div>
          </div>
        </div>
      </section>
      

      <section className="max-w-[1280px] mx-auto px-6 pt-14">
        <h2 className="font-display font-bold text-2xl mb-5">Shop by Category</h2>
        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))' }}>
          {CATEGORIES.map((cat) => (
            <Link key={cat.id} to={`/shop?category=${cat.id}`} className="text-center hover:-translate-y-1 transition-transform">
              <div className="w-full aspect-square rounded-[20px] overflow-hidden mb-2.5 shadow-md">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              </div>
              <div className="font-semibold text-sm">{cat.name}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 py-11">
        <div className="rounded-[28px] p-9 flex flex-wrap gap-6 items-center justify-between text-white" style={{ background: 'linear-gradient(120deg,#FF3D6E,#FF8A4C)' }}>
          <div>
            <div className="font-bold text-[13px] opacity-85 tracking-wide mb-1.5 flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff" className="animate-pulse"><path d="M13 2 4 14h6l-1 8 9-13h-6l1-7z" /></svg>
              LIMITED-TIME OFFER
            </div>
            <div className="font-display font-extrabold text-[28px]">Flash Sale — up to 30% off bestsellers</div>
          </div>
          <div className="flex gap-2.5">
            {[['Hrs', hrs], ['Min', min], ['Sec', sec]].map(([label, val]) => (
              <div key={label} className="bg-white/20 rounded-2xl px-4 py-3 text-center min-w-16">
                <div className="font-display font-extrabold text-2xl">{val}</div>
                <div className="text-[11px] opacity-85 uppercase">{label}</div>
              </div>
            ))}
          </div>
          <Link to="/shop" className="bg-white text-accentDark px-7 py-3.5 rounded-full font-bold">Shop the Sale</Link>
        </div>
      </section>

      {[
        ['Featured Picks', featured, '/shop'],
        ['Trending Now', trending, '/shop?sort=trending'],
        ['Just Dropped', newArrivals, '/shop?sort=new'],
        ['Best Sellers', bestsellers, '/shop?sort=bestseller']
      ].map(([title, list, href]) => (
        <section key={title} className="max-w-[1280px] mx-auto px-6 py-9">
          <div className="flex justify-between items-baseline mb-5">
            <h2 className="font-display font-bold text-2xl flex items-center gap-2.5">
              {title === 'Trending Now' && (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#FF3D6E" className="animate-flicker">
                  <path d="M12 2c1 3-3 4-3 8a3 3 0 0 0 6 0c0-1-.5-2-1-2 1.5 1 3 3 3 5.5A6 6 0 0 1 6 13.5C6 8 12 6 12 2z" />
                </svg>
              )}
              {title}
            </h2>
            <Link to={href} className="text-accent font-semibold text-sm">View all →</Link>
          </div>
          <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))' }}>
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ))}

      <section id="quiz" className="max-w-[1280px] mx-auto px-6 py-11">
        <div className="bg-[#FFEFDC] dark:bg-darkCard rounded-[28px] p-10 grid gap-7 items-center md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="font-bold text-xs tracking-wide text-accent mb-2 flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#FF3D6E" className="animate-flicker"><path d="M12 2l1.8 5.4L19 9l-5.2 1.6L12 16l-1.8-5.4L5 9l5.2-1.6z" /><path d="M19 15l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z" /></svg>
              BEAUTY QUIZ
            </div>
            <h2 className="font-display font-extrabold text-[28px] mb-3">Not sure where to start?</h2>
            <p className="text-subtle text-[15px] mb-5 max-w-[420px]">Answer 2 quick questions — we'll match you with products in seconds.</p>
            {!quizResult ? (
              <div className="flex flex-col gap-3.5 max-w-[420px]">
                <div>
                  <div className="font-semibold text-[13px] mb-2">1. Your skin type</div>
                  <div className="flex gap-2 flex-wrap">
                    {['Dry', 'Oily', 'Combination', 'Normal'].map((s) => (
                      <button key={s} onClick={() => setQuizSkin(s)} className={`px-3.5 py-2 rounded-full border-2 text-[13px] font-semibold ${quizSkin === s ? 'border-accent bg-[#FFE3EC]/50' : 'border-border'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-[13px] mb-2">2. What are you shopping for?</div>
                  <div className="flex gap-2 flex-wrap">
                    {['skincare', 'makeup', 'haircare', 'fragrance'].map((c) => (
                      <button key={c} onClick={() => setQuizCategory(c)} className={`px-3.5 py-2 rounded-full border-2 text-[13px] font-semibold capitalize ${quizCategory === c ? 'border-accent bg-[#FFE3EC]/50' : 'border-border'}`}>
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <button onClick={() => setQuizResult(true)} className="mt-1.5 self-start bg-accent text-white px-6 py-3 rounded-full font-bold">
                  See My Matches
                </button>
              </div>
            ) : (
              <button onClick={() => { setQuizResult(false); setQuizSkin(null); setQuizCategory(null); }} className="border border-ink dark:border-white px-4 py-2 rounded-full text-[13px] font-semibold">
                ↺ Retake Quiz
              </button>
            )}
          </div>
          {quizResult && (
            <div className="grid gap-3.5" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(140px,1fr))' }}>
              {quizMatches.map((p) => (
                <Link key={p.id} to={`/product/${p.id}`} className="bg-white dark:bg-darkCard rounded-2xl overflow-hidden shadow-lg block">
                  <img src={p.images[0]} alt={p.name} className="w-full aspect-square object-cover" />
                  <div className="p-2.5">
                    <div className="text-xs font-semibold">{p.name}</div>
                    <div className="text-sm font-extrabold text-accent">${p.price.toFixed(2)}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 py-11">
        <h2 className="font-display font-bold text-2xl mb-5">Loved by 50,000+ Customers</h2>
        <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))' }}>
          {REVIEWS.slice(0, 3).map((rv) => (
            <div key={rv.id} className="bg-white dark:bg-darkCard rounded-2xl p-[22px] shadow">
              <div className="text-accent2 text-[15px] mb-2.5">★★★★★</div>
              <p className="text-sm mb-3.5">"{rv.text}"</p>
              <div className="text-[13px] font-bold text-subtle">— {rv.name}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 pb-16">
        <div className="bg-ink text-white rounded-[28px] p-11 text-center">
          <h2 className="font-display font-extrabold text-2xl mb-2.5">Get 15% off your first order</h2>
          <p className="opacity-75 mb-[22px] text-sm">Join the list for early drops, beauty tips, and members-only sales.</p>
          <div className="flex gap-2.5 justify-center flex-wrap max-w-[440px] mx-auto">
            <input
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="you@email.com"
              className="flex-1 min-w-[220px] px-[18px] py-3.5 rounded-full text-sm text-ink"
            />
            <button
              onClick={() => {
                if (newsletterEmail.includes('@')) {
                  showToast("You're on the list! 15% code sent.");
                  setNewsletterEmail('');
                } else {
                  showToast('Enter a valid email');
                }
              }}
              className="bg-accent text-white px-[26px] py-3.5 rounded-full font-bold"
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
