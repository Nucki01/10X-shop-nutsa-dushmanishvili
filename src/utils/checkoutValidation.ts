import type { ShippingInfo } from '../types/order'

export interface CheckoutErrors {
  fullName?: string
  email?: string
  address?: string
  city?: string
}

export function validateCheckoutForm(values: ShippingInfo): CheckoutErrors {
  const errors: CheckoutErrors = {}

  if (values.fullName.trim().length < 3) {
    errors.fullName = 'Full name must be at least 3 characters'
  }

  if (!values.email.includes('@') || !values.email.includes('.')) {
    errors.email = 'Please enter a valid email address'
  }

  if (values.address.trim().length < 5) {
    errors.address = 'Address must be at least 5 characters'
  }

  if (!values.city.trim()) {
    errors.city = 'City is required'
  }

  return errors
}
