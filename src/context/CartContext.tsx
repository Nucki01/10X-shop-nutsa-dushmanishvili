import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type { CartItem } from '../types/cart'
import type { Product } from '../types/product'
import { discountedPrice } from '../utils/format'
import {
  isValidCartItem,
  loadUserCart,
  saveUserCart,
  StorageService,
} from '../utils/storage'
import { useAuth } from './AuthContext'

// Shopping Cart Context with Promo Code, Per-User Cart Persistence & Toast Notifications
interface CartContextType {
  items: CartItem[]
  totalItems: number
  totalPrice: number
  promoCode: string | null
  discountAmount: number
  finalPrice: number
  toastMessage: string | null
  dismissToast: () => void
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: number) => void
  updateQuantity: (productId: number, quantity: number) => void
  applyPromoCode: (code: string) => boolean
  removePromoCode: () => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

function mergeCartLists(
  savedItems: CartItem[],
  guestItems: CartItem[]
): CartItem[] {
  if (guestItems.length === 0) return savedItems
  const merged = [...savedItems]

  for (const guestItem of guestItems) {
    const existingIndex = merged.findIndex(
      (item) => item.productId === guestItem.productId
    )
    if (existingIndex >= 0) {
      const existing = merged[existingIndex]
      merged[existingIndex] = {
        ...existing,
        quantity: Math.min(
          existing.quantity + guestItem.quantity,
          existing.stock
        ),
      }
    } else {
      merged.push(guestItem)
    }
  }
  return merged
}

function loadInitialCart(username: string, isLoggedIn: boolean): CartItem[] {
  if (isLoggedIn && username) {
    return loadUserCart(username)
  }
  const guestSaved = StorageService.get<unknown[]>('shop_cart_guest', [])
  return Array.isArray(guestSaved) ? guestSaved.filter(isValidCartItem) : []
}

function persistCartForActiveUser(username: string, nextItems: CartItem[]) {
  if (username) {
    saveUserCart(username, nextItems)
    StorageService.set<CartItem[]>('shop_cart', nextItems)
  } else {
    StorageService.set<CartItem[]>('shop_cart_guest', nextItems)
    StorageService.set<CartItem[]>('shop_cart', nextItems)
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const activeUsername = user.isLoggedIn
    ? user.username.trim().toLowerCase()
    : ''

  const [items, setItems] = useState<CartItem[]>(() =>
    loadInitialCart(user.username, user.isLoggedIn)
  )
  const [promoCode, setPromoCode] = useState<string | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const prevUsernameRef = useRef<string>(activeUsername)
  const toastTimerRef = useRef<number | null>(null)

  function showToast(message: string) {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current)
    }
    setToastMessage(message)
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null)
    }, 3200)
  }

  function dismissToast() {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current)
    }
    setToastMessage(null)
  }

  useEffect(() => {
    const prevUsername = prevUsernameRef.current
    if (prevUsername === activeUsername) return
    prevUsernameRef.current = activeUsername

    async function syncCartOnAuthChange() {
      await Promise.resolve()
      if (activeUsername) {
        const savedUserItems = loadUserCart(activeUsername)
        const guestRaw = StorageService.get<unknown[]>('shop_cart_guest', [])
        const guestItems =
          prevUsername === '' && Array.isArray(guestRaw)
            ? guestRaw.filter(isValidCartItem)
            : []

        const restoredItems = mergeCartLists(savedUserItems, guestItems)
        StorageService.remove('shop_cart_guest')
        saveUserCart(activeUsername, restoredItems)
        StorageService.set<CartItem[]>('shop_cart', restoredItems)
        setItems(restoredItems)
      } else {
        StorageService.remove('shop_cart_guest')
        StorageService.set<CartItem[]>('shop_cart', [])
        setItems([])
        setPromoCode(null)
      }
    }

    void syncCartOnAuthChange()
  }, [activeUsername])

  function addItem(product: Product, quantity = 1) {
    setItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.productId === product.id
      )

      let nextItems: CartItem[]
      if (existingItem) {
        nextItems = prevItems.map((item) =>
          item.productId === product.id
            ? {
                ...item,
                quantity: Math.min(item.quantity + quantity, product.stock),
              }
            : item
        )
      } else {
        const newItem: CartItem = {
          productId: product.id,
          title: product.title,
          thumbnail: product.thumbnail,
          price: product.price,
          discountPercentage: product.discountPercentage,
          stock: product.stock,
          quantity: Math.min(quantity, product.stock),
        }
        nextItems = [...prevItems, newItem]
      }

      persistCartForActiveUser(activeUsername, nextItems)
      return nextItems
    })

    showToast(`Added "${product.title}" to cart`)
  }

  function removeItem(productId: number) {
    setItems((prevItems) => {
      const nextItems = prevItems.filter((item) => item.productId !== productId)
      persistCartForActiveUser(activeUsername, nextItems)
      return nextItems
    })
  }

  function updateQuantity(productId: number, quantity: number) {
    setItems((prevItems) => {
      const nextItems = prevItems.map((item) => {
        if (item.productId !== productId) return item
        const safeQty = Math.max(1, Math.min(quantity, item.stock))
        return { ...item, quantity: safeQty }
      })
      persistCartForActiveUser(activeUsername, nextItems)
      return nextItems
    })
  }

  function applyPromoCode(code: string): boolean {
    if (code.trim().toUpperCase() === '10X10') {
      setPromoCode('10X10')
      return true
    }
    return false
  }

  function removePromoCode() {
    setPromoCode(null)
  }

  function clearCart() {
    persistCartForActiveUser(activeUsername, [])
    setItems([])
    setPromoCode(null)
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce(
    (sum, item) =>
      sum +
      discountedPrice(item.price, item.discountPercentage) * item.quantity,
    0
  )
  const discountAmount = promoCode === '10X10' ? totalPrice * 0.1 : 0
  const finalPrice = totalPrice - discountAmount

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        totalPrice,
        promoCode,
        discountAmount,
        finalPrice,
        toastMessage,
        dismissToast,
        addItem,
        removeItem,
        updateQuantity,
        applyPromoCode,
        removePromoCode,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used inside CartProvider')
  }
  return context
}
