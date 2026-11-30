import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type { Product } from '../types/product'
import {
  loadUserWishlist,
  saveUserWishlist,
  StorageService,
} from '../utils/storage'
import { useAuth } from './AuthContext'

interface WishlistContextType {
  items: Product[]
  totalWishlist: number
  isInWishlist: (productId: number) => boolean
  toggleWishlist: (product: Product) => void
  clearWishlist: () => void
}

const WishlistContext = createContext<WishlistContextType | undefined>(
  undefined
)

function mergeWishlistLists(
  savedItems: Product[],
  guestItems: Product[]
): Product[] {
  if (guestItems.length === 0) return savedItems
  const merged = [...savedItems]

  for (const guestItem of guestItems) {
    const exists = merged.some((item) => item.id === guestItem.id)
    if (!exists) {
      merged.push(guestItem)
    }
  }
  return merged
}

function loadInitialWishlist(username: string, isLoggedIn: boolean): Product[] {
  if (isLoggedIn && username) {
    return loadUserWishlist(username)
  }
  const guestSaved = StorageService.get<Product[]>('shop_wishlist_guest', [])
  return Array.isArray(guestSaved) ? guestSaved : []
}

function persistWishlistForActiveUser(username: string, nextItems: Product[]) {
  if (username) {
    saveUserWishlist(username, nextItems)
  } else {
    StorageService.set<Product[]>('shop_wishlist_guest', nextItems)
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const activeUsername = user.isLoggedIn
    ? user.username.trim().toLowerCase()
    : ''

  const [items, setItems] = useState<Product[]>(() =>
    loadInitialWishlist(user.username, user.isLoggedIn)
  )

  const prevUsernameRef = useRef<string>(activeUsername)

  useEffect(() => {
    const prevUsername = prevUsernameRef.current
    if (prevUsername === activeUsername) return
    prevUsernameRef.current = activeUsername

    async function syncWishlistOnAuthChange() {
      await Promise.resolve()
      if (activeUsername) {
        const savedUserItems = loadUserWishlist(activeUsername)
        const guestItems =
          prevUsername === ''
            ? StorageService.get<Product[]>('shop_wishlist_guest', [])
            : []

        const restored = mergeWishlistLists(
          savedUserItems,
          Array.isArray(guestItems) ? guestItems : []
        )
        StorageService.remove('shop_wishlist_guest')
        saveUserWishlist(activeUsername, restored)
        setItems(restored)
      } else {
        StorageService.remove('shop_wishlist_guest')
        setItems([])
      }
    }

    void syncWishlistOnAuthChange()
  }, [activeUsername])

  function isInWishlist(productId: number): boolean {
    return items.some((item) => item.id === productId)
  }

  function toggleWishlist(product: Product) {
    setItems((prevItems) => {
      const exists = prevItems.some((item) => item.id === product.id)
      const nextItems = exists
        ? prevItems.filter((item) => item.id !== product.id)
        : [...prevItems, product]

      persistWishlistForActiveUser(activeUsername, nextItems)
      return nextItems
    })
  }

  function clearWishlist() {
    persistWishlistForActiveUser(activeUsername, [])
    setItems([])
  }

  return (
    <WishlistContext.Provider
      value={{
        items,
        totalWishlist: items.length,
        isInWishlist,
        toggleWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used inside WishlistProvider')
  }
  return context
}
