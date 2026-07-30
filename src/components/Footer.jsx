export default function Footer() {
  return (
    <footer className="bg-[#FBEADC] dark:bg-[#120E17] px-6 pt-12 pb-7">
      <div className="max-w-[1280px] mx-auto grid gap-8 mb-8" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))' }}>
        <div>
          <div className="font-display font-extrabold text-xl text-accent mb-2.5">GLOWDROP</div>
          <p className="text-[13px] text-subtle max-w-[220px]">Beauty that moves with you. Clean formulas, bold color, made for real life.</p>
        </div>
        <div>
          <div className="font-bold text-[13px] mb-3">Shop</div>
          <div className="flex flex-col gap-2 text-[13px]">
            <a href="/shop?category=skincare" className="text-subtle hover:text-accent">Skincare</a>
            <a href="/shop?category=makeup" className="text-subtle hover:text-accent">Makeup</a>
            <a href="/shop?category=haircare" className="text-subtle hover:text-accent">Haircare</a>
            <a href="/shop?category=fragrance" className="text-subtle hover:text-accent">Fragrance</a>
          </div>
        </div>
        <div>
          <div className="font-bold text-[13px] mb-3">Help</div>
          <div className="flex flex-col gap-2 text-[13px]">
            <a href="/cart" className="text-subtle hover:text-accent">Your Bag</a>
            <a href="/wishlist" className="text-subtle hover:text-accent">Wishlist</a>
            <a href="/checkout" className="text-subtle hover:text-accent">Checkout</a>
          </div>
        </div>
        <div>
          <div className="font-bold text-[13px] mb-3">Follow</div>
          <div className="flex gap-3 text-ink dark:text-white">
            <a href="#" aria-label="Instagram"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" /></svg></a>
            <a href="#" aria-label="YouTube"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10.5 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none" /></svg></a>
            <a href="#" aria-label="Twitter"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22 5.9c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.8a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5v.1c0 2 1.4 3.6 3.3 4a4.1 4.1 0 0 1-1.9.1c.5 1.6 2 2.8 3.8 2.9A8.3 8.3 0 0 1 2 18.6a11.6 11.6 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.1z" /></svg></a>
            <a href="#" aria-label="Facebook"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M14 22v-8h2.7l.4-3H14V9c0-.9.2-1.5 1.5-1.5H17V5c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8.5v3H10.8v8H14z" /></svg></a>
          </div>
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto border-t border-border pt-5 text-xs text-subtle">© 2026 Glowdrop Beauty. All rights reserved.</div>
    </footer>
  );
}
