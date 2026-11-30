import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

// Smooth, rounded floating toast notification shown when an item is added to the cart.
export function CartToast() {
  const { toastMessage, dismissToast, totalItems } = useCart()

  if (!toastMessage) {
    return null
  }

  return (
    <div
      key={`${toastMessage}-${totalItems}`}
      role="status"
      aria-live="polite"
      className="animate-toast-in fixed bottom-6 right-6 z-50 max-w-sm w-full rounded-2xl overflow-hidden bg-velvety-green/95 backdrop-blur-md text-white border border-white/15 shadow-2xl"
    >
      <div className="p-4 flex items-start gap-3.5">
        {/* Rounded Checkmark Badge */}
        <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0 text-base font-bold">
          ✓
        </div>

        {/* Message & Pill Action Button */}
        <div className="flex-1 min-w-0 space-y-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-white/75">
              Cart Updated · {totalItems} {totalItems === 1 ? 'item' : 'items'}
            </p>
            <p className="text-sm font-serif leading-snug text-white mt-0.5 truncate">
              {toastMessage}
            </p>
          </div>

          <Link
            to="/cart"
            onClick={dismissToast}
            className="inline-block rounded-full bg-stone-100 text-stone-900 hover:bg-stone-200 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider transition-colors"
          >
            View Cart →
          </Link>
        </div>

        {/* Rounded Close Button */}
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Close notification"
          className="w-7 h-7 rounded-full hover:bg-white/15 text-white/75 hover:text-white flex items-center justify-center text-base leading-none cursor-pointer transition-colors"
        >
          ×
        </button>
      </div>

      {/* Smooth Auto-Dismiss Progress Bar */}
      <div className="h-1 w-full bg-white/10">
        <div className="h-full bg-white/60 animate-toast-bar" />
      </div>
    </div>
  )
}
