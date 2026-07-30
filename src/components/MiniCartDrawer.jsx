import { Link } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { useCart } from '../context/CartContext.jsx';
import { useCurrency } from '../context/CurrencyContext.jsx';

export default function MiniCartDrawer({ open, onClose }) {
  const { detailedItems, updateQty, subtotal } = useCart();
  const { format } = useCurrency();

  if (!open) return null;

  return createPortal(
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 z-[99998]"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-[380px] max-w-[95vw] bg-white dark:bg-darkCard shadow-2xl z-[99999] flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border dark:border-darkBorder">
          <h2 className="font-display font-bold text-xl text-ink dark:text-white">
            Your Bag ({detailedItems.reduce((sum, item) => sum + item.qty, 0)})
          </h2>

          <button
            onClick={onClose}
            className="text-2xl text-ink dark:text-white hover:opacity-70 transition"
          >
            ✕
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">

          {detailedItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-subtle">
              <div className="text-5xl mb-3">🛍️</div>
              <p>Your bag is empty.</p>
            </div>
          ) : (
            detailedItems.map((item) => (
              <div
                key={item.id + (item.shade || '')}
                className="flex gap-3"
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-20 h-20 rounded-xl object-cover shrink-0"
                />

                <div className="flex-1 flex flex-col justify-between">

                  <div>
                    <h3 className="font-semibold text-sm text-ink dark:text-white">
                      {item.product.name}
                    </h3>

                    <p className="text-xs text-subtle mt-1">
                      {item.shade || item.product.category}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">

                    <div className="flex items-center gap-2">

                      <button
                        onClick={() =>
                          updateQty(item.id, item.shade, item.qty - 1)
                        }
                        className="w-8 h-8 rounded-full border border-border dark:border-gray-500 bg-white dark:bg-[#2B2435] text-ink dark:text-white hover:bg-gray-100 dark:hover:bg-[#3A3146] transition flex items-center justify-center"
                      >
                        −
                      </button>

                      <span className="font-semibold w-6 text-center text-ink dark:text-white">
                        {item.qty}
                      </span>

                      <button
                        onClick={() =>
                          updateQty(item.id, item.shade, item.qty + 1)
                        }
                        className="w-8 h-8 rounded-full border border-border dark:border-gray-500 bg-white dark:bg-[#2B2435] text-ink dark:text-white hover:bg-gray-100 dark:hover:bg-[#3A3146] transition flex items-center justify-center"
                      >
                        +
                      </button>

                    </div>

                    <span className="font-bold text-accent whitespace-nowrap">
                      {format(item.product.price * item.qty)}
                    </span>

                  </div>

                </div>
              </div>
            ))
          )}

        </div>

        {/* Footer */}
        <div className="p-5 border-t border-border dark:border-darkBorder bg-white dark:bg-darkCard">

          <div className="flex justify-between items-center mb-5">

            <span className="font-bold text-lg text-ink dark:text-white">
              Subtotal
            </span>

            <span className="font-bold text-lg text-ink dark:text-white">
              {format(subtotal)}
            </span>

          </div>

          <Link
            to="/cart"
            onClick={onClose}
            className="block w-full text-center bg-ink text-white rounded-full py-3 font-semibold hover:opacity-90 transition mb-3"
          >
            View Bag
          </Link>

          <Link
            to="/checkout"
            onClick={onClose}
            className="block w-full text-center bg-accent text-white rounded-full py-3 font-semibold hover:opacity-90 transition"
          >
            Checkout Now
          </Link>

        </div>

      </div>
    </>,
    document.body
  );
}