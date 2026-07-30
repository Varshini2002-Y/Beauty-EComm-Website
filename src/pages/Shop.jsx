import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { PRODUCTS, CATEGORIES } from '../data/products.js';

export default function Shop() {
  const [params] = useSearchParams();
  const [category, setCategory] = useState(params.get('category') || 'all');
  const [tagFilter, setTagFilter] = useState(params.get('sort') || null);
  const [brandsExcluded, setBrandsExcluded] = useState([]);
  const [priceRange, setPriceRange] = useState('all');
  const [minRating, setMinRating] = useState(0);
  const [skinType, setSkinType] = useState(null);
  const [sortBy, setSortBy] = useState('featured');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(8);
  const [filterMobileOpen, setFilterMobileOpen] = useState(false);

  const allBrands = useMemo(() => [...new Set(PRODUCTS.map((p) => p.brand))], []);

  const filtered = useMemo(() => {
    let list = PRODUCTS.slice();
    if (category !== 'all') list = list.filter((p) => p.category === category);
    if (tagFilter && ['trending', 'new', 'bestseller'].includes(tagFilter)) list = list.filter((p) => p.tags.includes(tagFilter));
    if (brandsExcluded.length) list = list.filter((p) => !brandsExcluded.includes(p.brand));
    if (priceRange !== 'all') {
      list = list.filter((p) => {
        if (priceRange === 'under20') return p.price < 20;
        if (priceRange === '20to40') return p.price >= 20 && p.price <= 40;
        return p.price > 40;
      });
    }
    if (minRating > 0) list = list.filter((p) => p.rating >= minRating);
    if (skinType) list = list.filter((p) => p.skinType.length === 0 || p.skinType.includes(skinType));
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
    }
    if (sortBy === 'priceAsc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'priceDesc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, tagFilter, brandsExcluded, priceRange, minRating, skinType, search, sortBy]);

  const visible = filtered.slice(0, visibleCount);
  const cat = CATEGORIES.find((c) => c.id === category);
  const pageTitle = category === 'all' ? 'Shop All Products' : cat ? cat.name : 'Shop';

  const clearFilters = () => {
    setCategory('all'); setBrandsExcluded([]); setPriceRange('all'); setMinRating(0);
    setSkinType(null); setSearch(''); setTagFilter(null); setVisibleCount(8);
  };

  return (
    <div className="bg-cream dark:bg-darkBg text-ink dark:text-white min-h-screen">
      <Header search={search} onSearchChange={setSearch} />

      <div className="max-w-[1400px] mx-auto px-6 pt-7">
        <div className="text-[13px] text-subtle mb-2">Home / Shop</div>
        <h1 className="font-display font-extrabold text-[32px] mb-1">{pageTitle}</h1>
        <div className="text-subtle text-sm mb-5">{filtered.length} products</div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 pb-16 grid gap-8 items-start md:grid-cols-[240px_1fr]">
        <aside className={`bg-white dark:bg-darkCard rounded-2xl p-[22px] md:sticky md:top-24 ${filterMobileOpen ? 'block' : 'hidden md:block'}`}>
          <div className="font-bold text-[15px] mb-3.5">Category</div>
          <div className="flex flex-col gap-2 mb-[22px]">
            {[{ id: 'all', name: 'All Products' }, ...CATEGORIES].map((c) => (
              <button
                key={c.id}
                onClick={() => { setCategory(c.id); setTagFilter(null); setVisibleCount(8); }}
                className={`text-left text-sm ${category === c.id ? 'font-extrabold text-accent' : 'font-medium'}`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="font-bold text-[15px] mb-3.5">Brand</div>
          <div className="flex flex-col gap-2 mb-[22px]">
            {allBrands.map((b) => (
              <label key={b} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={!brandsExcluded.includes(b)}
                  onChange={() => setBrandsExcluded((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]))}
                />
                {b}
              </label>
            ))}
          </div>

          <div className="font-bold text-[15px] mb-3.5">Price</div>
          <div className="flex flex-col gap-2 mb-[22px]">
            {[['all', 'All Prices'], ['under20', 'Under $20'], ['20to40', '$20 – $40'], ['over40', 'Over $40']].map(([id, label]) => (
              <label key={id} className="flex items-center gap-2 text-sm">
                <input type="radio" checked={priceRange === id} onChange={() => setPriceRange(id)} />
                {label}
              </label>
            ))}
          </div>

          <div className="font-bold text-[15px] mb-3.5">Minimum Rating</div>
          <div className="flex gap-1.5 mb-[22px]">
            {[4, 4.5, 0].map((r) => (
              <button key={r} onClick={() => setMinRating(r)} className={`border border-border rounded-lg px-2 py-1.5 text-xs text-accent2 ${minRating === r ? 'bg-[#FFEFC2]' : ''}`}>
                {r === 0 ? 'Any' : `${r}★+`}
              </button>
            ))}
          </div>

          <div className="font-bold text-[15px] mb-3.5">Skin Type</div>
          <div className="flex flex-wrap gap-2 mb-[22px]">
            {['dry', 'oily', 'combination', 'normal'].map((s) => (
              <button
                key={s}
                onClick={() => setSkinType(skinType === s ? null : s)}
                className={`px-3 py-1.5 rounded-full border text-xs capitalize ${skinType === s ? 'border-accent bg-[#FFE3EC]' : 'border-border'}`}
              >
                {s}
              </button>
            ))}
          </div>

          <button onClick={clearFilters} className="w-full border border-ink dark:border-white rounded-full py-2.5 text-[13px] font-semibold">
            Clear Filters
          </button>
        </aside>

        <div>
          <div className="flex justify-between items-center mb-5 flex-wrap gap-3">
            <button onClick={() => setFilterMobileOpen((v) => !v)} className="md:hidden bg-white dark:bg-darkCard border border-border rounded-full px-4 py-2 text-[13px] font-semibold">
              ⚙ Filters
            </button>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-3.5 py-2.5 rounded-full border border-border bg-white dark:bg-darkCard text-[13px] font-semibold ml-auto">
              <option value="featured">Sort: Featured</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {visible.length > 0 ? (
            <div className="grid gap-[22px]" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))' }}>
              {visible.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-subtle">
              <div className="text-[44px] mb-3.5">🔍</div>
              <div className="text-lg font-bold text-ink dark:text-white mb-1.5">No products match your filters</div>
              <div className="text-sm mb-[18px]">Try clearing filters or searching something else.</div>
              <button onClick={clearFilters} className="bg-accent text-white px-[22px] py-2.5 rounded-full font-bold">Clear Filters</button>
            </div>
          )}

          {visibleCount < filtered.length && (
            <div className="text-center mt-8">
              <button onClick={() => setVisibleCount((v) => v + 8)} className="bg-white dark:bg-darkCard border border-border rounded-full px-7 py-3 font-bold">
                Load More
              </button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
