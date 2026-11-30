import { Link } from 'react-router-dom'
import type { Product } from '../../types/product'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { discountedPrice, formatPrice } from '../../utils/format'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()

  const isSaved = isInWishlist(product.id)
  const hasDiscount = product.discountPercentage >= 1
  const finalUnitPrice = discountedPrice(
    product.price,
    product.discountPercentage
  )

  return (
    <div className="relative bg-white border border-stone-200/80 p-4 flex flex-col justify-between transition-shadow hover:shadow-md">
      {/* Wishlist Heart Toggle Button (fills the heart inside when active, keeping the outer badge clean) */}
      <button
        type="button"
        onClick={() => toggleWishlist(product)}
        aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
        title={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
        className="absolute top-6 right-6 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white border border-stone-200/80 flex items-center justify-center transition-transform active:scale-90 cursor-pointer shadow-xs"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          strokeWidth={1.8}
          stroke="currentColor"
          fill={isSaved ? 'currentColor' : 'none'}
          className={`w-4 h-4 transition-colors ${
            isSaved
              ? 'text-velvety-green'
              : 'text-stone-500 hover:text-velvety-green'
          }`}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
          />
        </svg>
      </button>

      <Link to={`/products/${product.id}`} className="block space-y-3">
        <div className="relative bg-velvety-mist/60 p-3">
          {hasDiscount && (
            <span className="absolute top-5 left-5 bg-velvety-green text-white text-[11px] font-semibold px-2 py-0.5">
              −{Math.round(product.discountPercentage)}%
            </span>
          )}
          <img
            src={product.thumbnail}
            alt={product.title}
            loading="lazy"
            width={300}
            height={300}
            crossOrigin="anonymous"
            className="w-full aspect-square object-cover bg-white"
          />
        </div>

        <div className="space-y-1 pt-1">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-stone-600">
            <span>
              {product.brand ? `${product.brand} · ` : ''}
              {product.category}
            </span>
            <span className="text-velvety-green font-semibold">
              ★ {product.rating.toFixed(1)}
            </span>
          </div>

          <h2 className="font-serif text-lg text-velvety-ink hover:text-velvety-sage transition-colors line-clamp-1">
            {product.title}
          </h2>

          <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>
      </Link>

      <div className="mt-4 pt-3 border-t border-stone-200/70 flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-1 min-w-0">
          <span
            className={`font-serif font-bold text-velvety-green ${
              hasDiscount ? 'text-base' : 'text-lg'
            }`}
          >
            {formatPrice(finalUnitPrice)}
          </span>
          {hasDiscount && (
            <span className="text-[11px] text-stone-600 line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => addItem(product, 1)}
          disabled={product.stock === 0}
          className="shrink-0 whitespace-nowrap bg-velvety-green hover:bg-velvety-sage disabled:bg-stone-300 text-white text-xs uppercase tracking-wider font-medium px-3.5 py-2 cursor-pointer transition-colors"
        >
          {product.stock === 0 ? 'Out of stock' : 'Add to cart'}
        </button>
      </div>
    </div>
  )
}
