import type { CartItem } from './cart'

export interface ShippingInfo {
  fullName: string
  email: string
  address: string
  city: string
}

export type OrderStatus = 'processing' | 'completed'

export type OrderItem = Pick<
  CartItem,
  | 'productId'
  | 'title'
  | 'thumbnail'
  | 'price'
  | 'discountPercentage'
  | 'quantity'
>

export interface Order {
  id: string
  username: string
  createdAt: string
  shipping: ShippingInfo
  items: OrderItem[]
  subtotal: number
  discountAmount: number
  promoCode: string | null
  total: number
  status: OrderStatus
}

export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'success'; data: T }
