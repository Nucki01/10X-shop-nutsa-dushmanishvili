import { Link } from 'react-router-dom'
import { ProductGrid } from '../components/product/ProductGrid'
import { useWishlist } from '../context/WishlistContext'

export function WishlistPage() {
  const { items, totalWishlist, clearWishlist } = useWishlist()

  if (items.length === 0) {
    return (
      <section className="space-y-4">
        <h1 className="font-serif text-3xl text-velvety-ink">My Wishlist</h1>
        <div className="bg-white border border-stone-200 p-10 text-center space-y-4">
          <p className="text-stone-600">
            Your wishlist is empty. Tap the heart icon (♡) on any product to
            save your favorites here.
          </p>
          <Link
            to="/"
            className="inline-block bg-velvety-green hover:bg-velvety-sage text-white text-xs uppercase tracking-wider font-medium px-6 py-3 transition-colors"
          >
            Browse products
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-velvety-sage">
            Saved Favorites
          </p>
          <h1 className="font-serif text-3xl text-velvety-ink">
            My Wishlist ({totalWishlist})
          </h1>
        </div>

        <button
          type="button"
          onClick={clearWishlist}
          className="text-xs uppercase tracking-wider text-red-700 hover:underline cursor-pointer"
        >
          Clear wishlist
        </button>
      </div>

      <ProductGrid products={items} />
    </section>
  )
}
