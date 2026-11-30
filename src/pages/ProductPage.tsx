import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ProductReviews } from '../components/product/ProductReviews'
import { RelatedProducts } from '../components/product/RelatedProducts'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import type { Product } from '../types/product'
import { fetchProductById } from '../utils/api'
import { discountedPrice, formatPrice } from '../utils/format'
import { NotFoundPage } from './NotFoundPage'

// Complementary botanical detail photos for the product image gallery switcher
const BOTANICAL_GALLERY_EXTRAS = [
  'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
]

// Product Details Page (/products/:id)
export function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const { addItem } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()

  // API state for single product
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [notFound, setNotFound] = useState<boolean>(false)

  // Local state for active gallery image, selected quantity, and confirmation message
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [addedMessage, setAddedMessage] = useState(false)

  // Fetch product by ID whenever the URL `:id` parameter changes
  useEffect(() => {
    window.scrollTo(0, 0)
    const numericId = Number(id)

    async function loadProduct() {
      await Promise.resolve()
      setSelectedImageIndex(0)
      setQuantity(1)
      setAddedMessage(false)

      if (!id || Number.isNaN(numericId) || numericId <= 0) {
        setNotFound(true)
        setLoading(false)
        return
      }

      setLoading(true)
      setError(null)
      setNotFound(false)
      try {
        const data = await fetchProductById(numericId)
        if (!data) {
          setNotFound(true)
        } else {
          setProduct(data)
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Failed to load product details.'
        )
      } finally {
        setLoading(false)
      }
    }

    void loadProduct()
  }, [id])

  if (loading) {
    return (
      <div className="bg-white border border-stone-200 p-10 text-center">
        <p className="text-stone-600">Loading product details...</p>
      </div>
    )
  }

  if (notFound) {
    return <NotFoundPage />
  }

  if (error || !product) {
    return (
      <div className="bg-white border border-stone-200 p-10 text-center space-y-4">
        <p className="text-red-600">{error || 'Product not found.'}</p>
        <Link
          to="/"
          className="inline-block bg-velvety-green text-white text-xs uppercase tracking-wider font-medium px-6 py-2.5"
        >
          Back to catalog
        </Link>
      </div>
    )
  }

  // Build gallery thumbnails list (main product image(s) + botanical gallery shots)
  const baseImages =
    product.images && product.images.length > 0
      ? product.images
      : [product.thumbnail]
  const galleryImages = Array.from(
    new Set([...baseImages, ...BOTANICAL_GALLERY_EXTRAS])
  ).slice(0, 3)
  const activeImage = galleryImages[selectedImageIndex] || galleryImages[0]

  // Determine stock badge text and color
  let stockText = 'In stock'
  let stockColor = 'text-velvety-green bg-velvety-mist'
  if (product.stock === 0) {
    stockText = 'Out of stock'
    stockColor = 'text-red-700 bg-red-50'
  } else if (product.stock <= 5) {
    stockText = `Only ${product.stock} left!`
    stockColor = 'text-amber-700 bg-amber-50'
  }

  function handleAddToCart() {
    if (!product) return
    addItem(product, quantity)
    setAddedMessage(true)
  }

  return (
    <section className="space-y-8">
      <Link
        to="/"
        className="inline-block text-xs uppercase tracking-wider font-medium text-velvety-sage hover:text-velvety-green"
      >
        ← Back to catalog
      </Link>

      {/* Main Product Details Card */}
      <div className="bg-white border border-stone-200 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left Column: Main Image + Clickable Thumbnail Gallery */}
        <div className="space-y-3">
          <div className="bg-velvety-mist/60 p-6 flex items-center justify-center">
            <img
              src={activeImage}
              alt={product.title}
              crossOrigin="anonymous"
              className="w-full max-w-xs sm:max-w-sm h-72 object-contain bg-white p-2"
            />
          </div>

          {galleryImages.length > 1 && (
            <div className="flex items-center justify-center gap-3">
              {galleryImages.map((imgUrl, index) => {
                const isSelected = index === selectedImageIndex
                return (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => setSelectedImageIndex(index)}
                    className={`p-1 border transition-colors cursor-pointer bg-white ${
                      isSelected
                        ? 'border-velvety-green ring-1 ring-velvety-green'
                        : 'border-stone-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.title} preview ${index + 1}`}
                      crossOrigin="anonymous"
                      className="w-16 h-16 object-cover"
                    />
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Right Column: Product Information & Controls */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs uppercase tracking-wider text-stone-500">
            <span>
              {product.brand ? `${product.brand} · ` : ''}
              {product.category}
            </span>
            <span className="text-velvety-sage font-semibold">
              ★ {product.rating.toFixed(1)}
            </span>
          </div>

          <h1 className="font-serif text-3xl text-velvety-ink">
            {product.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-serif text-2xl font-bold text-velvety-green">
              {formatPrice(
                discountedPrice(product.price, product.discountPercentage)
              )}
            </span>
            {product.discountPercentage >= 1 && (
              <>
                <span className="text-sm text-stone-600 line-through">
                  {formatPrice(product.price)}
                </span>
                <span className="bg-velvety-green text-white text-xs font-semibold px-2 py-0.5">
                  −{Math.round(product.discountPercentage)}%
                </span>
              </>
            )}
            <span className={`text-xs font-medium px-2.5 py-1 ${stockColor}`}>
              {stockText}
            </span>
          </div>

          <p className="text-sm text-stone-600 leading-relaxed">
            {product.description}
          </p>

          {/* Quantity Stepper (- / +) and Add to Cart Button */}
          <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center gap-4">
            <div className="flex items-center border border-stone-300 bg-velvety-cream">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1 || product.stock === 0}
                className="px-3.5 py-2 text-sm font-bold disabled:opacity-40 cursor-pointer"
              >
                −
              </button>
              <span className="px-4 py-2 text-sm font-medium">{quantity}</span>
              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.min(product.stock, q + 1))
                }
                disabled={quantity >= product.stock || product.stock === 0}
                className="px-3.5 py-2 text-sm font-bold disabled:opacity-40 cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="bg-velvety-green hover:bg-velvety-sage disabled:bg-stone-300 text-white text-xs uppercase tracking-wider font-medium px-6 py-3 cursor-pointer transition-colors"
            >
              Add to cart
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              className="border border-stone-300 hover:bg-velvety-mist text-velvety-ink text-xs uppercase tracking-wider font-medium px-4 py-3 flex items-center gap-2 cursor-pointer transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                fill={isInWishlist(product.id) ? 'currentColor' : 'none'}
                className={`w-4 h-4 transition-colors ${
                  isInWishlist(product.id)
                    ? 'text-velvety-green'
                    : 'text-stone-500'
                }`}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                />
              </svg>
              <span>{isInWishlist(product.id) ? 'Saved' : 'Wishlist'}</span>
            </button>
          </div>

          {addedMessage && (
            <p className="text-sm text-velvety-green font-medium">
              Added to cart!{' '}
              <Link to="/cart" className="underline font-semibold">
                View Cart
              </Link>
            </p>
          )}
        </div>
      </div>

      {/* Customer Reviews Section (combines DummyJSON API reviews + user localStorage reviews) */}
      <ProductReviews
        key={product.id}
        productId={product.id}
        apiReviews={product.reviews}
      />

      {/* Related Products Section (fetched from DummyJSON by category) */}
      <RelatedProducts currentProduct={product} />
    </section>
  )
}
