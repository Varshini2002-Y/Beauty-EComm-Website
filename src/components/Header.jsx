
import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import MiniCartDrawer from './MiniCartDrawer.jsx';

export default function Header({
  search,
  onSearchChange,
  darkMode,
  onToggleDark,
}) {
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [miniCartOpen, setMiniCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const accountRef = useRef(null);

  const username =
    user?.name ||
    user?.username ||
    user?.displayName ||
    user?.email?.split('@')[0] ||
    'User';

  const initials = username
    .split(' ')
    .map((word) => word[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        accountRef.current &&
        !accountRef.current.contains(e.target)
      ) {
        setAccountOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () =>
      document.removeEventListener(
        'mousedown',
        handleClickOutside
      );
  }, []);

  const handleLogout = () => {
    logout();
    setAccountOpen(false);
    setMobileOpen(false);
    navigate('/');
  };

  const menuItems = [
    ['Shop All', '/shop'],
    ['Skincare', '/shop?category=skincare'],
    ['Makeup', '/shop?category=makeup'],
    ['Haircare', '/shop?category=haircare'],
    ['Fragrance', '/shop?category=fragrance'],
    ['Cart', '/cart'],
    ['Wishlist', '/wishlist'],
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-cream dark:bg-darkBg border-b border-border dark:border-darkBorder">
        <div className="max-w-[1280px] mx-auto px-6 py-3.5 flex items-center gap-5">

          <Link
            to="/"
            className="font-display font-extrabold text-2xl text-accent"
          >
            GLOWDROP
          </Link>

          <nav className="hidden md:flex gap-5 items-center flex-1">
            <Link to="/shop" className="font-semibold text-ink dark:text-white">
              Shop All
            </Link>

            <Link
              to="/shop?category=skincare"
              className="font-semibold text-ink dark:text-white"
            >
              Skincare
            </Link>

            <Link
              to="/shop?category=makeup"
              className="font-semibold text-ink dark:text-white"
            >
              Makeup
            </Link>

            <Link
              to="/shop?category=haircare"
              className="font-semibold text-ink dark:text-white"
            >
              Haircare
            </Link>

            <Link
              to="/shop?category=fragrance"
              className="font-semibold text-ink dark:text-white"
            >
              Fragrance
            </Link>
          </nav>

          {onSearchChange && (
            <input
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products..."
              className="hidden md:block flex-1 max-w-[340px] px-4 py-2 rounded-full border border-border bg-white dark:bg-darkCard dark:text-white outline-none"
            />
          )}

          <div className="flex items-center gap-3 ml-auto">

            {onToggleDark && (
              <button
                onClick={onToggleDark}
                className="hidden md:flex w-9 h-9 rounded-full border border-border items-center justify-center text-ink dark:text-white"
              >
                {darkMode ? '☀' : '☾'}
              </button>
            )}

            <Link
              to="/wishlist"
              className="relative text-xl text-ink dark:text-white"
            >
              ♡

              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white rounded-full text-[10px] px-1.5">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMiniCartOpen(true)}
              className="relative text-xl text-ink dark:text-white"
            >
              🛍

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white rounded-full text-[10px] px-1.5">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Desktop Account */}
            {user ? (
              <div
                className="relative hidden md:block"
                ref={accountRef}
              >
                <button
                  onClick={() => setAccountOpen(!accountOpen)}
                  className="flex items-center gap-2 border border-border rounded-full px-3 py-2 hover:bg-gray-100 dark:hover:bg-darkCard"
                >
                  <div className="w-9 h-9 rounded-full bg-accent text-white flex items-center justify-center text-sm font-bold">
                    {initials}
                  </div>

                  <span className="font-semibold text-sm text-ink dark:text-white">
                    Hi, {username}
                  </span>
                </button>

                {accountOpen && (
                  <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-darkCard rounded-xl shadow-xl border border-border overflow-hidden z-50">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 font-semibold"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:block text-[13px] font-bold border border-border rounded-full px-4 py-2 text-ink dark:text-white"
              >
                Log In
              </Link>
            )}

            {/* Mobile Account */}
            {/* Mobile Account */}
            {user ? (
              <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden"
              >
                <div className="w-9 h-9 rounded-full bg-accent text-white flex items-center justify-center text-sm font-bold">
                  {initials}
                </div>
              </button>
            ) : (
              <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden text-2xl text-ink dark:text-white"
              >
                ☰
              </button>
            )}
          </div>
        </div>
      </header>

      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-[9998]"
            onClick={() => setMobileOpen(false)}
          />

          <div className="fixed top-0 left-0 h-screen w-[300px] max-w-[85vw] bg-white dark:bg-[#16131F] shadow-2xl z-[9999] flex flex-col overflow-hidden animate-slide-in-left">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200 dark:border-gray-700">

              <span className="font-display font-extrabold text-2xl text-accent">
                GLOWDROP
              </span>

              <button
                onClick={() => setMobileOpen(false)}
                className="text-3xl text-ink dark:text-white"
              >
                ✕
              </button>
            </div>

            {user && (
              <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-700 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-lg font-bold">
                  {initials}
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Welcome
                  </p>

                  <h3 className="font-bold text-lg dark:text-white">
                    Hi, {username}
                  </h3>
                </div>
              </div>
            )}

            <nav className="flex-1 overflow-y-auto flex flex-col py-3">

              {menuItems.map(([label, href]) => (
                <Link
                  key={href}
                  to={href}
                  onClick={() => setMobileOpen(false)}
                  className="px-6 py-4 text-lg font-semibold text-ink dark:text-white hover:bg-pink-50 dark:hover:bg-[#221C2E] transition"
                >
                  {label}
                </Link>
              ))}

              {onToggleDark && (
                <button
                  onClick={onToggleDark}
                  className="w-full text-left px-6 py-4 text-lg font-semibold text-ink dark:text-white hover:bg-pink-50 dark:hover:bg-[#221C2E] transition"
                >
                  {darkMode ? '☀ Light Mode' : '☾ Dark Mode'}
                </button>
              )}

            </nav>

            <div className="border-t border-gray-200 dark:border-gray-700 p-6 space-y-4 shrink-0">
              {!user && (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="block text-center bg-accent text-white rounded-full py-3 font-semibold"
                >
                  Log In
                </Link>
              )}

              {user && (
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-500 hover:bg-red-600 text-white rounded-full py-3 font-semibold"
                >
                  Logout
                </button>
              )}


            </div>

          </div>
        </>
      )}

      <MiniCartDrawer
        open={miniCartOpen}
        onClose={() => setMiniCartOpen(false)}
      />
    </>
  );
}